"use client";

import { useEffect, useState } from "react";
import { enableMocking } from "@/providers";

export function MswInit({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    enableMocking().then(() => setReady(true));
  }, []);

  if (!ready) {
    return null;
  }

  return <>{children}</>;
}