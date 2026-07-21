import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";

import {
  InMemoryArtifactRepository,
  loadArtifact,
  parseArtifact,
} from "../src/artifacts/index.ts";

const artifactTemplate = (name: string) =>
  resolve(import.meta.dir, "../../governance/templates", name);

const coreArtifactTemplateTypes = [
  "user-intent",
  "intent-specification",
  "business-specification",
  "technical-specification",
  "delivery-plan",
  "test-specification",
  "red-evidence",
  "implementation-change-set",
  "green-evidence",
  "refactored-change-set",
  "validation-result",
  "context-implementation",
  "trace",
  "evidence",
  "deployable-application",
  "delivery-record",
] as const;

describe("Artifact Runtime", () => {
  test("loads the User Intent and Intent Specification templates", async () => {
    const [userIntent, intentSpecification] = await Promise.all([
      loadArtifact(artifactTemplate("user-intent.template.yaml")),
      loadArtifact(artifactTemplate("intent-specification.template.yaml")),
    ]);

    expect(userIntent.metadata.type).toBe("user-intent");
    expect(userIntent.metadata.status).toBe("draft");
    expect(Object.keys(userIntent.sections)).toEqual(["request"]);
    expect(userIntent.sections.request?.[0]?.text).toContain(
      "原样记录用户的自然语言描述",
    );
    expect("type" in userIntent.sections.request![0]!).toBe(false);
    expect(intentSpecification.metadata.type).toBe("intent-specification");
    expect(intentSpecification.metadata.status).toBe("draft");
    expect(Object.keys(intentSpecification.sections)).toEqual([
      "goal",
      "actor",
      "scope",
      "exclusion",
      "constraint",
      "assumption",
      "technical-preference",
      "acceptance",
      "question",
    ]);
    expect(
      intentSpecification.sections.goal?.[0]?.attributes?.sourceStatementIds,
    ).toEqual(["request-001"]);
  });

  test("rejects duplicate statement IDs across sections", async () => {
    const artifact = await loadArtifact(
      artifactTemplate("user-intent.template.yaml"),
    );
    const input = structuredClone(artifact);
    input.sections.goal = [{ ...input.sections.request![0]! }];

    expect(() => parseArtifact(input)).toThrow("duplicate statement id");
  });

  test("rejects a statement ID that does not match its section type", async () => {
    const artifact = await loadArtifact(
      artifactTemplate("user-intent.template.yaml"),
    );
    const input = structuredClone(artifact);
    input.sections.request![0]!.id = "acceptance-999";

    expect(() => parseArtifact(input)).toThrow(
      "must match request-<numeric-sequence>",
    );
  });

  test("stores and retrieves Artifacts through the repository contract", async () => {
    const repository = new InMemoryArtifactRepository();
    const artifact = await loadArtifact(
      artifactTemplate("intent-specification.template.yaml"),
    );

    await repository.save(artifact);

    expect(await repository.has(artifact.metadata.id)).toBe(true);
    expect(await repository.get(artifact.metadata.id)).toEqual(artifact);
  });

  test("loads every CORE Artifact template", async () => {
    const artifacts = await Promise.all(
      coreArtifactTemplateTypes.map((type) =>
        loadArtifact(artifactTemplate(`${type}.template.yaml`)),
      ),
    );

    expect(artifacts.map((artifact) => artifact.metadata.type)).toEqual(
      [...coreArtifactTemplateTypes],
    );
    expect(
      artifacts.every((artifact) => artifact.metadata.status === "draft"),
    ).toBe(true);
  });
});
