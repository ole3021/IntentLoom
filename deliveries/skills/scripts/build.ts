import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { join } from "node:path";

export interface SkillManifestEntry {
  id: string;
  path: string;
  entry: string;
}

export interface SkillsManifest {
  schemaVersion: 1;
  package: string;
  version: string;
  skills: SkillManifestEntry[];
}

export interface BuildSkillsPackageOptions {
  skillsRoot: string;
  outputRoot: string;
  packageName: string;
  packageVersion: string;
}

export async function buildSkillsPackage(
  options: BuildSkillsPackageOptions,
): Promise<SkillsManifest> {
  const { skillsRoot, outputRoot, packageName, packageVersion } = options;
  const outputSkillsRoot = join(outputRoot, "skills");

  await rm(outputRoot, { force: true, recursive: true });
  await mkdir(outputSkillsRoot, { recursive: true });

  const sourceEntries = await readdir(skillsRoot, { withFileTypes: true });
  const skillDirectories = sourceEntries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .sort((left, right) => left.name.localeCompare(right.name));

  const skills: SkillManifestEntry[] = [];

  for (const skillDirectory of skillDirectories) {
    const skillId = skillDirectory.name;
    const sourceDirectory = join(skillsRoot, skillId);
    const skillEntry = join(sourceDirectory, "SKILL.md");

    if (!(await Bun.file(skillEntry).exists())) {
      throw new Error(`Skill "${skillId}" is missing SKILL.md.`);
    }

    await cp(sourceDirectory, join(outputSkillsRoot, skillId), {
      recursive: true,
    });

    skills.push({
      id: skillId,
      path: `skills/${skillId}`,
      entry: `skills/${skillId}/SKILL.md`,
    });
  }

  const manifest: SkillsManifest = {
    schemaVersion: 1,
    package: packageName,
    version: packageVersion,
    skills,
  };

  await Bun.write(
    join(outputRoot, "manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );

  return manifest;
}

async function buildCurrentPackage(): Promise<void> {
  const packageRoot = join(import.meta.dir, "..");
  const repositoryRoot = join(packageRoot, "..", "..");
  const packageJson = await Bun.file(join(packageRoot, "package.json")).json();

  const manifest = await buildSkillsPackage({
    skillsRoot: join(repositoryRoot, "skills"),
    outputRoot: join(packageRoot, "dist"),
    packageName: String(packageJson.name),
    packageVersion: String(packageJson.version),
  });

  console.log(
    `Built ${manifest.package}@${manifest.version} with ${manifest.skills.length} skill(s).`,
  );
}

if (import.meta.main) {
  await buildCurrentPackage();
}
