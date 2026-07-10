import type { ChartPlan, DashboardPlan, DatasetField } from "@/types";
import type {
  ChartSkillInput,
  ChartSkillOutput,
  SkillDefinition,
} from "./types";

function hasField(
  fields: readonly DatasetField["name"][],
  fieldName: DatasetField["name"],
) {
  return fields.includes(fieldName);
}

function requireField(
  fields: readonly DatasetField["name"][],
  fieldName: DatasetField["name"],
) {
  if (!hasField(fields, fieldName)) {
    throw new Error(`Dataset field is unavailable: ${fieldName}`);
  }
}

function buildManagementCharts(
  validFieldNames: readonly DatasetField["name"][],
): readonly ChartPlan[] {
  requireField(validFieldNames, "order_date");
  requireField(validFieldNames, "sales");
  requireField(validFieldNames, "profit");
  requireField(validFieldNames, "category");
  requireField(validFieldNames, "region");

  return [
    {
      title: "月度销售趋势",
      chartType: "line",
      dimension: {
        field: "order_date",
        label: "订单月份",
        timeGroup: "month",
      },
      metrics: [
        {
          field: "sales",
          aggregation: "sum",
          label: "销售额",
        },
      ],
      reason: "管理层仪表盘需要优先展示销售增长趋势。",
    },
    {
      title: "品类销售额",
      chartType: "bar",
      dimension: {
        field: "category",
        label: "品类",
      },
      metrics: [
        {
          field: "sales",
          aggregation: "sum",
          label: "销售额",
        },
      ],
      reason: "品类对比可以帮助识别主要收入来源。",
      sort: {
        field: "sales",
        direction: "desc",
      },
    },
    {
      title: "区域销售额",
      chartType: "pie",
      dimension: {
        field: "region",
        label: "区域",
      },
      metrics: [
        {
          field: "sales",
          aggregation: "sum",
          label: "销售额",
        },
      ],
      reason: "区域占比可以解释收入来源分布。",
    },
    {
      title: "品类利润表现",
      chartType: "bar",
      dimension: {
        field: "category",
        label: "品类",
      },
      metrics: [
        {
          field: "profit",
          aggregation: "sum",
          label: "利润",
        },
      ],
      reason: "利润视角可以补充销售额表现，避免只看收入。",
      sort: {
        field: "profit",
        direction: "desc",
      },
    },
  ];
}

export const chartSkill = {
  name: "chartSkill",
  description:
    "Create deterministic chart plans from the request, profile, and schema.",
  run(input: ChartSkillInput) {
    const charts = buildManagementCharts(input.schema.validFieldNames);
    const plan: DashboardPlan = {
      intent: "generate_dashboard",
      dashboardTitle: "电商经营管理仪表盘",
      charts,
      summaryGoal: `${input.context.profile.role}需要快速理解销售增长、利润质量和区域表现。`,
    };

    const output: ChartSkillOutput = {
      plan,
      charts,
    };

    return {
      skillName: "chartSkill",
      summary: `Created ${charts.length} validated chart plans.`,
      output,
    };
  },
} satisfies SkillDefinition<ChartSkillInput, ChartSkillOutput>;
