import { BlockLabel } from "@/components/workspace/block-label";

const sidebarItems = [
  "概览",
  "架构",
  "Agent 流程",
  "技能",
  "运行事件",
  "A2UI 区块",
  "设计笔记",
];

const decisions = [
  ["结构化输出", "AI 返回 dashboardPlan，而不是可执行的图表代码。"],
  ["后端校验", "字段、Schema 与聚合逻辑均在服务端验证。"],
  ["可观察运行时", "展示事件与工具摘要，不暴露私有推理过程。"],
];

const tocItems = ["概览", "Agent 流程", "关键决策", "架构规则"];

export function DocsNotesView() {
  return (
    <section className="grid min-h-[calc(100vh-190px)] grid-cols-1 gap-6 xl:grid-cols-[320px_minmax(640px,1fr)_280px]">
      <aside className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
        <BlockLabel>DocsSidebar</BlockLabel>
        <h2 className="mt-6 text-xl font-semibold text-text-primary">文档</h2>
        <p className="mt-5 text-sm font-semibold text-text-secondary">
          Agent 工程笔记
        </p>

        <nav className="mt-5 space-y-3">
          {sidebarItems.map((item, index) => (
            <button
              key={item}
              className={`flex min-h-12 w-full items-center rounded-control border px-4 text-left text-sm font-semibold transition-colors ${
                index === 2
                  ? "border-indigo-100 bg-indigo-50 text-text-primary"
                  : "border-border bg-muted-surface text-text-secondary"
              }`}
              type="button"
            >
              <span className="mr-3 h-2.5 w-2.5 rounded-full bg-accent" />
              {item}
            </button>
          ))}
        </nav>

        <div className="mt-6 rounded-control border border-border bg-muted-surface p-4">
          <p className="text-xs font-semibold text-accent">当前里程碑</p>
          <p className="mt-3 text-sm leading-6 text-text-secondary">
            使用内置电商模拟数据的 Agent Lab 原型。
          </p>
        </div>
      </aside>

      <article className="rounded-panel border border-border bg-card p-8 shadow-[var(--shadow-soft)]">
        <BlockLabel>DocsArticle</BlockLabel>

        <div className="mt-8 text-sm font-semibold uppercase tracking-normal text-text-secondary">
          概览 / Agent Lab
        </div>

        <h1 className="mt-7 text-4xl font-bold tracking-normal text-text-primary">
          Agent Lab 架构
        </h1>
        <p className="mt-7 max-w-4xl text-lg leading-8 text-text-secondary">
          InsightBoard 展示如何通过可观察、类型化的 Agent 能力，将自然语言问题转换为经过验证的 BI 仪表盘。
        </p>

        <section className="mt-8 rounded-panel border border-border bg-muted-surface p-6">
          <h2 className="text-xl font-semibold text-text-primary">
            Agent 流程
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
            <FlowStep label="Prompt" />
            <FlowArrow />
            <FlowStep label="Agent" />
            <FlowArrow />
            <FlowStep label="类型化 Skills" />
            <FlowArrow />
            <FlowStep label="A2UI 区块" />
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-text-primary">
            关键决策
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {decisions.map(([title, description]) => (
              <div
                key={title}
                className="rounded-control border border-border bg-muted-surface p-5"
              >
                <span className="block h-2.5 w-2.5 rounded-full bg-accent" />
                <h3 className="mt-5 text-base font-semibold text-text-primary">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-text-secondary">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-panel border border-border bg-muted-surface p-6">
          <p className="text-sm font-semibold text-accent">架构规则</p>
          <p className="mt-4 font-mono text-sm leading-7 text-text-secondary">
            Prompt → Agent 编排器 → 类型化 Skills
            <br />
            → 已验证 Dashboard Plan → A2UI Renderer
          </p>
        </section>
      </article>

      <aside className="rounded-panel border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
        <BlockLabel>DocsToc</BlockLabel>
        <h2 className="mt-6 text-xl font-semibold text-text-primary">
          本页内容
        </h2>

        <div className="mt-6 space-y-4 border-l border-border pl-4">
          {tocItems.map((item, index) => (
            <p
              key={item}
              className={`text-sm font-semibold ${
                index === 0 ? "text-primary" : "text-text-secondary"
              }`}
            >
              {item}
            </p>
          ))}
        </div>

        <div className="mt-6 rounded-control border border-border bg-muted-surface p-4">
          <p className="text-xs font-semibold text-accent">文档状态</p>
          <p className="mt-3 text-sm font-semibold text-text-secondary">
            6 个章节 · 已更新
          </p>
        </div>
      </aside>
    </section>
  );
}

function FlowStep({ label }: { label: string }) {
  return (
    <div className="flex min-h-18 items-center justify-center rounded-control border border-border bg-card px-4 text-center font-mono text-sm font-semibold text-text-primary">
      {label}
    </div>
  );
}

function FlowArrow() {
  return (
    <div className="hidden items-center justify-center text-2xl font-semibold text-text-muted md:flex">
      →
    </div>
  );
}
