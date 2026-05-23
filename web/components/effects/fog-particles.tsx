"use client";

import { useState } from "react";
import Particles, { ParticlesProvider, useParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

const fogOptions: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: { value: "transparent" } },
  particles: {
    color: { value: ["#ffffff", "#cccccc"] },
    opacity: {
      value: { min: 0.05, max: 0.2 },
      animation: { enable: true, speed: 0.3, startValue: "min" },
    },
    size: {
      value: { min: 50, max: 200 },
      animation: { enable: true, speed: 5, startValue: "min" },
    },
    blur: { value: 15 },
    move: {
      enable: true,
      speed: 0.3,
      direction: "none",
      outModes: { default: "bounce" },
    },
    number: { value: 30 },
  },
  interactivity: { events: { enable: false } },
};

function FogParticlesInner() {
  const { loaded } = useParticlesProvider();
  const [fallback, setFallback] = useState(false);

  // If particles engine fails to load after a timeout, show CSS fallback
  if (!loaded && !fallback) {
    // Start a fallback timer on first render
    if (typeof window !== "undefined") {
      setTimeout(() => setFallback(true), 4000);
    }
    return null;
  }

  if (fallback && !loaded) {
    return (
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background: "linear-gradient(135deg, #0d0d2b, #1a0a2e, #0a1628)",
          backgroundSize: "400% 400%",
          animation: "gradientShift 15s ease infinite",
        }}
      />
    );
  }

  if (!loaded) return null;

  return (
    <Particles
      id="fog-particles"
      options={fogOptions}
      className="absolute inset-0"
    />
  );
}

export function FogParticles() {
  return (
    <ParticlesProvider init={loadSlim}>
      <FogParticlesInner />
    </ParticlesProvider>
  );
}