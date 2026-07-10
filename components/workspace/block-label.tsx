import type { ReactNode } from "react";

export function BlockLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-lg border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-semibold text-accent">
      {children}
    </span>
  );
}
