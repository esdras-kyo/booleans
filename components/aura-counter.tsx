"use client";

import { useState, useEffect } from "react";

export function AuraCounter() {
  const [aura, setAura] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setAura((a) => a + 1), 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-2 text-center font-mono text-xs text-foreground-muted/40">
      aura farmada: +{aura}
    </div>
  );
}
