import { afterEach, describe, expect, test } from "bun:test";
import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";

import { buildSkillsPackage } from "../scripts/build.ts";

const temporaryRoots: string[] = [];

async function createTemporaryRoot(): Promise<string> {
  const root = join(
    tmpdir(),
    `intentloom-skills-${process.pid}-${crypto.randomUUID()}`,
  );
  temporaryRoots.push(root);
  await mkdir(root, { recursive: true });
  return root;
}

afterEach(async () => {
  await Promise.all(
    temporaryRoots.splice(0).map((root) =>
      rm(root, { force: true, recursive: true }),
    ),
  );
});

describe("skills distribution build", () => {
  test("copies valid skills and creates a deterministic manifest", async () => {
    const root = await createTemporaryRoot();
    const skillsRoot = join(root, "source");
    const outputRoot = join(root, "dist");
    await mkdir(join(skillsRoot, "intent-core", "references"), {
      recursive: true,
    });
    await Bun.write(
      join(skillsRoot, "intent-core", "SKILL.md"),
      "# Intent Core\n",
    );
    await Bun.write(
      join(skillsRoot, "intent-core", "references", "structure.md"),
      "# Structure\n",
    );

    const manifest = await buildSkillsPackage({
      skillsRoot,
      outputRoot,
      packageName: "@intentloom/skills",
      packageVersion: "0.1.0-alpha.0",
    });

    expect(manifest).toEqual({
      schemaVersion: 1,
      package: "@intentloom/skills",
      version: "0.1.0-alpha.0",
      skills: [
        {
          id: "intent-core",
          path: "skills/intent-core",
          entry: "skills/intent-core/SKILL.md",
        },
      ],
    });
    expect(
      await Bun.file(
        join(outputRoot, "skills", "intent-core", "SKILL.md"),
      ).text(),
    ).toBe("# Intent Core\n");
    expect(await Bun.file(join(outputRoot, "manifest.json")).json()).toEqual(
      manifest,
    );
  });

  test("supports an empty skills source", async () => {
    const root = await createTemporaryRoot();
    const skillsRoot = join(root, "source");
    await mkdir(skillsRoot, { recursive: true });

    const manifest = await buildSkillsPackage({
      skillsRoot,
      outputRoot: join(root, "dist"),
      packageName: "@intentloom/skills",
      packageVersion: "0.1.0-alpha.0",
    });

    expect(manifest.skills).toEqual([]);
  });

  test("rejects a skill without SKILL.md", async () => {
    const root = await createTemporaryRoot();
    const skillsRoot = join(root, "source");
    await mkdir(join(skillsRoot, "broken-skill"), { recursive: true });

    expect(
      buildSkillsPackage({
        skillsRoot,
        outputRoot: join(root, "dist"),
        packageName: "@intentloom/skills",
        packageVersion: "0.1.0-alpha.0",
      }),
    ).rejects.toThrow('Skill "broken-skill" is missing SKILL.md.');
  });
});
