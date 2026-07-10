# BIAnalystAgent Runtime Events Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Stage 4 by running the typed dashboard Skills through a lightweight BIAnalystAgent runtime, exposing a safe POST API and a frontend Events Timeline.

**Architecture:** `lib/runtime/` owns run lifecycle, event creation, and safe tool-call wrappers. `lib/agent/` owns `BIAnalystAgent`, which composes the existing typed Skills into one run result. `app/api/agent/run/route.ts` is the only backend entry point for this stage, and `components/workspace/` becomes a client-side workflow that calls the API and renders returned events and blocks.

**Tech Stack:** Next.js App Router, TypeScript, React client components, Tailwind CSS, existing typed Skills, existing ecommerce mock data, existing A2UI renderer, existing ECharts rendering.

## Global Constraints

- Do not implement OpenAI, Structured Outputs, CSV upload, Supabase, auth, persistence, deployment, streaming, or multi-agent behavior in this slice.
- `OPENAI_API_KEY` is not required for Stage 4.
- AI must not directly generate executable chart code.
- Runtime events must expose concise action rationales, tool calls, and observations, not private chain-of-thought.
- Full prompts, raw tool inputs, and debug payloads must not be returned from the API.
- Frontend renders only validated `A2UIBlock[]` returned by the backend.
- Do not start the local dev server unless explicitly requested.
- Run `node node_modules\typescript\bin\tsc --noEmit` and `node node_modules\eslint\bin\eslint.js .` before handoff.

---

## File Structure

- Modify `types/agent.ts`: add Stage 4 request/response types and keep existing event, trace, and run result contracts usable by the API and frontend.
- Create `lib/runtime/agent-runtime.ts`: implement `createAgentRuntime`, event recording, trace recording, and tool-call wrapping.
- Create `lib/runtime/index.ts`: public exports for runtime helpers.
- Create `lib/agent/bi-analyst-agent.ts`: implement `runBIAnalystAgent` using current mock dataset/profile plus typed Skills.
- Create `lib/agent/index.ts`: public exports for Agent helpers.
- Create `app/api/agent/run/route.ts`: implement safe `POST /api/agent/run`.
- Modify `components/workspace/workspace-view.tsx`: convert Workspace to a client component with editable prompt, loading/error states, API call, returned events, and returned blocks.
- Modify `types/domain-contracts.test-d.ts`: add compile-time contracts for runtime, agent, and API-facing types.
- Modify `docs/process/next-actions.md`: record Stage 4 as the active implementation plan.

---

### Task 1: Stage 4 Agent Contracts

**Files:**
- Modify: `types/agent.ts`
- Modify: `types/domain-contracts.test-d.ts`

**Interfaces:**
- Consumes: existing `A2UIBlock`, `AgentEvent`, `ActionTraceStep`.
- Produces: `AgentRunStatus`, `AgentRunRequest`, `AgentRunResponse`, `AgentRunError`, and a Stage 4-compatible `AgentRunResult`.

- [ ] **Step 1: Add failing contracts**

In `types/domain-contracts.test-d.ts`, extend the existing type import from `./index`:

```ts
import type {
  A2UIBlock,
  AgentEvent,
  AgentRunRequest,
  AgentRunResponse,
  DatasetField,
  EcommerceOrder,
  UserProfile,
} from "./index";
```

Add these contract values after the existing `event` constant:

```ts
const agentRunRequest: AgentRunRequest = {
  question: "帮我分析这份电商销售数据，生成一个管理层仪表盘",
};

const agentRunResponse: AgentRunResponse = {
  runId: "run-test",
  status: "completed",
  events: [event],
  trace: [],
  blocks: [block],
};

agentRunRequest.question satisfies string;
agentRunResponse.status satisfies "completed" | "failed";
agentRunResponse.events[0] satisfies AgentEvent;
agentRunResponse.blocks[0] satisfies A2UIBlock;
```

- [ ] **Step 2: Run the failing type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: FAIL because `AgentRunRequest` and `AgentRunResponse` are not exported yet.

