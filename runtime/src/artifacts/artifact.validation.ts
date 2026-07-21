import type { Artifact } from "./artifact.schema.ts";

export class ArtifactSemanticError extends Error {
  constructor(
    readonly artifactId: string,
    readonly issues: readonly string[],
  ) {
    super(
      `Invalid artifact semantics for "${artifactId}":\n${issues
        .map((issue) => `- ${issue}`)
        .join("\n")}`,
    );
    this.name = "ArtifactSemanticError";
  }
}

export function validateArtifact(artifact: Artifact): void {
  const issues: string[] = [];
  const statementIds = new Set<string>();

  for (const [sectionType, statements] of Object.entries(artifact.sections)) {
    for (const statement of statements) {
      if (statementIds.has(statement.id)) {
        issues.push(`duplicate statement id "${statement.id}"`);
      }
      statementIds.add(statement.id);

      const expectedPrefix = `${sectionType}-`;
      const sequence = statement.id.slice(expectedPrefix.length);
      if (
        !statement.id.startsWith(expectedPrefix) ||
        !/^[0-9]{3,}$/.test(sequence)
      ) {
        issues.push(
          `statement "${statement.id}" in section "${sectionType}" must match ${sectionType}-<numeric-sequence>`,
        );
      }
    }
  }

  if (issues.length > 0) {
    throw new ArtifactSemanticError(artifact.metadata.id, issues);
  }
}
