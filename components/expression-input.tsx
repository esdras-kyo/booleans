"use client";

interface ExpressionInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function ExpressionInput({ value, onChange }: ExpressionInputProps) {
  return (
    <div className="relative">
      <label htmlFor="expression" className="sr-only">
        Expressão booleana
      </label>
      <input
        id="expression"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="(a e b) -> (c ou !d)"
        spellCheck={false}
        autoComplete="off"
        className="
          w-full rounded-lg border border-border bg-surface px-5 py-4
          font-mono text-lg text-foreground
          placeholder:text-foreground-muted/50
          outline-none transition-colors
          focus:border-accent focus:ring-2 focus:ring-accent/20
        "
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground-muted hover:text-foreground transition-colors"
          aria-label="Limpar expressão"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      )}
    </div>
  );
}