- [ ] **Step 3: Update agent types**

Replace `types/agent.ts` with:

```ts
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
```

- [ ] **Step 4: Run type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: PASS for type contracts added in this task.

---

### Task 2: Runtime Event Recorder

**Files:**
- Create: `lib/runtime/agent-runtime.ts`
- Create: `lib/runtime/index.ts`
- Modify: `types/domain-contracts.test-d.ts`

**Interfaces:**
- Consumes: `AgentEvent`, `AgentEventType`, `ActionTraceStep`.
- Produces: `createAgentRuntime`, `AgentRuntime`, `RuntimeToolResult<TOutput>`.

- [ ] **Step 1: Add failing runtime contracts**

In `types/domain-contracts.test-d.ts`, add imports:

```ts
import { createAgentRuntime } from "../lib/runtime";
```

Add this contract near the Skill contracts:

```ts
const runtime = createAgentRuntime("run-test");
const runtimeEvent = runtime.recordEvent({
  type: "agent_started",
  title: "agent_started",
  summary: "Runtime context initialized.",
  label: "事件",
});
runtime.recordTrace({
  action: "初始化运行上下文",
  rationale: "使用默认用户画像和内置电商数据作为演示输入。",
  observation: "已加载 mock ecommerce dataset。",
});

runtime.runTool("schemaSkill", "检查字段与语义类型", () => schemaResult);

runtime.runId satisfies string;
runtimeEvent satisfies AgentEvent;
runtime.getEvents()[0] satisfies AgentEvent;
runtime.getTrace()[0] satisfies ActionTraceStep;
```

Also add `ActionTraceStep` to the existing type import from `./index`.

- [ ] **Step 2: Run the failing type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: FAIL because `../lib/runtime` does not exist yet.

- [ ] **Step 3: Implement runtime**

Create `lib/runtime/agent-runtime.ts`:

```ts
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
    const startedAt = performance.now();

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
    const durationMs = Math.round(performance.now() - startedAt);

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
```

- [ ] **Step 4: Export runtime API**

Create `lib/runtime/index.ts`:

```ts
export { createAgentRuntime } from "./agent-runtime";
export type { AgentRuntime, RuntimeToolResult } from "./agent-runtime";
```

- [ ] **Step 5: Run type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: PASS.

---

### Task 3: BIAnalystAgent

**Files:**
- Create: `lib/agent/bi-analyst-agent.ts`
- Create: `lib/agent/index.ts`
- Modify: `types/domain-contracts.test-d.ts`

**Interfaces:**
- Consumes: `AgentRunRequest`, `AgentRunResult`, `SkillExecutionContext`, `schemaSkill`, `dashboardSkill`, `createAgentRuntime`.
- Produces: `runBIAnalystAgent`.

- [ ] **Step 1: Add failing agent contracts**

In `types/domain-contracts.test-d.ts`, add imports:

```ts
import { runBIAnalystAgent } from "../lib/agent";
```

Add this contract near the runtime contract:

```ts
const agentRun = runBIAnalystAgent(agentRunRequest);

agentRun.status satisfies "completed" | "failed";
agentRun.events[0] satisfies AgentEvent;
agentRun.blocks[0] satisfies A2UIBlock;
```

- [ ] **Step 2: Run the failing type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: FAIL because `../lib/agent` does not exist yet.

- [ ] **Step 3: Implement BIAnalystAgent**

Create `lib/agent/bi-analyst-agent.ts`:

