import type {
  LoadedAgentPackage,
  PromptDocument,
} from "./agent.loader.ts";

export interface AgentPromptContext {
  workflow?: unknown;
  artifacts?: unknown;
  userInput: string;
}

function renderDocuments(documents: PromptDocument[]): string {
  return documents.map((document) => document.content.trim()).join("\n\n");
}

function renderRuntimeValue(value: unknown): string {
  if (typeof value === "string") {
    return value.trim();
  }

  return JSON.stringify(value, null, 2) ?? String(value);
}

function section(title: string, content: string): string {
  return `====================\n${title}\n====================\n${content}`;
}

export function composeAgentPrompt(
  agentPackage: LoadedAgentPackage,
  context: AgentPromptContext,
): string {
  const sections = [
    section("Identity", agentPackage.documents.identity.content.trim()),
    section("Constraints", renderDocuments(agentPackage.documents.constraints)),
    section("Instructions", renderDocuments(agentPackage.documents.instructions)),
    section("Examples", renderDocuments(agentPackage.documents.examples)),
  ];

  if (agentPackage.documents.knowledge.length > 0) {
    sections.push(
      section("Knowledge", renderDocuments(agentPackage.documents.knowledge)),
    );
  }

  if (context.workflow !== undefined) {
    sections.push(section("Workflow Context", renderRuntimeValue(context.workflow)));
  }

  if (context.artifacts !== undefined) {
    sections.push(section("Artifacts", renderRuntimeValue(context.artifacts)));
  }

  sections.push(section("User Request", context.userInput.trim()));

  return `${sections.join("\n\n")}\n`;
}
