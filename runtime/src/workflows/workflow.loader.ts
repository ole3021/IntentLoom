import { loadYamlFile } from "../shared/yaml.loader.ts";
import { formatZodError } from "../shared/zod-error.ts";
import {
  WorkflowSchema,
  type WorkflowDefinition,
} from "./workflow.schema.ts";
import { validateWorkflow } from "./workflow.validation.ts";

export function parseWorkflow(
  input: unknown,
  source = "<value>",
): WorkflowDefinition {
  const result = WorkflowSchema.safeParse(input);

  if (!result.success) {
    throw new Error(
      `Invalid workflow definition: ${source}\n${formatZodError(result.error)}`,
    );
  }

  validateWorkflow(result.data);
  return result.data;
}

export async function loadWorkflow(
  filePath: string,
): Promise<WorkflowDefinition> {
  return parseWorkflow(await loadYamlFile(filePath), filePath);
}
