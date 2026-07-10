import type { KpiBlock } from "@/types";
import { BlockLabel } from "@/components/workspace/block-label";

export type KpiBlockViewProps = {
  block: KpiBlock;
};

function trendClass(direction: KpiBlock["trend"] extends infer Trend
  ? Trend extends { direction: infer Direction }
    ? Direction
    : never
  : never) {
  if (direction === "down") {
    return "text-amber-600";
  }

  if (direction === "flat") {
    return "text-text-muted";
  }

  return "text-success";
}

export function KpiBlockView({ block }: KpiBlockViewProps) {
  return (
    <div className="min-h-32 rounded-control border border-border bg-muted-surface p-4">
      <BlockLabel>KpiBlock</BlockLabel>
      <p className="mt-3 text-sm font-medium text-text-secondary">
        {block.title}
      </p>
      <p className="mt-2 text-2xl font-bold text-text-primary">
        {block.formattedValue}
      </p>
      {block.trend ? (
        <p className={`mt-1 text-sm font-semibold ${trendClass(block.trend.direction)}`}>
          {block.trend.label}
        </p>
      ) : null}
    </div>
  );
}
