import { realpath } from "node:fs/promises";
import { basename, dirname, isAbsolute, join, relative, resolve } from "node:path";

import { loadYamlFile } from "../shared/yaml.loader.ts";
import { formatZodError } from "../shared/zod-error.ts";
import {
  AgentManifestSchema,
  type AgentManifest,
} from "./agent.schema.ts";

export interface PromptDocument {
  reference: string;
  path: string;
  content: string;
}

export interface LoadedAgentPackage {
  manifest: AgentManifest;
  packageRoot: string;
  documents: {
    identity: PromptDocument;
    instructions: PromptDocument[];
    constraints: PromptDocument[];
    examples: PromptDocument[];
    knowledge: PromptDocument[];
  };
}

export interface LoadAgentPackageOptions {
  agentsRoot?: string;
}

export function parseAgentManifest(
  input: unknown,
  source = "<value>",
): AgentManifest {
  const result = AgentManifestSchema.safeParse(input);

  if (!result.success) {
    throw new Error(
      `Invalid Agent manifest: ${source}\n${formatZodError(result.error)}`,
    );
  }

  return result.data;
}

function isWithinRoot(root: string, target: string): boolean {
  const pathFromRoot = relative(root, target);
  return (
    pathFromRoot === "" ||
    (!pathFromRoot.startsWith("..") && !isAbsolute(pathFromRoot))
  );
}

async function loadPromptDocument(
  reference: string,
  packageRoot: string,
  agentsRoot: string,
): Promise<PromptDocument> {
  if (isAbsolute(reference)) {
    throw new Error(
      `Agent prompt reference must be relative: ${reference}`,
    );
  }

  const requestedPath = resolve(packageRoot, reference);
  const file = Bun.file(requestedPath);
  if (!(await file.exists())) {
    throw new Error(`Agent prompt document does not exist: ${requestedPath}`);
  }

  const documentPath = await realpath(requestedPath);
  if (!isWithinRoot(agentsRoot, documentPath)) {
    throw new Error(
      `Agent prompt reference escapes the agents root: ${reference}`,
    );
  }

  return {
    reference,
    path: documentPath,
    content: await file.text(),
  };
}

export async function loadAgentPackage(
  packageDirectory: string,
  options: LoadAgentPackageOptions = {},
): Promise<LoadedAgentPackage> {
  const packageRoot = await realpath(resolve(packageDirectory));
  const agentsRoot = await realpath(
    resolve(options.agentsRoot ?? dirname(packageRoot)),
  );

  if (!isWithinRoot(agentsRoot, packageRoot)) {
    throw new Error(`Agent package escapes the agents root: ${packageRoot}`);
  }

  const manifestPath = join(packageRoot, "agent.yaml");
  const manifest = parseAgentManifest(
    await loadYamlFile(manifestPath),
    manifestPath,
  );

  if (basename(packageRoot) !== manifest.metadata.name) {
    throw new Error(
      `Agent package directory "${basename(packageRoot)}" does not match manifest name "${manifest.metadata.name}".`,
    );
  }

  const load = (reference: string) =>
    loadPromptDocument(reference, packageRoot, agentsRoot);

  const [identity, instructions, constraints, examples, knowledge] =
    await Promise.all([
      load(manifest.role.identity),
      Promise.all(manifest.instructions.map(load)),
      Promise.all(manifest.constraints.map(load)),
      Promise.all(manifest.examples.map(load)),
      Promise.all(manifest.knowledge.map(load)),
    ]);

  return {
    manifest,
    packageRoot,
    documents: {
      identity,
      instructions,
      constraints,
      examples,
      knowledge,
    },
  };
}
