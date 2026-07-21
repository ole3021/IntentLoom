import type { WorkflowDefinition } from "./workflow.schema.ts";

type ParsedReference =
  | { kind: "workflow-input"; inputName: string }
  | { kind: "stage-output"; stageId: string; outputName: string };

export class WorkflowSemanticError extends Error {
  constructor(
    readonly workflowId: string,
    readonly issues: readonly string[],
  ) {
    super(
      `Invalid workflow semantics for "${workflowId}":\n${issues
        .map((issue) => `- ${issue}`)
        .join("\n")}`,
    );
    this.name = "WorkflowSemanticError";
  }
}

function parseArtifactReference(reference: string): ParsedReference | undefined {
  const workflowInputMatch =
    /^workflow\.inputs\.([a-z][A-Za-z0-9]*)$/.exec(reference);
  if (workflowInputMatch?.[1]) {
    return { kind: "workflow-input", inputName: workflowInputMatch[1] };
  }

  const stageOutputMatch =
    /^stages\.([a-z0-9]+(?:-[a-z0-9]+)*)\.outputs\.([a-z][A-Za-z0-9]*)$/.exec(
      reference,
    );
  if (stageOutputMatch?.[1] && stageOutputMatch[2]) {
    return {
      kind: "stage-output",
      stageId: stageOutputMatch[1],
      outputName: stageOutputMatch[2],
    };
  }

  return undefined;
}

export function validateWorkflow(workflow: WorkflowDefinition): void {
  const issues: string[] = [];
  const stageById = new Map<
    string,
    WorkflowDefinition["spec"]["stages"][number]
  >();
  const terminalById = new Map<
    string,
    WorkflowDefinition["spec"]["terminalStates"][number]
  >();

  for (const stage of workflow.spec.stages) {
    if (!stageById.has(stage.id)) {
      stageById.set(stage.id, stage);
    }
  }
  for (const terminal of workflow.spec.terminalStates) {
    if (!terminalById.has(terminal.id)) {
      terminalById.set(terminal.id, terminal);
    }
  }

  if (stageById.size !== workflow.spec.stages.length) {
    issues.push("stage IDs must be unique");
  }
  if (terminalById.size !== workflow.spec.terminalStates.length) {
    issues.push("terminal state IDs must be unique");
  }
  for (const stageId of stageById.keys()) {
    if (terminalById.has(stageId)) {
      issues.push(`state id "${stageId}" is used by a stage and terminal state`);
    }
  }

  for (const stage of workflow.spec.stages) {
    if (!stage.next) {
      issues.push(`stage "${stage.id}" must define next`);
    } else if (!stageById.has(stage.next) && !terminalById.has(stage.next)) {
      issues.push(
        `stage "${stage.id}" points to unknown next state "${stage.next}"`,
      );
    }
  }

  const stageOrder = new Map<string, number>();
  let current = workflow.spec.stages[0];
  while (current) {
    if (stageOrder.has(current.id)) {
      issues.push(`workflow contains a cycle at stage "${current.id}"`);
      break;
    }
    stageOrder.set(current.id, stageOrder.size);

    if (!current.next || terminalById.has(current.next)) {
      break;
    }

    current = stageById.get(current.next);
  }

  for (const stage of workflow.spec.stages) {
    if (!stageOrder.has(stage.id)) {
      issues.push(`stage "${stage.id}" is unreachable`);
    }
  }

  const resolveReferenceType = (
    reference: string,
    owner: string,
    consumerStageId?: string,
  ): string | undefined => {
    const parsed = parseArtifactReference(reference);
    if (!parsed) {
      issues.push(`${owner} has invalid artifact reference "${reference}"`);
      return undefined;
    }

    if (parsed.kind === "workflow-input") {
      const input = workflow.spec.inputs[parsed.inputName];
      if (!input) {
        issues.push(`${owner} references unknown workflow input "${parsed.inputName}"`);
        return undefined;
      }
      return input.artifact;
    }

    const sourceStage = stageById.get(parsed.stageId);
    if (!sourceStage) {
      issues.push(`${owner} references unknown stage "${parsed.stageId}"`);
      return undefined;
    }
    const output = sourceStage.produces[parsed.outputName];
    if (!output) {
      issues.push(
        `${owner} references unknown output "${parsed.outputName}" of stage "${parsed.stageId}"`,
      );
      return undefined;
    }

    if (consumerStageId) {
      const sourceIndex = stageOrder.get(parsed.stageId);
      const consumerIndex = stageOrder.get(consumerStageId);
      if (
        sourceIndex !== undefined &&
        consumerIndex !== undefined &&
        sourceIndex >= consumerIndex
      ) {
        issues.push(
          `${owner} references stage "${parsed.stageId}" before its output is available`,
        );
      }
    }

    return output.artifact;
  };

  for (const stage of workflow.spec.stages) {
    for (const [inputName, reference] of Object.entries(stage.consumes)) {
      resolveReferenceType(
        reference.from,
        `input "${inputName}" of stage "${stage.id}"`,
        stage.id,
      );
    }
  }

  for (const terminal of workflow.spec.terminalStates) {
    const terminalOutputs = terminal.outputs ?? {};

    for (const [outputName, reference] of Object.entries(terminalOutputs)) {
      const outputDefinition = workflow.spec.outputs[outputName];
      if (!outputDefinition) {
        issues.push(
          `terminal state "${terminal.id}" declares unknown workflow output "${outputName}"`,
        );
        continue;
      }

      const referencedType = resolveReferenceType(
        reference.from,
        `output "${outputName}" of terminal state "${terminal.id}"`,
      );
      if (referencedType && referencedType !== outputDefinition.artifact) {
        issues.push(
          `workflow output "${outputName}" expects "${outputDefinition.artifact}" but references "${referencedType}"`,
        );
      }
    }

    if (terminal.type === "success") {
      for (const outputName of Object.keys(workflow.spec.outputs)) {
        if (!terminalOutputs[outputName]) {
          issues.push(
            `success terminal state "${terminal.id}" must map workflow output "${outputName}"`,
          );
        }
      }
    }
  }

  if (issues.length > 0) {
    throw new WorkflowSemanticError(workflow.metadata.name, issues);
  }
}
