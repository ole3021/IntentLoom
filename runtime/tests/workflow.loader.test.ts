import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";

import {
  loadWorkflow,
  validateWorkflow,
} from "../src/workflows/index.ts";
import { loadArtifact } from "../src/artifacts/index.ts";

const workflowSpec = resolve(
  import.meta.dir,
  "../../workflows/intent-to-application.workflow.yaml",
);

describe("Workflow loader", () => {
  test("loads and validates the CORE Intent Capture stage", async () => {
    const workflow = await loadWorkflow(workflowSpec);
    const intentCapture = workflow.spec.stages.find(
      (stage) => stage.id === "intent-capture",
    );

    expect(workflow.metadata.name).toBe("intent-to-application");
    expect(workflow.spec.inputs.userIntent?.artifact).toBe("user-intent");
    expect(workflow.spec.inputs.userIntent?.required).toBe(true);
    expect(intentCapture?.produces.intentSpecification?.artifact).toBe(
      "intent-specification",
    );
  });

  test("loads the CORE application and delivery lifecycles", async () => {
    const [applicationWorkflow, deliveryWorkflow] = await Promise.all([
      loadWorkflow(
        resolve(
          import.meta.dir,
          "../../workflows/intent-to-application.workflow.yaml",
        ),
      ),
      loadWorkflow(
        resolve(import.meta.dir, "../../workflows/delivery.workflow.yaml"),
      ),
    ]);

    expect(applicationWorkflow.spec.stages.map((stage) => stage.id)).toEqual([
      "intent-capture",
      "business-design",
      "technical-design",
      "delivery",
      "assembly",
      "governance",
    ]);
    expect(deliveryWorkflow.spec.stages.map((stage) => stage.id)).toEqual([
      "planning",
      "test-design",
      "red",
      "implementation",
      "green",
      "refactor",
      "validation",
    ]);
    expect(deliveryWorkflow.spec.outputs).toEqual({
      contextImplementation: { artifact: "context-implementation" },
      trace: { artifact: "trace" },
      evidence: { artifact: "evidence" },
    });
  });

  test("has a valid template for every Workflow Artifact type", async () => {
    const workflows = await Promise.all([
      loadWorkflow(
        resolve(import.meta.dir, "../../workflows/delivery.workflow.yaml"),
      ),
      loadWorkflow(workflowSpec),
    ]);
    const workflowArtifactTypes = new Set<string>();

    for (const workflow of workflows) {
      for (const input of Object.values(workflow.spec.inputs)) {
        workflowArtifactTypes.add(input.artifact);
      }
      for (const stage of workflow.spec.stages) {
        for (const output of Object.values(stage.produces)) {
          workflowArtifactTypes.add(output.artifact);
        }
      }
    }

    const loadedTemplateTypes = new Set(
      await Promise.all(
        [...workflowArtifactTypes].map(async (type) => {
          const artifact = await loadArtifact(
            resolve(
              import.meta.dir,
              `../../governance/templates/${type}.template.yaml`,
            ),
          );
          return artifact.metadata.type;
        }),
      ),
    );

    expect(loadedTemplateTypes).toEqual(workflowArtifactTypes);
  });

  test("rejects duplicate and unreachable stages", async () => {
    const workflow = await loadWorkflow(workflowSpec);
    const input = structuredClone(workflow);
    input.spec.stages.push({
      id: "intent-capture",
      name: "Duplicate Capture",
      agent: "test-agent",
      consumes: {},
      produces: {},
      next: "completed",
    });
    input.spec.stages.push({
      id: "orphan",
      name: "Unreachable Stage",
      agent: "test-agent",
      consumes: {},
      produces: {},
      next: "completed",
    });

    expect(() => validateWorkflow(input)).toThrow("stage IDs must be unique");
    expect(() => validateWorkflow(input)).toThrow(
      'stage "orphan" is unreachable',
    );
  });

  test("rejects an unknown Artifact reference", async () => {
    const workflow = await loadWorkflow(workflowSpec);
    const input = structuredClone(workflow);
    input.spec.stages[0]!.consumes.userIntent = {
      from: "workflow.inputs.missing",
    };

    expect(() => validateWorkflow(input)).toThrow(
      'references unknown workflow input "missing"',
    );
  });

  test("rejects workflow output type mismatches", async () => {
    const workflow = await loadWorkflow(workflowSpec);
    const input = structuredClone(workflow);
    input.spec.outputs.deployableApplication!.artifact = "user-intent";

    expect(() => validateWorkflow(input)).toThrow(
      'expects "user-intent" but references "deployable-application"',
    );
  });
});
