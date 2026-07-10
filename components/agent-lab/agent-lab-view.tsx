import { BlockLabel } from "@/components/workspace/block-label";

const traceSteps = [
  ["01", "agent_started", "初始化用户画像、数据集结构与 Skill 注册表。", "事件"],
  ["02", "thinking", "选择聚焦销售额、利润和订单的管理层概览。", "计划"],
  ["03", "schemaSkill", "在规划聚合前检查可用字段。", "工具调用"],
  ["04", "tool_result", "Schema 有效：共 7 个字段；sales、profit、quantity 为数值类型。", "观察"],
  ["05", "dashboardSkill", "创建类型化 KPI、图表和洞察区块。", "工具调用"],
  ["06", "dashboard_ready", "验证通过，已输出 7 个受控 A2UI 区块。", "输出"],
];

const toolCalls = [
  ["schemaSkill", "7 个字段 · 有效", "278ms"],
  ["dashboardSkill", "7 个区块 · 有效", "1.8s"],
  ["insightSkill", "3 条洞察 · 有效", "642ms"],
];

const aguiEvents = [
  ["00:00.000", "RUN_STARTED"],
  ["00:00.412", "TOOL_CALL_STARTED"],
  ["00:00.690", "TOOL_CALL_FINISHED"],
  ["00:01.440", "TOOL_CALL_STARTED"],
  ["00:03.204", "STATE_SNAPSHOT"],
  ["00:03.812", "RUN_FINISHED"],
];

const injectedContext = [
  ["用户画像", "创始人 · 简洁"],
  ["数据集结构", "7 个字段"],
  ["可用技能", "4 项就绪"],
];

const a2uiJson = `{
  "type": "dashboard",
  "blocks": [
    { "type": "kpi", "metric": "sales" },
    { "type": "lineChart", "x": "order_date", "y": "sales" },
    { "type": "barChart", "groupBy": "category", "metric": "sales" },
    { "type": "insights", "items": 3 }
  ]
}`;

