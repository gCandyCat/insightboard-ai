import { EChart } from "@/components/chart";
import { buildEChartsOption } from "@/lib/chart";
import { ecommerceOrders } from "@/lib/mock/ecommerce";
import type { ChartBlock } from "@/types";
import { BlockLabel } from "@/components/workspace/block-label";

export type ChartBlockViewProps = {
  block: ChartBlock;
  size?: "wide" | "compact";
};

export function ChartBlockView({
  block,
  size = "compact",
}: ChartBlockViewProps) {
  const height = size === "wide" ? 224 : 220;
  const option = buildEChartsOption(block.plan, ecommerceOrders, {
    viewport: size,
  });

  return (
    <div className="rounded-control border border-border bg-muted-surface p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <BlockLabel>ChartBlock</BlockLabel>
          <h3 className="mt-3 text-base font-semibold text-text-primary">
            {block.title}
          </h3>
        </div>
        {block.summary ? (
          <span className="text-sm font-semibold text-primary">
            {block.summary}
          </span>
        ) : null}
      </div>
      <div className="mt-4 rounded-control bg-white px-2 py-1">
        <EChart option={option} height={height} />
      </div>
    </div>
  );
}
