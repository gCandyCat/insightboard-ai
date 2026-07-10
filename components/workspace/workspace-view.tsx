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
  AgentEventType,
  AgentRunResponse,
  AgentRunResult,
  DatasetFieldType,
} from "@/types";
import { BlockLabel } from "./block-label";

const defaultQuestion = "帮我分析这份电商销售数据，生成一个管理层仪表盘";

function isAgentRunResult(
  response: AgentRunResponse,
): response is AgentRunResult {
  return "status" in response && "events" in response && "blocks" in response;
}

function fieldTypeClass(type: DatasetFieldType) {
  if (type === "number") {
    return "border-violet-200 bg-violet-50 text-violet-500";
  }

  if (type === "date") {
    return "border-blue-200 bg-blue-50 text-blue-500";
  }

  return "border-cyan-200 bg-cyan-50 text-cyan-600";
}

function skillDotClass(tone: (typeof mockSkillSummaries)[number]["tone"]) {
  const classes = {
    cyan: "bg-cyan-400",
    violet: "bg-violet-400",
    indigo: "bg-indigo-500",
    emerald: "bg-emerald-400",
  } satisfies Record<(typeof mockSkillSummaries)[number]["tone"], string>;

  return classes[tone];
}

function eventDotClass(type: AgentEventType) {
  const classes = {
    agent_started: "bg-slate-400",
    thinking: "bg-violet-400",
    tool_call: "bg-cyan-400",
    tool_result: "bg-slate-400",
    dashboard_ready: "bg-emerald-400",
    error: "bg-rose-400",
  } satisfies Record<AgentEventType, string>;

  return classes[type];
}

export function WorkspaceView() {
  const [question, setQuestion] = useState(defaultQuestion);
  const [runResult, setRunResult] = useState<AgentRunResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const events = runResult?.events ?? mockAgentEvents;
  const blocks = runResult?.blocks ?? mockDashboardBlocks;
  const runStatusLabel =
    runResult?.status === "completed" ? "已完成" : "演示数据";

  const outputSummary = useMemo(
    () => `输出 ${blocks.length} 个 A2UI 区块`,
    [blocks.length],
  );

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

  return (
    <section className="grid min-h-[calc(100vh-190px)] grid-cols-1 gap-6 xl:grid-cols-[380px_minmax(460px,0.9fr)_minmax(620px,1.35fr)]">
      <div className="space-y-6">
        <div className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
          <BlockLabel>ProfilePanel</BlockLabel>
          <h2 className="mt-5 text-xl font-semibold text-text-primary">
            用户画像
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {defaultUserProfile.tags.map((tag, index) => (
              <span
                key={tag}
                className={`rounded-control border px-3 py-2 text-sm font-semibold ${
                  index % 2 === 0
                    ? "border-violet-200 bg-violet-50 text-violet-600"
                    : "border-cyan-200 bg-cyan-50 text-cyan-700"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-5 rounded-control bg-muted-surface px-4 py-3 text-sm leading-6 text-text-secondary">
            {defaultUserProfile.summary}
          </p>
        </div>

        <div className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
          <BlockLabel>DatasetSchemaPanel</BlockLabel>
          <h2 className="mt-5 text-xl font-semibold text-text-primary">
            数据集结构
          </h2>
          <p className="mt-3 text-sm font-medium text-text-secondary">
            {ecommerceDataset.name} · {ecommerceDataset.fields.length} 个字段
          </p>
          <div className="mt-4 space-y-2">
            {ecommerceDatasetSchema.map((field) => (
              <div
                key={field.name}
                className="flex min-h-12 items-center justify-between gap-3 rounded-control bg-muted-surface px-4"
              >
                <span className="font-mono text-sm font-semibold text-text-primary">
                  {field.name}
                </span>
                <span
                  className={`rounded-lg border px-3 py-1 text-xs font-semibold ${fieldTypeClass(field.type)}`}
                >
                  {field.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
          <BlockLabel>SkillList</BlockLabel>
          <h2 className="mt-5 text-xl font-semibold text-text-primary">
            可用技能
          </h2>
          <div className="mt-5 space-y-3">
            {mockSkillSummaries.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center justify-between gap-4 rounded-control bg-muted-surface px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${skillDotClass(skill.tone)}`}
                  />
                  <div>
                    <p className="font-mono text-sm font-semibold text-text-primary">
                      {skill.name}
                    </p>
                    <p className="mt-1 text-xs text-text-muted">
                      {skill.description}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-text-muted">
                  {skill.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
          <BlockLabel>PromptInput</BlockLabel>
          <h2 className="mt-5 text-xl font-semibold text-text-primary">
            向 BI 分析 Agent 提问
          </h2>
          <textarea
            className="mt-5 min-h-24 w-full resize-none rounded-control border border-border bg-muted-surface p-4 text-sm leading-6 text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-indigo-300"
            onChange={(event) => setQuestion(event.target.value)}
            value={question}
          />
          <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-text-muted">
              使用用户画像 + 数据集结构 + Skills
            </p>
            <button
              className="h-12 rounded-control bg-primary px-6 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(79,70,229,0.26)] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isRunning}
              onClick={handleRunAgent}
              type="button"
            >
              {isRunning ? "运行中..." : "运行 Agent"}
            </button>
          </div>
          {errorMessage && (
            <p className="mt-4 rounded-control border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
              {errorMessage}
            </p>
          )}
        </div>

        <div className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <BlockLabel>AgentTimeline</BlockLabel>
              <h2 className="mt-5 text-xl font-semibold text-text-primary">
                Agent 运行时间线
              </h2>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-success">
              实时
            </span>
          </div>
          <div className="mt-5 space-y-3">
            {events.map((event) => (
              <div
                key={event.id}
                className="grid grid-cols-[20px_1fr_auto] gap-4 rounded-control bg-muted-surface px-4 py-3"
              >
                <span
                  className={`mt-1 h-3 w-3 rounded-full ring-4 ring-white ${eventDotClass(event.type)}`}
                />
                <div>
                  <p className="font-mono text-sm font-semibold text-text-primary">
                    {event.title}
                  </p>
                  <p className="mt-1 text-sm text-text-secondary">
                    {event.summary}
                  </p>
                </div>
                <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-primary">
                  {event.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <BlockLabel>A2UIRenderer</BlockLabel>
            <h2 className="mt-5 text-xl font-semibold text-text-primary">
              生成的仪表盘
            </h2>
            <p className="mt-2 text-sm font-medium text-text-secondary">
              由 Agent 输出渲染的 A2UI 区块
            </p>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-success">
            已验证
          </span>
        </div>

        <A2UIRenderer blocks={blocks} />

        <div className="mt-4 grid gap-3 rounded-control border border-border bg-muted-surface px-4 py-3 text-sm font-semibold text-text-secondary sm:grid-cols-3">
          <span>运行 ID {runResult?.runId ?? "AIBI-0241"}</span>
          <span className="text-success">运行状态 {runStatusLabel}</span>
          <span className="text-accent">{outputSummary}</span>
        </div>
      </div>
    </section>
  );
}
