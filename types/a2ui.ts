import type { ChartPlan } from "./chart";

export type BlockTrend = {
  direction: "up" | "down" | "flat";
  label: string;
};

export type KpiBlock = {
  id: string;
  type: "kpi";
  title: string;
  value: number;
  formattedValue: string;
  trend?: BlockTrend;
};

export type ChartBlock = {
  id: string;
  type: "chart";
  title: string;
  chartType: "line" | "bar" | "pie";
  plan: ChartPlan;
  summary?: string;
};

export type InsightBlock = {
  id: string;
  type: "insight";
  title: string;
  items: readonly {
    id: string;
    tone: "positive" | "neutral" | "warning";
    text: string;
  }[];
};

export type TableBlock = {
  id: string;
  type: "table";
  title: string;
  columns: readonly string[];
  rows: readonly Record<string, string | number>[];
};

export type A2UIBlock = KpiBlock | ChartBlock | InsightBlock | TableBlock;
