# A2UI Renderer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move the static dashboard block rendering out of `WorkspaceView` into a reusable controlled `A2UIRenderer`.

**Architecture:** `components/a2ui/` owns all block rendering for the current Agent Lab. `A2UIRenderer` consumes `readonly A2UIBlock[]`, groups known block types, and delegates to focused block components. `WorkspaceView` keeps the dashboard shell, verified badge, and run summary, but no longer knows how to render KPI, chart, insight, or table block internals.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS.

## Global Constraints

- Do not implement ECharts in this slice; chart blocks keep placeholders.
- Do not implement API calls, OpenAI, Agent Runtime, CSV upload, Supabase, auth, or persistence.
- AI output remains controlled data; the frontend must render only known `A2UIBlock` union variants.
- Preserve the current visual layout as closely as possible.
- Do not start the local dev server unless explicitly requested.
- For this UI-only slice, use `tsc --noEmit` and ESLint as lightweight verification.

---

### Task 1: Renderer Contract

**Files:**
- Modify: `types/domain-contracts.test-d.ts`

**Interfaces:**
- Consumes: `A2UIBlock`
- Produces: compile-time contract requiring `A2UIRenderer`, `KpiBlockView`, `ChartBlockView`, `InsightBlockView`, and `TableBlockView` exports.

- [ ] Add type-level imports from `components/a2ui`.
- [ ] Assert renderer props accept `readonly A2UIBlock[]`.
- [ ] Run `node node_modules\typescript\bin\tsc --noEmit` and confirm it fails because the components do not exist yet.

### Task 2: A2UI Components

**Files:**
- Create: `components/a2ui/a2ui-renderer.tsx`
- Create: `components/a2ui/kpi-block.tsx`
- Create: `components/a2ui/chart-block.tsx`
- Create: `components/a2ui/insight-block.tsx`
- Create: `components/a2ui/table-block.tsx`
- Create: `components/a2ui/index.ts`

**Interfaces:**
- Consumes: `A2UIBlock` and its discriminated union variants.
- Produces: `A2UIRenderer`, `KpiBlockView`, `ChartBlockView`, `InsightBlockView`, and `TableBlockView`.

- [ ] Implement each block component with existing Tailwind classes.
- [ ] Implement renderer grouping for KPI, chart, insight, and table blocks.
- [ ] Run `node node_modules\typescript\bin\tsc --noEmit` and confirm it passes.

### Task 3: Workspace Integration

**Files:**
- Modify: `components/workspace/workspace-view.tsx`

**Interfaces:**
- Consumes: `A2UIRenderer` and `mockDashboardBlocks`.

- [ ] Remove local block filtering and insight/chart helper logic from Workspace.
- [ ] Replace the dashboard block markup with `<A2UIRenderer blocks={mockDashboardBlocks} />`.
- [ ] Keep the dashboard shell and footer in Workspace.
- [ ] Run `node node_modules\typescript\bin\tsc --noEmit`.
- [ ] Run `node node_modules\eslint\bin\eslint.js .`.

## Self-Review

- This plan implements only the controlled renderer layer.
- It does not add ECharts, aggregation, API routes, or runtime orchestration.
- The renderer remains a whitelist over the existing `A2UIBlock` discriminated union.
