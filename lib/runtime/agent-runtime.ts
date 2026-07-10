import type { ActionTraceStep, AgentEvent, AgentEventType } from "@/types";

type EventInput = {
  type: AgentEventType;
  title: string;
  summary: string;
  label?: string;
  metadata?: Record<string, string | number | boolean>;
};

type TraceInput = Omit<ActionTraceStep, "id" | "order">;

export type RuntimeToolResult<TOutput> = {
  output: TOutput;
  durationMs: number;
};

export type AgentRuntime = {
  runId: string;
  recordEvent: (input: EventInput) => AgentEvent;
  recordTrace: (input: TraceInput) => ActionTraceStep;
  runTool: <TOutput>(
    toolName: string,
    summary: string,
    callback: () => TOutput,
  ) => RuntimeToolResult<TOutput>;
  getEvents: () => readonly AgentEvent[];
  getTrace: () => readonly ActionTraceStep[];
};

function createId(prefix: string, count: number) {
  return `${prefix}-${String(count).padStart(3, "0")}`;
}

function nowMs() {
  return Math.round(performance.now());
}

export function createAgentRuntime(runId = `run-${Date.now()}`): AgentRuntime {
  const events: AgentEvent[] = [];
  const trace: ActionTraceStep[] = [];

  function recordEvent(input: EventInput) {
    const event: AgentEvent = {
      id: createId("evt", events.length + 1),
      timestamp: new Date().toISOString(),
      ...input,
    };

    events.push(event);
    return event;
  }

  function recordTrace(input: TraceInput) {
    const step: ActionTraceStep = {
      id: createId("trace", trace.length + 1),
      order: trace.length + 1,
      ...input,
    };

    trace.push(step);
    return step;
  }

  function runTool<TOutput>(
    toolName: string,
    summary: string,
    callback: () => TOutput,
  ): RuntimeToolResult<TOutput> {
    const startedAt = nowMs();

    recordEvent({
      type: "tool_call",
      title: `tool_call: ${toolName}`,
      summary,
      label: "工具调用",
      metadata: {
        toolName,
      },
    });

    const output = callback();
    const durationMs = Math.max(0, nowMs() - startedAt);

    recordEvent({
      type: "tool_result",
      title: "tool_result",
      summary: `${toolName} completed in ${durationMs}ms.`,
      label: "观察",
      metadata: {
        toolName,
        durationMs,
      },
    });

    return {
      output,
      durationMs,
    };
  }

  return {
    runId,
    recordEvent,
    recordTrace,
    runTool,
    getEvents: () => events,
    getTrace: () => trace,
  };
}
