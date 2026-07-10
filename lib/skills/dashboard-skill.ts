import type { A2UIBlock, ChartPlan, EcommerceOrder } from "@/types";
import { chartSkill } from "./chart-skill";
import { insightSkill } from "./insight-skill";
import { schemaSkill } from "./schema-skill";
import type {
  DashboardSkillInput,
  DashboardSkillOutput,
  SkillDefinition,
} from "./types";

function formatCurrency(value: number) {
  return `¥${(value / 10000).toFixed(1)}万`;
}

function sumOrders(
  orders: readonly EcommerceOrder[],
  field: "sales" | "profit" | "quantity",
) {
  return orders.reduce((total, order) => total + order[field], 0);
}

function buildKpiBlocks(orders: readonly EcommerceOrder[]): readonly A2UIBlock[] {
  const totalSales = sumOrders(orders, "sales");
  const totalProfit = sumOrders(orders, "profit");
  const totalQuantity = sumOrders(orders, "quantity");

  return [
    {
      id: "kpi-sales",
      type: "kpi",
      title: "销售总额",
      value: totalSales,
      formattedValue: formatCurrency(totalSales),
      trend: {
        direction: "up",
        label: "全年增长",
      },
    },
    {
      id: "kpi-profit",
      type: "kpi",
      title: "利润总额",
      value: totalProfit,
      formattedValue: formatCurrency(totalProfit),
      trend: {
        direction: "up",
        label: "利润为正",
      },
    },
    {
      id: "kpi-quantity",
      type: "kpi",
      title: "销售数量",
      value: totalQuantity,
      formattedValue: totalQuantity.toLocaleString("zh-CN"),
      trend: {
        direction: "flat",
        label: "订单样本",
      },
    },
  ];
}

function buildTopCategoryRows(orders: readonly EcommerceOrder[]) {
  const groups = new Map<
    string,
    { category: string; sales: number; profit: number }
  >();

  for (const order of orders) {
    const current = groups.get(order.category) ?? {
      category: order.category,
      sales: 0,
      profit: 0,
    };

    current.sales += order.sales;
    current.profit += order.profit;
    groups.set(order.category, current);
  }

  return Array.from(groups.values())
    .sort((left, right) => right.sales - left.sales)
    .slice(0, 5)
    .map((row) => ({
      品类: row.category,
      销售额: formatCurrency(row.sales),
      利润: formatCurrency(row.profit),
      利润率: `${((row.profit / row.sales) * 100).toFixed(1)}%`,
    }));
}

function chartBlockId(chart: ChartPlan) {
  const ids: Record<string, string> = {
    月度销售趋势: "chart-monthly-sales",
    品类销售额: "chart-category-sales",
    区域销售额: "chart-region-sales",
    品类利润表现: "chart-category-profit",
  };

  return ids[chart.title] ?? `chart-${chart.chartType}`;
}

export const dashboardSkill = {
  name: "dashboardSkill",
  description:
    "Assemble deterministic A2UI dashboard blocks from typed Skill outputs.",
  run(input: DashboardSkillInput) {
    const schemaResult = schemaSkill.run({
      dataset: input.dataset,
      requestedFields: [
        "order_date",
        "sales",
        "profit",
        "quantity",
        "category",
        "region",
      ],
    });
    const chartResult = chartSkill.run({
      context: input,
      schema: schemaResult.output,
    });
    const insightResult = insightSkill.run({
      context: input,
      charts: chartResult.output.charts,
    });

    const chartBlocks: readonly A2UIBlock[] = chartResult.output.charts.map(
      (chart) => ({
        id: chartBlockId(chart),
        type: "chart",
        title: chart.title,
        chartType:
          chart.chartType === "pie"
            ? "pie"
            : chart.chartType === "bar"
              ? "bar"
              : "line",
        plan: chart,
        summary: chart.reason,
      }),
    );

    const blocks: readonly A2UIBlock[] = [
      ...buildKpiBlocks(input.orders),
      ...chartBlocks,
      {
        id: "insight-management-summary",
        type: "insight",
        title: insightResult.output.title,
        items: insightResult.output.items,
      },
      {
        id: "table-top-categories",
        type: "table",
        title: "品类经营表现",
        columns: ["品类", "销售额", "利润", "利润率"],
        rows: buildTopCategoryRows(input.orders),
      },
    ];

    const output: DashboardSkillOutput = {
      plan: chartResult.output.plan,
      blocks,
      summaries: [
        schemaResult.summary,
        chartResult.summary,
        insightResult.summary,
      ],
    };

    return {
      skillName: "dashboardSkill",
      summary: `Generated ${blocks.length} controlled A2UI blocks.`,
      output,
    };
  },
} satisfies SkillDefinition<DashboardSkillInput, DashboardSkillOutput>;
