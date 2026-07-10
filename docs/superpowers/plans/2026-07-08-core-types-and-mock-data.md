# Core Types And Mock Data Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the first typed domain layer for InsightBoard AI Agent Lab and make the static Workspace consume typed mock data instead of component-local arrays.

**Architecture:** Keep this slice deterministic and local: TypeScript domain types live under `types/`, built-in ecommerce data under `lib/mock/`, default profile under `lib/profile/`, and temporary UI-facing mock blocks under `lib/mock/agent-lab.ts`. The page remains visually static, but its content now flows through reusable contracts that later skills, runtime events, and A2UI rendering can share.

**Tech Stack:** Next.js App Router, TypeScript, Tailwind CSS.

## Global Constraints

- Do not implement CSV upload, Supabase persistence, login, multi-data-source analysis, drag-and-drop dashboard editing, full AG-UI, full A2UI SDK, or production-grade LangGraph in this milestone.
- AI must not directly generate executable chart code.
- Frontend should only render controlled application data.
- Keep implementation simple and readable.
- For small UI, style, copy, or layout changes, do not run `pnpm build` every time.

---

### Task 1: Core Domain Types

**Files:**
- Create: `types/dataset.ts`
- Create: `types/profile.ts`
- Create: `types/chart.ts`
- Create: `types/a2ui.ts`
- Create: `types/agent.ts`
- Create: `types/index.ts`

**Interfaces:**
- Produces: `DatasetField`, `EcommerceOrder`, `UserProfile`, `ChartPlan`, `DashboardPlan`, `A2UIBlock`, `AgentEvent`, and `ActionTraceStep`.

- [ ] Define small discriminated unions and string literal types that match the Agent Lab scope.
- [ ] Export all public types from `types/index.ts`.
- [ ] Verify with `tsc --noEmit` once implementation exists.

### Task 2: Built-In Dataset And Profile

**Files:**
- Create: `lib/mock/ecommerce.ts`
- Create: `lib/profile/default-profile.ts`
- Create: `lib/profile/index.ts`
- Modify: `types/dataset.ts`
- Modify: `types/profile.ts`

**Interfaces:**
- Consumes: `DatasetField`, `EcommerceOrder`, `UserProfile`.
- Produces: `ecommerceDatasetSchema`, `ecommerceOrders`, `defaultUserProfile`.

- [ ] Add at least 30 typed ecommerce order records.
- [ ] Add a typed default founder/management profile.
- [ ] Ensure dataset fields match the visible seven-field schema from the current page.

### Task 3: UI-Facing Mock Agent Lab Data

**Files:**
- Create: `lib/mock/agent-lab.ts`

**Interfaces:**
- Consumes: `A2UIBlock`, `AgentEvent`, `ActionTraceStep`, `defaultUserProfile`, `ecommerceDatasetSchema`.
- Produces: `mockAgentEvents`, `mockActionTrace`, `mockDashboardBlocks`, and `mockSkillSummaries`.

- [ ] Move current hard-coded timeline, skill, KPI, insight, and dashboard block data behind typed exports.
- [ ] Keep content visually equivalent to the current static page.

### Task 4: Workspace Reads Typed Data

**Files:**
- Modify: `components/workspace/workspace-view.tsx`

**Interfaces:**
- Consumes: `defaultUserProfile`, `ecommerceDatasetSchema`, `mockAgentEvents`, `mockDashboardBlocks`, `mockSkillSummaries`.

- [ ] Replace component-local arrays with imports from the typed mock/profile modules.
- [ ] Keep layout and visual styling unchanged except for minor mapping changes needed by the new data shape.
- [ ] Run lightweight verification with TypeScript and lint if the local pnpm environment allows it.

## Self-Review

- Scope is limited to foundational types and mock data.
- No production AI, API route, ECharts, persistence, or upload work is included.
- Later phases can reuse these contracts for A2UI Renderer, skills, runtime events, and OpenAI fallback.
