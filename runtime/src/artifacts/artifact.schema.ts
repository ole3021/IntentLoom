import { z } from "zod";

export const ARTIFACT_API_VERSION = "intentloom.dev/v1" as const;

export const ARTIFACT_STATUSES = [
  "draft",
  "confirmed",
  "deprecated",
] as const;

const kebabCaseSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "must be a lowercase kebab-case identifier",
  );

export const ArtifactStatementSchema = z
  .object({
    id: kebabCaseSchema,
    text: z
      .string()
      .refine(
        (text) => text.trim().length > 0,
        "must contain non-whitespace characters",
      ),
    attributes: z.record(z.string(), z.unknown()).optional(),
  })
  .strict();

export const ArtifactSectionSchema = z
  .array(ArtifactStatementSchema)
  .min(1);

export const ArtifactSectionsSchema = z
  .record(kebabCaseSchema, ArtifactSectionSchema)
  .refine(
    (sections) => Object.keys(sections).length > 0,
    "must contain at least one section",
  );

export const ArtifactSchema = z
  .object({
    apiVersion: z.literal(ARTIFACT_API_VERSION),
    kind: z.literal("Artifact"),
    metadata: z
      .object({
        id: kebabCaseSchema,
        type: kebabCaseSchema,
        version: z.number().int().positive(),
        status: z.enum(ARTIFACT_STATUSES),
      })
      .strict(),
    sections: ArtifactSectionsSchema,
  })
  .strict();

export type ArtifactStatement = z.infer<typeof ArtifactStatementSchema>;
export type ArtifactSection = z.infer<typeof ArtifactSectionSchema>;
export type Artifact = z.infer<typeof ArtifactSchema>;
export type ArtifactStatus = Artifact["metadata"]["status"];
