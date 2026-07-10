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
  const placeholder = size === "wide" ? "ECharts container placeholder" : "Chart placeholder";
  const heightClass = size === "wide" ? "h-56" : "h-48";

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
      <div
        className={`mt-4 flex ${heightClass} items-center justify-center rounded-control bg-slate-200 text-sm font-semibold text-text-muted`}
      >
        {placeholder}
      </div>
    </div>
  );
}
