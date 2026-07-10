import type { DatasetField } from "./dataset";

export type ChartType = "line" | "bar" | "pie" | "kpi" | "table";
export type Aggregation = "sum" | "avg" | "count" | "min" | "max";
export type SortDirection = "asc" | "desc";
export type TimeGroup = "day" | "week" | "month" | "quarter" | "year";

export type ChartDimension = {
  field: DatasetField["name"];
  label?: string;
  timeGroup?: TimeGroup;
};

export type ChartMetric = {
  field: DatasetField["name"];
  aggregation: Aggregation;
  label?: string;
};

export type ChartPlan = {
  title: string;
  chartType: ChartType;
  dimension?: ChartDimension;
  metrics: readonly ChartMetric[];
  reason: string;
  sort?: {
    field: DatasetField["name"];
    direction: SortDirection;
  };
};

export type DashboardPlan = {
  intent: "generate_dashboard";
  dashboardTitle: string;
  charts: readonly ChartPlan[];
  summaryGoal: string;
};
