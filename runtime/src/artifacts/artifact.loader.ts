import { loadYamlFile } from "../shared/yaml.loader.ts";
import { formatZodError } from "../shared/zod-error.ts";
import { ArtifactSchema, type Artifact } from "./artifact.schema.ts";
import { validateArtifact } from "./artifact.validation.ts";

export function parseArtifact(input: unknown, source = "<value>"): Artifact {
  const result = ArtifactSchema.safeParse(input);

  if (!result.success) {
    throw new Error(
      `Invalid artifact definition: ${source}\n${formatZodError(result.error)}`,
    );
  }

  validateArtifact(result.data);
  return result.data;
}

export async function loadArtifact(filePath: string): Promise<Artifact> {
  return parseArtifact(await loadYamlFile(filePath), filePath);
}
