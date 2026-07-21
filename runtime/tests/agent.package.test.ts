import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";

import {
  composeAgentPrompt,
  loadAgentPackage,
} from "../src/agents/index.ts";
import { loadWorkflow } from "../src/workflows/index.ts";

const repositoryRoot = resolve(import.meta.dir, "../..");
const agentsRoot = resolve(repositoryRoot, "agents");

const coreAgentIds = [
  "intent-agent",
  "design-agent",
  "planning-agent",
  "delivery-agent",
  "review-agent",
  "evolution-agent",
  "doctor-agent",
  "auditor-agent",
] as const;

describe("Agent Prompt Packages", () => {
  test("loads every Agent defined by CORE with all prompt modules", async () => {
    const packages = await Promise.all(
      coreAgentIds.map((agentId) =>
        loadAgentPackage(resolve(agentsRoot, agentId), { agentsRoot }),
      ),
    );

    expect(packages.map((agent) => agent.manifest.metadata.name)).toEqual(
      [...coreAgentIds],
    );

    for (const agent of packages) {
      expect(agent.documents.identity.content.trim().length).toBeGreaterThan(0);
      expect(agent.documents.instructions.length).toBeGreaterThan(0);
      expect(agent.documents.constraints.length).toBeGreaterThan(1);
      expect(agent.documents.examples.length).toBeGreaterThan(0);
      expect(agent.documents.knowledge.length).toBeGreaterThan(0);

      for (const document of [
        agent.documents.identity,
        ...agent.documents.instructions,
        ...agent.documents.constraints,
        ...agent.documents.examples,
        ...agent.documents.knowledge,
      ]) {
        expect(document.path.startsWith(agentsRoot)).toBe(true);
        expect(document.path.endsWith(".md")).toBe(true);
      }
    }
  });

  test("resolves every active Workflow Agent to a package", async () => {
    const workflows = await Promise.all([
      loadWorkflow(
        resolve(repositoryRoot, "workflows/intent-to-application.workflow.yaml"),
      ),
      loadWorkflow(resolve(repositoryRoot, "workflows/delivery.workflow.yaml")),
    ]);
    const activeAgentIds = new Set(
      workflows.flatMap((workflow) =>
        workflow.spec.stages.map((stage) => stage.agent),
      ),
    );

    expect([...activeAgentIds].sort()).toEqual([
      "auditor-agent",
      "delivery-agent",
      "design-agent",
      "intent-agent",
      "planning-agent",
    ]);

    await Promise.all(
      [...activeAgentIds].map((agentId) =>
        loadAgentPackage(resolve(agentsRoot, agentId), { agentsRoot }),
      ),
    );
  });

  test("composes opaque Markdown and Runtime context in the declared order", async () => {
    const agent = await loadAgentPackage(
      resolve(agentsRoot, "intent-agent"),
      { agentsRoot },
    );
    const prompt = composeAgentPrompt(agent, {
      workflow: { stage: "intent-capture" },
      artifacts: { userIntent: "user-intent/example/r1" },
      userInput: "Capture this request.",
    });
    const sectionTitles = [
      "Identity",
      "Constraints",
      "Instructions",
      "Examples",
      "Knowledge",
      "Workflow Context",
      "Artifacts",
      "User Request",
    ];
    const sectionMarker = (title: string) =>
      `====================\n${title}\n====================`;

    for (let index = 1; index < sectionTitles.length; index += 1) {
      expect(prompt.indexOf(sectionMarker(sectionTitles[index - 1]!))).toBeLessThan(
        prompt.indexOf(sectionMarker(sectionTitles[index]!)),
      );
    }

    expect(prompt).toContain("# CORE Constraints");
    expect(prompt).toContain('"stage": "intent-capture"');
    expect(prompt).toContain("Capture this request.");
  });
});
