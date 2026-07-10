# InsightBoard AI Agent Instructions

将以下内容合并到项目根目录的 `AGENTS.md` 中，用于指导 Codex / Cursor / ChatGPT 等 coding agent。

---

## Project Context

Project name: InsightBoard AI

InsightBoard AI is an AI-powered BI dashboard project with two delivery layers:

1. The current milestone is **InsightBoard AI Agent Lab**, a small single-page learning prototype that demonstrates how a BI Agent uses prompts, profiles, skills, runtime events, observable action traces, and structured UI blocks to generate a dashboard from built-in ecommerce mock data.
2. The long-term product vision is a practical BI dashboard builder where users upload CSV data, ask questions in natural language, generate validated charts and dashboards, and save their work.

Do not pull long-term product features into the current Agent Lab milestone unless explicitly requested.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- ECharts
- Next.js Route Handlers
- OpenAI Structured Outputs
- Zod
- Vercel

Planned for the later productization milestone:

- Supabase Postgres
- Supabase Storage

## Current Milestone Scope: Agent Lab

Prioritize a small, explainable, portfolio-ready Agent engineering demo that can be completed quickly.

Must support:

- One main page with Workspace, Agent Lab, and Docs Notes views
- Built-in ecommerce mock data and a visible dataset schema
- A default user profile that influences analysis priorities
- Natural language dashboard requests
- Structured dashboard plans validated on the backend
- BI Agent orchestration through small, typed skills
- Observable runtime events and tool-call summaries
- A2UI-style controlled UI blocks for KPI, chart, insight, and table content
- ECharts dashboard rendering
- Rule-based fallback when `OPENAI_API_KEY` is unavailable
- Deploy on Vercel

Do not implement in the current milestone unless explicitly requested:

- CSV upload
- Supabase persistence
- Login or registration
- Dataset and dashboard management pages
- Multi-data-source analysis
- Multi-agent collaboration
- Multi-table joins
- Real-time streams
- Drag-and-drop dashboard editor
- Custom SQL editor
- Complex multi-user permission system
- Full AG-UI protocol implementation
- Full A2UI SDK integration
- Production-grade LangGraph runtime

## Long-Term Product Vision

After the Agent Lab milestone is complete, productization may add:

- CSV upload and field type inference
- Dataset preview and management
- Supabase Storage and Postgres persistence
- Saved charts and dashboards
- Multi-page dataset and dashboard flows
- Authentication and data isolation

## Architecture Rules

- AI must not directly generate executable chart code.
- AI should return structured `chartPlan` or `dashboardPlan`.
- Backend validates all AI output.
- Backend verifies fields exist in dataset schema.
- Backend aggregates data.
- Backend generates ECharts option.
- Frontend only renders validated chart options.
- API keys must never be exposed to the browser.
- A2UI-style blocks are controlled application data, not AI-generated React code.
- Runtime traces must expose concise action rationales, tool calls, and observations—not private chain-of-thought.
- Full prompts, debug payloads, and raw tool inputs must be development-only and excluded from production responses.

## Coding Style

- Use TypeScript types for core domain models.
- Prefer simple, readable implementation over clever abstractions.
- Keep components small and focused.
- Separate domain logic into `lib/`.
- Put chart rendering components under `components/chart/`.
- Put dataset-related components under `components/dataset/`.
- Put AI prompt/schema logic under `lib/ai/`.
- Put Agent orchestration under `lib/agent/`.
- Put runtime lifecycle and events under `lib/runtime/`.
- Put typed business capabilities under `lib/skills/`.
- Put aggregation and chart option generation under `lib/chart/`.
- Keep docs updated when decisions change.

## Local Workflow Preferences

- For small UI, style, copy, or layout changes, do not run `pnpm build` every time.
- Run `pnpm build` only after larger changes, such as completing a full page, major module, dependency/config update, or before final delivery.
- Prefer lightweight checks such as linting or reviewing diffs for small changes.
- Do not start the local dev server unless explicitly requested. The project is normally already running locally with hot reload.

## Current Phase

The project has been created, pushed to Git, and runs locally. Planning documents have been reorganized around the Agent Lab milestone and the longer-term BI product vision.

Current focus:

1. Replace the default homepage with the single-page Agent Lab workspace.
2. Add typed mock ecommerce data, dataset schema, and a default user profile.
3. Render controlled A2UI-style mock blocks with ECharts.
4. Add typed skills, Agent orchestration, runtime events, and observable action traces.
5. Connect OpenAI Structured Outputs with a rule-based fallback.
