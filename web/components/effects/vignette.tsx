"use client";

import { useTheme } from "next-themes";

export function Vignette() {
  const { resolvedTheme } = useTheme();

  if (resolvedTheme !== "dark") return null;

  return (
    <div
      className="fixed inset-0 z-[1] pointer-events-none"
      aria-hidden="true"
      style={{
        background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.8) 100%)",
      }}
    />
  );
}