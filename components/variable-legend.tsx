"use client";

interface VariableLegendProps {
  variables: string[];
  rowCount: number;
}

export function VariableLegend({ variables, rowCount }: VariableLegendProps) {
  if (variables.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex flex-wrap gap-1.5">
        {variables.map((v) => (
          <span
            key={v}
            className="rounded-md bg-accent-light px-2 py-0.5 font-mono text-sm text-accent"
          >
            {v}
          </span>
        ))}
      </div>
      <span className="text-sm text-foreground-muted">
        {variables.length} {variables.length !== 1 ? "variáveis" : "variável"}, {rowCount} {rowCount !== 1 ? "linhas" : "linha"}
      </span>
    </div>
  );
}
