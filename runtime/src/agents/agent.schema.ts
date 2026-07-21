import { z } from "zod";

export const AGENT_API_VERSION = "intentloom.dev/v1" as const;

const kebabCaseSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "must be a lowercase kebab-case identifier",
  );

const semanticVersionSchema = z
  .string()
  .regex(
    /^[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?$/,
    "must be a semantic version",
  );

const capabilitySchema = z
  .string()
  .regex(
    /^[a-z][a-z0-9-]*(?:\.[a-z][a-z0-9-]*)+$/,
    "must be a dot-separated lowercase capability identifier",
  );

const markdownReferenceSchema = z
  .string()
  .min(1)
  .regex(/\.md$/, "must reference a Markdown file");

export const AgentManifestSchema = z
  .object({
    apiVersion: z.literal(AGENT_API_VERSION),
    kind: z.literal("Agent"),
    metadata: z
      .object({
        name: kebabCaseSchema,
        version: semanticVersionSchema,
        description: z.string().min(1),
      })
      .strict(),
    role: z
      .object({
        identity: markdownReferenceSchema,
      })
      .strict(),
    instructions: z.array(markdownReferenceSchema).min(1),
    constraints: z.array(markdownReferenceSchema).min(1),
    examples: z.array(markdownReferenceSchema).min(1),
    knowledge: z.array(markdownReferenceSchema).default([]),
    capabilities: z.array(capabilitySchema).min(1),
    skills: z.array(kebabCaseSchema).default([]),
    artifacts: z
      .object({
        consumes: z.array(kebabCaseSchema).default([]),
        produces: z.array(kebabCaseSchema).default([]),
      })
      .strict(),
  })
  .strict();

export type AgentManifest = z.infer<typeof AgentManifestSchema>;
