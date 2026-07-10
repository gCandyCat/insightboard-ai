import type { A2UIBlock } from "./a2ui";

export type AgentEventType =
  | "agent_started"
  | "thinking"
  | "tool_call"
  | "tool_result"
  | "dashboard_ready"
  | "error";

export type AgentEvent = {
  id: string;
  type: AgentEventType;
  title: string;
  summary: string;
  timestamp: string;
  label?: string;
  metadata?: Record<string, string | number | boolean>;
};

export type ActionTraceStep = {
  id: string;
  order: number;
  action: string;
  rationale: string;
  observation: string;
  toolName?: string;
};

export type ToolCallSummary = {
  id: string;
  name: string;
  result: string;
  durationMs: number;
};

export type AgentRunStatus = "completed" | "failed";

export type AgentRunRequest = {
  question: string;
};

export type AgentRunError = {
  code: "invalid_request" | "agent_run_failed";
  message: string;
};

export type AgentRunResult = {
  runId: string;
  status: AgentRunStatus;
  events: readonly AgentEvent[];
  trace: readonly ActionTraceStep[];
  blocks: readonly A2UIBlock[];
};

export type AgentRunResponse = AgentRunResult | AgentRunError;
