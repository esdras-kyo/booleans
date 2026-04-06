"use client";

import { useState, useMemo, useDeferredValue } from "react";
import { ExpressionInput } from "./expression-input";
import { TruthTable } from "./truth-table";
import { StepsTable } from "./steps-table";
import { VariableLegend } from "./variable-legend";
import { OperatorHelp } from "./operator-help";
import { ClassificationBadge } from "./classification-badge";
import { AuraCounter } from "./aura-counter";
import { generateTruthTable } from "@/lib/truth-table";
import type { TruthTable as TruthTableData } from "@/lib/truth-table";

export function BooleanApp() {
  const [expression, setExpression] = useState("");
  const deferredExpression = useDeferredValue(expression);

  const truthTable = useMemo<TruthTableData | null>(() => {
    const trimmed = deferredExpression.trim();
    if (!trimmed) return null;

    try {
      return generateTruthTable(trimmed);
    } catch {
      return null;
    }
  }, [deferredExpression]);

  return (
    <main className="flex min-h-screen flex-col bg-background bg-grid w-full relative">
      <div className="bg-blobs" />
      <div className="relative z-10 flex md:justify-end md:pr-4 justify-center w-full items-center">
      <AuraCounter />
      </div>
      <div className="relative z-10 mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-24">
        <div className="mb-12 text-center">
          <h1 className="font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            booleans
          </h1>
          <p className="mt-3 text-lg text-foreground-muted">
            Expressão booleana em tabela verdade
          </p>
        </div>

        <div className="mb-4">
          <ExpressionInput
            value={expression}
            onChange={setExpression}
          />
        </div>

        <div className="mb-8">
          <OperatorHelp />
        </div>

        {truthTable && (
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <VariableLegend
                  variables={truthTable.variables}
                  rowCount={truthTable.rows.length}
                />
                <ClassificationBadge classification={truthTable.classification} />
              </div>
              <TruthTable table={truthTable} />
            </div>
            <StepsTable table={truthTable} />
          </div>
        )}
      </div>
      <footer className="relative z-10 mt-auto pb-8 pt-32 text-center text-sm text-foreground-muted w-full items-start flex justify-start pl-12">
      © {new Date().getFullYear()} esdras
      </footer>
    </main>
  );
}
