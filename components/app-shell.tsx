"use client";

import { useState } from "react";

import { AgentLabView } from "@/components/agent-lab/agent-lab-view";
import { DocsNotesView } from "@/components/docs-notes/docs-notes-view";
import { WorkspaceView } from "@/components/workspace/workspace-view";

const navItems = [
  { id: "workspace", label: "工作台" },
  { id: "agent-lab", label: "Agent 实验室" },
  { id: "docs-notes", label: "文档笔记" },
] as const;

type ViewId = (typeof navItems)[number]["id"];

export function AppShell() {
  const [activeView, setActiveView] = useState<ViewId>("workspace");

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex min-h-22 w-full max-w-[1920px] flex-col justify-between gap-5 px-6 py-5 lg:flex-row lg:items-center lg:px-10">
          <div>
            <h1 className="text-2xl font-semibold tracking-normal text-text-primary">
              InsightBoard AI Agent Lab
            </h1>
            <p className="mt-2 text-sm font-medium text-text-muted">
              Agentic BI 学习工作台
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-3 lg:w-auto">
            <button className="h-11 rounded-control bg-primary px-5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(79,70,229,0.26)]">
              运行演示
            </button>
            <button className="h-11 rounded-control border border-border bg-card px-5 text-sm font-semibold text-text-primary shadow-sm">
              查看文档
            </button>
            <button className="h-11 rounded-control border border-border bg-card px-5 text-sm font-semibold text-text-primary shadow-sm">
              GitHub
            </button>
          </div>
        </div>

        <nav className="border-t border-border bg-muted-surface">
          <div className="mx-auto flex h-18 w-full max-w-[1920px] items-center gap-3 overflow-x-auto px-6 lg:px-10">
            {navItems.map((item) => {
              const isActive = item.id === activeView;

              return (
                <button
                  key={item.id}
                  className={`h-12 shrink-0 rounded-control border px-6 text-sm font-semibold transition-colors ${
                    isActive
                      ? "border-indigo-200 bg-indigo-50 text-primary"
                      : "border-transparent bg-transparent text-text-secondary hover:border-border hover:bg-card"
                  }`}
                  onClick={() => setActiveView(item.id)}
                  type="button"
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-[1920px] px-6 py-8 lg:px-10">
        {activeView === "workspace" && <WorkspaceView />}
        {activeView === "agent-lab" && <AgentLabView />}
        {activeView === "docs-notes" && <DocsNotesView />}
      </main>
    </div>
  );
}
