"use client";

interface ErrorDisplayProps {
  message: string;
}

export function ErrorDisplay({ message }: ErrorDisplayProps) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-error/20 bg-error-bg px-4 py-3"
    >
      <p className="font-mono text-sm text-error">{message}</p>
    </div>
  );
}
