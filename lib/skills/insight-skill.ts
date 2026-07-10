import type { EcommerceOrder } from "@/types";
import type {
  InsightSkillInput,
  InsightSkillOutput,
  SkillDefinition,
} from "./types";

type GroupTotal = {
  name: string;
  sales: number;
  profit: number;
};

function sumOrders(
  orders: readonly EcommerceOrder[],
  field: "sales" | "profit" | "quantity",
) {
  return orders.reduce((total, order) => total + order[field], 0);
}

function groupByCategory(orders: readonly EcommerceOrder[]) {
  const groups = new Map<string, GroupTotal>();

  for (const order of orders) {
    const current = groups.get(order.category) ?? {
      name: order.category,
      sales: 0,
      profit: 0,
    };

    current.sales += order.sales;
    current.profit += order.profit;
    groups.set(order.category, current);
  }

  return Array.from(groups.values());
}

function groupSalesByRegion(orders: readonly EcommerceOrder[]) {
  const groups = new Map<string, number>();

  for (const order of orders) {
    groups.set(order.region, (groups.get(order.region) ?? 0) + order.sales);
  }

  return Array.from(groups.entries())
    .map(([name, sales]) => ({ name, sales }))
    .sort((left, right) => right.sales - left.sales);
}

export const insightSkill = {
  name: "insightSkill",
  description:
    "Compute concise management insights from deterministic ecommerce data.",
  run(input: InsightSkillInput) {
    const totalSales = sumOrders(input.context.orders, "sales");
    const totalProfit = sumOrders(input.context.orders, "profit");
    const categoryGroups = groupByCategory(input.context.orders);
    const topCategory = [...categoryGroups].sort(
      (left, right) => right.sales - left.sales,
    )[0];
    const lowestMarginCategory = [...categoryGroups].sort(
      (left, right) => left.profit / left.sales - right.profit / right.sales,
    )[0];
    const topRegion = groupSalesByRegion(input.context.orders)[0];
    const profitMargin = totalProfit / totalSales;

    const output: InsightSkillOutput = {
      title: "AI 洞察",
      items: [
        {
          id: "insight-top-category",
          tone: "positive",
          text: `${topCategory.name}是销售额最高的品类，适合作为增长复盘重点。`,
        },
        {
          id: "insight-top-region",
          tone: "neutral",
          text: `${topRegion.name}区域销售额领先，需要继续观察区域集中度。`,
        },
        {
          id: "insight-margin-watch",
          tone: "warning",
          text: `${lowestMarginCategory.name}利润率低于其他品类，建议检查折扣和成本结构。`,
        },
      ],
    };

    return {
      skillName: "insightSkill",
      summary: `Computed ${output.items.length} insights with ${(profitMargin * 100).toFixed(1)}% total margin.`,
      output,
    };
  },
} satisfies SkillDefinition<InsightSkillInput, InsightSkillOutput>;
