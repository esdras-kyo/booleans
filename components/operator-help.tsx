"use client";

import { useState } from "react";

const OPERATORS = [
  { name: "NÃO (NOT)", symbols: "!  ~  ¬  a'  a`  não" },
  { name: "E (AND)", symbols: "&&  &  *  ∧  e" },
  { name: "OU (OR)", symbols: "||  |  +  ∨  ou" },
  { name: "OU EXCL. (XOR)", symbols: "^  ⊕  xor" },
  { name: "IMPLICA (→)", symbols: "->  =>  →" },
  { name: "BICONDICIONAL (↔)", symbols: "<->  <=>  ↔" },
];

export function OperatorHelp() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-sm text-foreground-muted transition-colors hover:text-foreground"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className={`transition-transform ${open ? "rotate-90" : ""}`}
        >
          <path d="M5 3l4 4-4 4" />
        </svg>
        Operadores
      </button>
      {open && (
        <div className="mt-3 rounded-lg bg-background-secondary p-4">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {OPERATORS.map((op) => (
              <div key={op.name} className="flex items-baseline gap-3">
                <span className="w-32 shrink-0 font-mono text-xs text-foreground-muted">
                  {op.name}
                </span>
                <span className="font-mono text-sm text-foreground">
                  {op.symbols}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