```ts
import { ecommerceDataset, ecommerceOrders } from "@/lib/mock/ecommerce";
import { defaultUserProfile } from "@/lib/profile";
import { dashboardSkill, schemaSkill } from "@/lib/skills";
import type { SkillExecutionContext } from "@/lib/skills";
import { createAgentRuntime } from "@/lib/runtime";
import type { AgentRunRequest, AgentRunResult } from "@/types";

function normalizeQuestion(question: string) {
  return question.trim();
}

function createContext(question: string): SkillExecutionContext {
  return {
    question,
    profile: defaultUserProfile,
    dataset: ecommerceDataset,
    orders: ecommerceOrders,
  };
}

export function runBIAnalystAgent(request: AgentRunRequest): AgentRunResult {
  const runtime = createAgentRuntime();
  const question = normalizeQuestion(request.question);

  try {
    runtime.recordEvent({
      type: "agent_started",
      title: "agent_started",
      summary: "运行上下文已初始化。",
      label: "事件",
    });

    runtime.recordTrace({
      action: "初始化运行上下文",
      rationale: "使用默认用户画像和内置电商数据作为演示输入。",
      observation: "已加载 founder profile 和 ecommerce_orders schema。",
    });

    runtime.recordEvent({
      type: "thinking",
      title: "thinking",
      summary: "正在规划管理层仪表盘。",
      label: "计划",
    });

    const context = createContext(question);

    const schemaTool = runtime.runTool(
      "schemaSkill",
      "正在检查字段与语义类型。",
      () =>
        schemaSkill.run({
          dataset: context.dataset,
          requestedFields: [
            "order_date",
            "sales",
            "profit",
            "quantity",
            "category",
            "region",
          ],
        }),
    );

    runtime.recordTrace({
      action: "检查数据字段",
      rationale: "生成计划前先确认可用字段，避免引用不存在的列。",
      observation: schemaTool.output.summary,
      toolName: "schemaSkill",
    });

    const dashboardTool = runtime.runTool(
      "dashboardSkill",
      "正在构建结构化仪表盘区块。",
      () => dashboardSkill.run(context),
    );

    runtime.recordTrace({
      action: "组织仪表盘区块",
      rationale: "管理层视角优先展示销售、利润、订单量、趋势和经营洞察。",
      observation: dashboardTool.output.summary,
      toolName: "dashboardSkill",
    });

    runtime.recordEvent({
      type: "dashboard_ready",
      title: "dashboard_ready",
      summary: "已验证的 A2UI 区块已就绪。",
      label: "输出",
      metadata: {
        blockCount: dashboardTool.output.output.blocks.length,
      },
    });

    return {
      runId: runtime.runId,
      status: "completed",
      events: runtime.getEvents(),
      trace: runtime.getTrace(),
      blocks: dashboardTool.output.output.blocks,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Agent run failed.";

    runtime.recordEvent({
      type: "error",
      title: "error",
      summary: message,
      label: "错误",
    });

    return {
      runId: runtime.runId,
      status: "failed",
      events: runtime.getEvents(),
      trace: runtime.getTrace(),
      blocks: [],
    };
  }
}
```

- [ ] **Step 4: Export Agent API**

Create `lib/agent/index.ts`:

```ts
export { runBIAnalystAgent } from "./bi-analyst-agent";
```

- [ ] **Step 5: Run type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: PASS.

---

### Task 4: POST `/api/agent/run`

**Files:**
- Create: `app/api/agent/run/route.ts`

**Interfaces:**
- Consumes: `AgentRunRequest`, `AgentRunResponse`, `runBIAnalystAgent`.
- Produces: JSON API for frontend execution.

- [ ] **Step 1: Create Route Handler**

Create `app/api/agent/run/route.ts`:

```ts
import { NextResponse } from "next/server";

import { runBIAnalystAgent } from "@/lib/agent";
import type { AgentRunRequest, AgentRunResponse } from "@/types";

function isAgentRunRequest(value: unknown): value is AgentRunRequest {
  if (!value || typeof value !== "object") {
    return false;
  }

  const maybeRequest = value as Record<string, unknown>;
  return (
    typeof maybeRequest.question === "string" &&
    maybeRequest.question.trim().length > 0
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    const response: AgentRunResponse = {
      code: "invalid_request",
      message: "Request body must be valid JSON.",
    };

    return NextResponse.json(response, { status: 400 });
  }

  if (!isAgentRunRequest(body)) {
    const response: AgentRunResponse = {
      code: "invalid_request",
      message: "Question is required.",
    };

    return NextResponse.json(response, { status: 400 });
  }

  const result = runBIAnalystAgent({
    question: body.question,
  });

  if (result.status === "failed") {
    return NextResponse.json(result, { status: 500 });
  }

  return NextResponse.json(result);
}
```

