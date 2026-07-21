import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";

import type {
  AgentExecutionRequest,
  AgentExecutionResult,
  AgentExecutor,
} from "../src/agents/agent.executor.ts";
import {
  InMemoryArtifactRepository,
  loadArtifact,
  type Artifact,
} from "../src/artifacts/index.ts";
import {
  loadWorkflow,
  parseWorkflow,
  WorkflowEngine,
} from "../src/workflows/index.ts";

const repositoryRoot = resolve(import.meta.dir, "../..");

class StubAgentExecutor implements AgentExecutor {
  readonly calls: Array<{
    agentId: string;
    request: AgentExecutionRequest;
  }> = [];

  constructor(private readonly result: AgentExecutionResult) {}

  async execute(
    agentId: string,
    request: AgentExecutionRequest,
  ): Promise<AgentExecutionResult> {
    this.calls.push({ agentId, request });
    return this.result;
  }
}

async function loadIntentCaptureFixture(): Promise<{
  workflow: Awaited<ReturnType<typeof loadWorkflow>>;
  userIntent: Artifact;
  intentSpecification: Artifact;
}> {
  const [applicationWorkflow, userIntent, intentSpecification] =
    await Promise.all([
      loadWorkflow(
        resolve(
          repositoryRoot,
          "workflows/intent-to-application.workflow.yaml",
        ),
      ),
      loadArtifact(
        resolve(
          repositoryRoot,
          "governance/templates/user-intent.template.yaml",
        ),
      ),
      loadArtifact(
        resolve(
          repositoryRoot,
          "governance/templates/intent-specification.template.yaml",
        ),
      ),
    ]);
  const intentCaptureStage = applicationWorkflow.spec.stages.find(
    (stage) => stage.id === "intent-capture",
  );
  if (!intentCaptureStage) {
    throw new Error("CORE workflow does not define Intent Capture.");
  }
  const workflow = parseWorkflow({
    apiVersion: "intentloom.dev/v1",
    kind: "Workflow",
    metadata: {
      name: "intent-capture-engine-fixture",
      version: "1.0.0",
    },
    spec: {
      inputs: {
        userIntent: applicationWorkflow.spec.inputs.userIntent,
      },
      outputs: {
        intentSpecification: { artifact: "intent-specification" },
      },
      stages: [{ ...intentCaptureStage, next: "completed" }],
      terminalStates: [
        {
          id: "completed",
          type: "success",
          outputs: {
            intentSpecification: {
              from: "stages.intent-capture.outputs.intentSpecification",
            },
          },
        },
      ],
    },
  });

  return { workflow, userIntent, intentSpecification };
}

describe("WorkflowEngine", () => {
  test("executes Intent Capture and returns its declared output", async () => {
    const { workflow, userIntent, intentSpecification } =
      await loadIntentCaptureFixture();
    const repository = new InMemoryArtifactRepository();
    const executor = new StubAgentExecutor({
      status: "completed",
      outputs: { intentSpecification },
    });
    const engine = new WorkflowEngine(
      repository,
      executor,
      () => "execution-001",
    );

    const result = await engine.execute({
      workflow,
      inputs: { userIntent },
      context: { correlationId: "correlation-001" },
    });

    expect(result).toEqual({
      executionId: "execution-001",
      status: "completed",
      stateId: "completed",
      outputs: { intentSpecification },
    });
    expect(executor.calls).toHaveLength(1);
    expect(executor.calls[0]?.agentId).toBe("intent-agent");
    expect(executor.calls[0]?.request.inputs.userIntent).toEqual(userIntent);
    expect(await repository.get(intentSpecification.metadata.id)).toEqual(
      intentSpecification,
    );
  });

  test("rejects an input with the wrong Artifact type", async () => {
    const { workflow, intentSpecification } = await loadIntentCaptureFixture();
    const engine = new WorkflowEngine(
      new InMemoryArtifactRepository(),
      new StubAgentExecutor({ status: "completed", outputs: {} }),
    );

    expect(
      engine.execute({
        workflow,
        inputs: { userIntent: intentSpecification },
      }),
    ).rejects.toThrow(
      'expects artifact type "user-intent" but received "intent-specification"',
    );
  });

  test("rejects an Agent output with the wrong Artifact type", async () => {
    const { workflow, userIntent } = await loadIntentCaptureFixture();
    const executor = new StubAgentExecutor({
      status: "completed",
      outputs: { intentSpecification: userIntent },
    });
    const engine = new WorkflowEngine(
      new InMemoryArtifactRepository(),
      executor,
    );

    expect(
      engine.execute({ workflow, inputs: { userIntent } }),
    ).rejects.toThrow(
      'expects artifact type "intent-specification" but received "user-intent"',
    );
  });

  test("returns a failed Agent result without advancing the Workflow", async () => {
    const { workflow, userIntent } = await loadIntentCaptureFixture();
    const engine = new WorkflowEngine(
      new InMemoryArtifactRepository(),
      new StubAgentExecutor({
        status: "failed",
        outputs: {},
        error: { code: "clarification-required", message: "Need user input" },
      }),
      () => "execution-002",
    );

    const result = await engine.execute({
      workflow,
      inputs: { userIntent },
    });

    expect(result).toEqual({
      executionId: "execution-002",
      status: "failed",
      stateId: "intent-capture",
      outputs: {},
      error: { code: "clarification-required", message: "Need user input" },
    });
  });
});
