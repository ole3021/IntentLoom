import { z } from "zod";

export const WORKFLOW_API_VERSION = "intentloom.dev/v1" as const;

const kebabCaseSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "must be a lowercase kebab-case identifier",
  );

const portNameSchema = z
  .string()
  .regex(
    /^[a-z][A-Za-z0-9]*$/,
    "must be a lower camel-case identifier",
  );

export const ArtifactReferenceSchema = z
  .object({
    from: z.string().min(1),
  })
  .strict();

export const WorkflowInputSchema = z
  .object({
    artifact: kebabCaseSchema,
    required: z.boolean().default(true),
  })
  .strict();

export const WorkflowOutputSchema = z
  .object({
    artifact: kebabCaseSchema,
  })
  .strict();

export const WorkflowStageSchema = z
  .object({
    id: kebabCaseSchema,
    name: z.string().min(1),
    agent: kebabCaseSchema,
    consumes: z
      .record(portNameSchema, ArtifactReferenceSchema)
      .default({}),
    produces: z.record(portNameSchema, WorkflowOutputSchema).default({}),
    next: kebabCaseSchema.optional(),
  })
  .strict();

export const TerminalStateSchema = z
  .object({
    id: kebabCaseSchema,
    type: z.enum(["success", "failure", "suspended"]),
    outputs: z
      .record(portNameSchema, ArtifactReferenceSchema)
      .optional(),
  })
  .strict();

export const WorkflowSchema = z
  .object({
    apiVersion: z.literal(WORKFLOW_API_VERSION),
    kind: z.literal("Workflow"),
    metadata: z
      .object({
        name: kebabCaseSchema,
        version: z
          .string()
          .regex(
            /^[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?$/,
            "must be a semantic version",
          ),
        description: z.string().min(1).optional(),
      })
      .strict(),
    spec: z
      .object({
        inputs: z.record(portNameSchema, WorkflowInputSchema).default({}),
        outputs: z.record(portNameSchema, WorkflowOutputSchema).default({}),
        stages: z.array(WorkflowStageSchema).min(1),
        terminalStates: z.array(TerminalStateSchema).min(1),
      })
      .strict(),
  })
  .strict();

export type WorkflowDefinition = z.infer<typeof WorkflowSchema>;
export type WorkflowStage = z.infer<typeof WorkflowStageSchema>;
export type TerminalState = z.infer<typeof TerminalStateSchema>;
export type ArtifactReference = z.infer<typeof ArtifactReferenceSchema>;