export function AgentLabView() {
  return (
    <section className="space-y-6">
      <div className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-control bg-indigo-50 font-mono text-lg font-bold text-primary">
              ∿
            </div>
            <div>
              <p className="text-sm font-semibold text-text-muted">
                运行 #AIBI-0241
              </p>
              <h2 className="mt-1 text-xl font-semibold text-text-primary">
                管理层电商仪表盘生成
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
            <RunStat label="状态" value="已完成" tone="success" />
            <RunStat label="耗时" value="3.8 秒" />
            <RunStat label="技能" value="调用 4 项" tone="accent" />
            <RunStat label="输出" value="7 个区块" tone="primary" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[420px_minmax(520px,1fr)_minmax(420px,0.95fr)]">
        <aside className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
          <BlockLabel>PromptViewer</BlockLabel>
          <h2 className="mt-5 text-xl font-semibold text-text-primary">
            Prompt 查看器
          </h2>
          <p className="mt-4 text-sm leading-6 text-text-secondary">
            本次运行发送给 BI Agent 的编排输入。
          </p>

          <div className="mt-5 space-y-4">
            <PromptCard title="系统 Prompt" badge="系统">
              你是 BI 分析 Agent。返回结构化 dashboardPlan。不得生成可执行的图表代码。
            </PromptCard>
            <PromptCard title="用户 Prompt" badge="用户">
              帮我分析这份电商销售数据，生成一个管理层仪表盘
            </PromptCard>
          </div>

          <div className="mt-5 rounded-control border border-border bg-muted-surface p-4">
            <h3 className="text-sm font-semibold text-text-primary">
              注入上下文
            </h3>
            <div className="mt-4 space-y-3">
              {injectedContext.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-lg bg-card px-3 py-2 text-sm"
                >
                  <span className="font-medium text-text-secondary">
                    {label}
                  </span>
                  <span className="font-semibold text-text-primary">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-control border border-orange-100 bg-orange-50 px-4 py-3 text-sm leading-6 text-text-secondary">
            完整 Prompt 仅用于开发环境，生产响应不会包含原始调试输入。
          </div>
        </aside>

        <section className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <BlockLabel>TraceViewer</BlockLabel>
              <h2 className="mt-5 text-xl font-semibold text-text-primary">
                ReAct 轨迹
              </h2>
              <p className="mt-2 text-sm font-medium text-text-secondary">
                可观察动作与简明理由
              </p>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-success">
              已完成
            </span>
          </div>

          <div className="mt-6 space-y-5">
            {traceSteps.map(([step, title, description, type]) => (
              <div key={step} className="grid grid-cols-[40px_1fr_auto] gap-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-indigo-100 bg-indigo-50 font-mono text-xs font-bold text-primary">
                  {step}
                </span>
                <div className="border-l border-border pb-2 pl-5">
                  <p className="font-mono text-sm font-semibold text-text-primary">
                    {title}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-text-secondary">
                    {description}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-text-muted">
                    +{Number(step) * 126}ms · {type}
                  </p>
                </div>
                <span className="h-fit rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-primary">
                  {type}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-control border border-border bg-muted-surface px-4 py-3 text-sm font-medium text-text-secondary">
            仅显示动作摘要，不展示私有思维链。
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <BlockLabel>ToolCallViewer</BlockLabel>
                <h2 className="mt-5 text-xl font-semibold text-text-primary">
                  工具调用
                </h2>
              </div>
              <span className="text-sm font-semibold text-accent">
                3 次调用
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {toolCalls.map(([name, result, duration], index) => (
                <div
                  key={name}
                  className="flex items-center justify-between rounded-control border border-border bg-muted-surface px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        index === 0
                          ? "bg-cyan-500"
                          : index === 1
                            ? "bg-indigo-500"
                            : "bg-emerald-500"
                      }`}
                    />
                    <div>
                      <p className="font-mono text-sm font-semibold text-text-primary">
                        {name}
                      </p>
                      <p className="mt-1 text-xs text-text-muted">{result}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-text-muted">
                    {duration}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <BlockLabel>AGUIEventViewer</BlockLabel>
                <h2 className="mt-5 text-xl font-semibold text-text-primary">
                  AG-UI 事件
                </h2>
              </div>
              <span className="text-sm font-semibold text-text-muted">
                6 个事件
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {aguiEvents.map(([time, event]) => (
                <div
                  key={event + time}
                  className="grid grid-cols-[82px_1fr] gap-3 font-mono text-xs font-semibold"
                >
                  <span className="text-accent">{time}</span>
                  <span className="border-l border-border pl-4 text-text-secondary">
                    {event}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <BlockLabel>A2UIJsonViewer</BlockLabel>
                <h2 className="mt-5 text-xl font-semibold text-text-primary">
                  A2UI JSON
                </h2>
              </div>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-success">
                结构有效
              </span>
            </div>
            <pre className="mt-5 overflow-auto rounded-control border border-border bg-muted-surface p-4 font-mono text-xs leading-6 text-text-secondary">
              {a2uiJson}
            </pre>
          </div>
        </aside>
      </div>
    </section>
  );
}

function RunStat({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "success" | "accent" | "primary";
}) {
  const toneClass =
    tone === "success"
      ? "text-success"
      : tone === "accent"
        ? "text-accent"
        : tone === "primary"
          ? "text-primary"
          : "text-text-primary";

  return (
    <div>
      <p className="text-xs font-semibold text-text-muted">{label}</p>
      <p className={`mt-1 font-semibold ${toneClass}`}>{value}</p>
    </div>
  );
}

function PromptCard({
  title,
  badge,
  children,
}: {
  title: string;
  badge: string;
  children: string;
}) {
  return (
    <div className="rounded-control border border-border bg-muted-surface p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
        <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-primary">
          {badge}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-text-secondary">{children}</p>
    </div>
  );
}
