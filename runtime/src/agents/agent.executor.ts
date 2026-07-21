import type { Artifact } from "../artifacts/artifact.schema.ts";
import type { WorkflowStage } from "../workflows/workflow.schema.ts";

export type AgentExecutionRequest = {
  workflowId: string;
  executionId: string;
  stage: WorkflowStage;
  inputs: Record<string, Artifact>;
  context: Record<string, unknown>;
};

export type AgentExecutionResult = {
  status: "completed" | "failed" | "suspended";
  outputs: Record<string, Artifact>;
  state?: Record<string, unknown>;
  error?: {
    code: string;
    message: string;
  };
};

export interface AgentExecutor {
  execute(
    agentId: string,
    request: AgentExecutionRequest,
  ): Promise<AgentExecutionResult>;
}
