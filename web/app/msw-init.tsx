"use client";

import { useEffect, useState } from "react";

export function MswInit({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(
    process.env.NODE_ENV !== "development",
  );

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") {
      return;
    }
    // Dynamic import avoids SSR resolution of msw/browser
    // which has `"node": null` in its exports field
    void import("@/mocks/browser").then(async ({ worker }) => {
      await worker.start({ onUnhandledRequest: "bypass" });
      setReady(true);
    }).catch(() => setReady(true));
  }, []);

  if (!ready) {
    return null;
  }

  return <>{children}</>;
}