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

export type AgentRunResult = {
  runId: string;
  events: readonly AgentEvent[];
  trace: readonly ActionTraceStep[];
  blocks: readonly A2UIBlock[];
};

import type { A2UIBlock } from "./a2ui";