- [ ] **Step 2: Run type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: PASS.

---

### Task 5: Workspace API Flow

**Files:**
- Modify: `components/workspace/workspace-view.tsx`

**Interfaces:**
- Consumes: `AgentRunResponse`, `AgentRunResult`, existing mock data for initial render fallback, `A2UIRenderer`.
- Produces: editable prompt, run button, loading/error UI, returned Timeline, returned A2UI blocks.

- [ ] **Step 1: Convert Workspace to a client component**

Add `"use client";` at the top of `components/workspace/workspace-view.tsx`.

Change imports to include React state and API types:

```ts
"use client";

import { useMemo, useState } from "react";

import { A2UIRenderer } from "@/components/a2ui";
import {
  mockAgentEvents,
  mockDashboardBlocks,
  mockSkillSummaries,
} from "@/lib/mock/agent-lab";
import { ecommerceDataset, ecommerceDatasetSchema } from "@/lib/mock/ecommerce";
import { defaultUserProfile } from "@/lib/profile";
import type {
  AgentEvent,
  AgentEventType,
  AgentRunResponse,
  AgentRunResult,
  DatasetFieldType,
} from "@/types";
import { BlockLabel } from "./block-label";
```

- [ ] **Step 2: Add response guard and default prompt**

Below the imports in `components/workspace/workspace-view.tsx`, add:

```ts
const defaultQuestion = "帮我分析这份电商销售数据，生成一个管理层仪表盘";

function isAgentRunResult(response: AgentRunResponse): response is AgentRunResult {
  return "status" in response && "events" in response && "blocks" in response;
}
```

- [ ] **Step 3: Add component state**

Inside `WorkspaceView`, before the `return`, add:

```ts
  const [question, setQuestion] = useState(defaultQuestion);
  const [runResult, setRunResult] = useState<AgentRunResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const events = runResult?.events ?? mockAgentEvents;
  const blocks = runResult?.blocks ?? mockDashboardBlocks;
  const runStatusLabel = runResult?.status === "completed" ? "已完成" : "演示数据";

  const outputSummary = useMemo(
    () => `输出 ${blocks.length} 个 A2UI 区块`,
    [blocks.length],
  );
```

- [ ] **Step 4: Add run handler**

Inside `WorkspaceView`, below the state block, add:

```ts
  async function handleRunAgent() {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) {
      setErrorMessage("请输入一个分析问题。");
      return;
    }

    setIsRunning(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/agent/run", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: trimmedQuestion,
        }),
      });

      const payload = (await response.json()) as AgentRunResponse;

      if (!response.ok || !isAgentRunResult(payload)) {
        setErrorMessage("code" in payload ? payload.message : "Agent 运行失败。");
        return;
      }

      setRunResult(payload);
    } catch {
      setErrorMessage("无法连接 Agent API，请稍后重试。");
    } finally {
      setIsRunning(false);
    }
  }
```

- [ ] **Step 5: Replace static prompt display**

Replace the existing prompt paragraph:

```tsx
<div className="mt-5 rounded-control border border-border bg-muted-surface p-4">
  <p className="min-h-20 text-sm leading-6 text-text-secondary">
    帮我分析这份电商销售数据，生成一个管理层仪表盘
  </p>
</div>
```

with:

```tsx
<textarea
  className="mt-5 min-h-24 w-full resize-none rounded-control border border-border bg-muted-surface p-4 text-sm leading-6 text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-indigo-300"
  value={question}
  onChange={(event) => setQuestion(event.target.value)}
/>
```

- [ ] **Step 6: Replace run button**

Replace the existing button:

```tsx
<button className="h-12 rounded-control bg-primary px-6 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(79,70,229,0.26)]">
  运行 Agent
</button>
```

with:

