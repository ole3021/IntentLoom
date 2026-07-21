import { parseArtifact } from "../artifacts/artifact.loader.ts";
import type { Artifact } from "../artifacts/artifact.schema.ts";
import type { ArtifactRepository } from "../artifacts/artifact.repository.ts";
import type {
  AgentExecutionResult,
  AgentExecutor,
} from "../agents/agent.executor.ts";
import type {
  TerminalState,
  WorkflowDefinition,
  WorkflowStage,
} from "./workflow.schema.ts";
import { validateWorkflow } from "./workflow.validation.ts";

export type WorkflowExecutionInput = {
  workflow: WorkflowDefinition;
  inputs: Record<string, Artifact>;
  context?: Record<string, unknown>;
};

export type WorkflowExecutionResult = {
  executionId: string;
  status: "completed" | "failed" | "suspended";
  stateId: string;
  outputs: Record<string, Artifact>;
  error?: AgentExecutionResult["error"];
};

export class WorkflowEngine {
  constructor(
    private readonly artifactRepository: ArtifactRepository,
    private readonly agentExecutor: AgentExecutor,
    private readonly createExecutionId: () => string = () => crypto.randomUUID(),
  ) {}

  async execute(
    input: WorkflowExecutionInput,
  ): Promise<WorkflowExecutionResult> {
    validateWorkflow(input.workflow);

    const executionId = this.createExecutionId();
    const runtimeArtifacts = new Map<string, Artifact>();
    this.registerWorkflowInputs(
      input.workflow,
      input.inputs,
      runtimeArtifacts,
    );

    let currentStage: WorkflowStage | undefined = input.workflow.spec.stages[0];

    while (currentStage) {
      const stageInputs = this.resolveStageInputs(
        currentStage,
        runtimeArtifacts,
      );
      const result = await this.agentExecutor.execute(currentStage.agent, {
        workflowId: input.workflow.metadata.name,
        executionId,
        stage: currentStage,
        inputs: stageInputs,
        context: input.context ?? {},
      });

      if (result.status === "failed") {
        return {
          executionId,
          status: "failed",
          stateId: currentStage.id,
          outputs: {},
          ...(result.error ? { error: result.error } : {}),
        };
      }

      if (result.status === "suspended") {
        return {
          executionId,
          status: "suspended",
          stateId: currentStage.id,
          outputs: this.validateStageOutputs(
            currentStage,
            result.outputs,
            false,
          ),
        };
      }

      await this.persistStageOutputs(
        currentStage,
        result.outputs,
        runtimeArtifacts,
      );

      const nextStateId = currentStage.next;
      if (!nextStateId) {
        throw new Error(`Stage "${currentStage.id}" does not define next.`);
      }

      const terminalState = input.workflow.spec.terminalStates.find(
        (state) => state.id === nextStateId,
      );
      if (terminalState) {
        return this.completeAtTerminal(
          terminalState,
          executionId,
          runtimeArtifacts,
        );
      }

      currentStage = input.workflow.spec.stages.find(
        (stage) => stage.id === nextStateId,
      );
      if (!currentStage) {
        throw new Error(`Unknown next stage "${nextStateId}".`);
      }
    }

    throw new Error(
      `Workflow "${input.workflow.metadata.name}" ended unexpectedly.`,
    );
  }

  private registerWorkflowInputs(
    workflow: WorkflowDefinition,
    inputs: Record<string, Artifact>,
    runtimeArtifacts: Map<string, Artifact>,
  ): void {
    for (const inputName of Object.keys(inputs)) {
      if (!workflow.spec.inputs[inputName]) {
        throw new Error(`Unknown workflow input "${inputName}".`);
      }
    }

    for (const [inputName, inputDefinition] of Object.entries(
      workflow.spec.inputs,
    )) {
      const rawArtifact = inputs[inputName];
      if (!rawArtifact) {
        if (inputDefinition.required) {
          throw new Error(`Missing workflow input "${inputName}".`);
        }
        continue;
      }

      const artifact = parseArtifact(
        rawArtifact,
        `workflow input "${inputName}"`,
      );
      if (artifact.metadata.type !== inputDefinition.artifact) {
        throw new Error(
          `Workflow input "${inputName}" expects artifact type "${inputDefinition.artifact}" but received "${artifact.metadata.type}".`,
        );
      }

      runtimeArtifacts.set(`workflow.inputs.${inputName}`, artifact);
    }
  }

  private resolveStageInputs(
    stage: WorkflowStage,
    runtimeArtifacts: Map<string, Artifact>,
  ): Record<string, Artifact> {
    const inputs: Record<string, Artifact> = {};

    for (const [inputName, reference] of Object.entries(stage.consumes)) {
      const artifact = runtimeArtifacts.get(reference.from);
      if (!artifact) {
        throw new Error(
          `Stage "${stage.id}" cannot resolve artifact reference "${reference.from}".`,
        );
      }
      inputs[inputName] = artifact;
    }

    return inputs;
  }

  private validateStageOutputs(
    stage: WorkflowStage,
    outputs: Record<string, Artifact>,
    requireAll: boolean,
  ): Record<string, Artifact> {
    for (const outputName of Object.keys(outputs)) {
      if (!stage.produces[outputName]) {
        throw new Error(
          `Agent "${stage.agent}" produced undeclared output "${outputName}".`,
        );
      }
    }

    const validated: Record<string, Artifact> = {};
    for (const [outputName, outputDefinition] of Object.entries(
      stage.produces,
    )) {
      const rawArtifact = outputs[outputName];
      if (!rawArtifact) {
        if (requireAll) {
          throw new Error(
            `Agent "${stage.agent}" did not produce required output "${outputName}".`,
          );
        }
        continue;
      }

      const artifact = parseArtifact(
        rawArtifact,
        `output "${outputName}" of stage "${stage.id}"`,
      );
      if (artifact.metadata.type !== outputDefinition.artifact) {
        throw new Error(
          `Stage output "${stage.id}.${outputName}" expects artifact type "${outputDefinition.artifact}" but received "${artifact.metadata.type}".`,
        );
      }
      validated[outputName] = artifact;
    }

    return validated;
  }

  private async persistStageOutputs(
    stage: WorkflowStage,
    outputs: Record<string, Artifact>,
    runtimeArtifacts: Map<string, Artifact>,
  ): Promise<void> {
    const validated = this.validateStageOutputs(stage, outputs, true);

    for (const [outputName, artifact] of Object.entries(validated)) {
      runtimeArtifacts.set(
        `stages.${stage.id}.outputs.${outputName}`,
        artifact,
      );
      await this.artifactRepository.save(artifact);
    }
  }

  private completeAtTerminal(
    terminalState: TerminalState,
    executionId: string,
    runtimeArtifacts: Map<string, Artifact>,
  ): WorkflowExecutionResult {
    const outputs: Record<string, Artifact> = {};

    for (const [outputName, reference] of Object.entries(
      terminalState.outputs ?? {},
    )) {
      const artifact = runtimeArtifacts.get(reference.from);
      if (!artifact) {
        throw new Error(
          `Cannot resolve workflow output "${reference.from}".`,
        );
      }
      outputs[outputName] = artifact;
    }

    const status =
      terminalState.type === "success"
        ? "completed"
        : terminalState.type === "failure"
          ? "failed"
          : "suspended";

    return {
      executionId,
      status,
      stateId: terminalState.id,
      outputs,
    };
  }
}
