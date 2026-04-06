"use client";

import type { Classification } from "@/lib/truth-table";

const CONFIG: Record<Classification, { label: string; classes: string }> = {
  tautologia: {
    label: "Tautologia",
    classes: "bg-accent-light text-accent border-accent/20",
  },
  contradição: {
    label: "Contradição",
    classes: "bg-error-bg text-error border-error/20",
  },
  contingência: {
    label: "Contingência",
    classes: "bg-background-secondary text-foreground-muted border-border",
  },
};

interface ClassificationBadgeProps {
  classification: Classification;
}

export function ClassificationBadge({ classification }: ClassificationBadgeProps) {
  const { label, classes } = CONFIG[classification];

  return (
    <span className={`inline-block rounded-md border px-3 py-1 font-mono text-sm font-medium ${classes}`}>
      {label}
    </span>
  );
}