```tsx
<button
  className="h-12 rounded-control bg-primary px-6 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(79,70,229,0.26)] disabled:cursor-not-allowed disabled:opacity-60"
  disabled={isRunning}
  onClick={handleRunAgent}
  type="button"
>
  {isRunning ? "运行中..." : "运行 Agent"}
</button>
```

- [ ] **Step 7: Add error message**

Immediately below the button row, add:

```tsx
{errorMessage && (
  <p className="mt-4 rounded-control border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
    {errorMessage}
  </p>
)}
```

- [ ] **Step 8: Render returned events**

Replace both occurrences of `mockAgentEvents.map` with `events.map`.

Keep `eventDotClass(event.type)` unchanged.

- [ ] **Step 9: Render returned blocks and status**

Replace:

```tsx
<A2UIRenderer blocks={mockDashboardBlocks} />
```

with:

```tsx
<A2UIRenderer blocks={blocks} />
```

Replace the bottom status block:

```tsx
<span>运行 ID AIBI-0241</span>
<span className="text-success">运行状态 已完成</span>
<span className="text-accent">
  输出 {mockDashboardBlocks.length} 个 A2UI 区块
</span>
```

with:

```tsx
<span>运行 ID {runResult?.runId ?? "AIBI-0241"}</span>
<span className="text-success">运行状态 {runStatusLabel}</span>
<span className="text-accent">{outputSummary}</span>
```

- [ ] **Step 10: Run type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: PASS.

---

### Task 6: Stage 4 Documentation and Verification

**Files:**
- Modify: `docs/process/next-actions.md`

**Interfaces:**
- Consumes: Stage 4 implementation state.
- Produces: documentation that keeps the active milestone and next execution path clear.

- [ ] **Step 1: Update next actions**

In `docs/process/next-actions.md`, add this section after the completed Stage 3 section:

```md
## 8. 开始阶段 4：BIAnalystAgent、Runtime 与 Events

任务：

- [ ] 按 `docs/superpowers/plans/2026-07-10-bi-analyst-agent-runtime-events.md` 执行；
- [ ] 创建 `lib/runtime` 并实现 `createAgentRuntime`；
- [ ] 创建 `lib/agent` 并实现 `BIAnalystAgent`；
- [ ] 创建 `POST /api/agent/run`；
- [ ] 前端点击“运行 Agent”时调用 API；
- [ ] Timeline 展示真实运行事件；
- [ ] 保持 OpenAI、Action Trace 深化和部署在后续阶段。
```

- [ ] **Step 2: Run TypeScript verification**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: PASS.

- [ ] **Step 3: Run lint verification**

Run:

```bash
node node_modules\eslint\bin\eslint.js .
```

Expected: PASS.

- [ ] **Step 4: Review the diff**

Run:

```bash
git diff -- types/agent.ts lib/runtime lib/agent app/api/agent/run/route.ts components/workspace/workspace-view.tsx types/domain-contracts.test-d.ts docs/process/next-actions.md
```

Expected: diff includes only Stage 4 Runtime, Agent, API, frontend run flow, contracts, and documentation work.

- [ ] **Step 5: Commit the Stage 4 implementation**

Run:

```bash
git add types/agent.ts lib/runtime lib/agent app/api/agent/run/route.ts components/workspace/workspace-view.tsx types/domain-contracts.test-d.ts docs/process/next-actions.md
git commit -m "feat: add BI analyst agent runtime"
```

Expected: commit succeeds with Stage 4 implementation only.

## Self-Review

- This plan implements Stage 4 only: `BIAnalystAgent`, Runtime lifecycle, Events, API route, and frontend API execution.
- It does not add OpenAI, Structured Outputs, CSV upload, Supabase, auth, persistence, streaming, deployment, or multi-agent behavior.
- Runtime events are concise, public-safe action summaries and tool observations.
- The API returns validated `A2UIBlock[]` from typed Skills, not executable chart code.
- The frontend still renders through the existing `A2UIRenderer` and ECharts components.
- The deeper Action Trace, Tool Call Viewer, A2UI JSON Viewer, debug gating, and production filtering remain Stage 5 work.
