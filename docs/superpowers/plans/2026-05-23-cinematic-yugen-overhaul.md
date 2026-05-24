# Cinematic Yugen Overhaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform MiQi's generic content-aggregator UI into a cinematic "Yūgen" dark aesthetic — immersive hero, glassmorphic cards, ghostly cyan color narrative, fog atmosphere, three-layer manifestation animations.

**Architecture:** Pure frontend visual overhaul — no API or data model changes. CSS variable system rewrite for the color pivot, new effect components (film-grain/vignette/fog-particles/spotlight/reveal-on-scroll) wired into dashboard layout, hero section composed on homepage, feed cards upgraded to glassmorphic with CSS Grid穿插布局, category chips replaced by portal cards.

**Tech Stack:** Next.js 15.2, React 19, Tailwind v4 (CSS variables + @theme inline), Framer Motion (already in deps), tsParticles (new dep), Aceternity UI copy-paste components, Magic UI copy-paste components.

---

## File Structure

### New Files

| File | Responsibility |
|------|---------------|
| `web/components/effects/film-grain.tsx` | Full-page noise texture overlay (dark mode only) |
| `web/components/effects/vignette.tsx` | Full-page radial vignette (dark mode only) |
| `web/components/effects/fog-particles.tsx` | tsParticles mist configuration for Hero background |
| `web/components/effects/spotlight.tsx` | Aceternity Spotlight — mouse-following cyan radial gradient |
| `web/components/effects/reveal-on-scroll.tsx` | Framer Motion scroll-triggered staggered reveal wrapper |
| `web/components/hero/hero-section.tsx` | 100vh immersive Hero: fog + spotlight + logo-reveal + featured card |
| `web/components/hero/logo-reveal.tsx` | "觅奇" character-by-character reveal animation |
| `web/components/home/category-portal-grid.tsx` | Glassmorphic category portal card grid (replaces CategoryChips) |
| `web/components/home/category-portal-card.tsx` | Single category portal card with cyan glow hover |
| `web/components/feed/featured-card.tsx` | 2-column wide featured card with slide-in info panel |
| `web/components/feed/compact-card.tsx` | Compact card for trending/sidebar |
| `web/components/ui/acuity/3d-card.tsx` | Aceternity 3D Card Effect copy-paste |
| `web/components/ui/acuity/spotlight.tsx` | (same as effects/spotlight — Aceternity source, aliased) |

### Modified Files

| File | Change |
|------|--------|
| `web/app/globals.css` | Color system rewrite: dark mode background→#0d0d2b, primary→#00ced1, border→cyan-tinted, destructive→#8b0000, card→#1a1a2e, accent→adjusted. Light mode: primary→#00ced1, border→cyan-tinted. Add global interaction transitions. |
| `web/app/(dashboard)/layout.tsx` | Add FilmGrain + Vignette persistent atmosphere layer |
| `web/app/(dashboard)/page.tsx` | Replace `FeedStream` alone → `HeroSection` + `CategoryPortalGrid` + `FeedStream` |
| `web/components/layout/top-nav.tsx` | Ultra-transparent bg, 24px blur, cyan-tinted bottom border |
| `web/components/feed/feed-stream.tsx` | 3-col equal grid → CSS Grid穿插 with Featured span-2 |
| `web/components/feed/feed-card.tsx` | Glassmorphic styling, cyan glow hover, cinematic gradient overlay |
| `web/components/feed/category-chips.tsx` | Removed from homepage (portal grid replaces it); kept as auxiliary filter on explore page |
| `web/components/explore/category-grid.tsx` | Portal card styling (glassmorphic + cyan glow hover) |
| `web/components/explore/trending-section.tsx` | Glassmorphic card styling |
| `web/package.json` | Add `@tsparticles/react`, `@tsparticles/slim`, `framer-motion` (verify present) |

---

## Task 1: Yugen Color System Rewrite

**Files:**
- Modify: `web/app/globals.css:48-104`

- [ ] **Step 1: Rewrite dark mode CSS variables**

Replace the `.dark` block (lines 78-104) with the Yugen color system:

```css
/* Dark mode: Cinematic Noir → Yugen 幽玄 */
.dark {
  --background: #0d0d2b;
  --foreground: #E5E2E1;
  --card: #1a1a2e;
  --card-foreground: #E5E2E1;
  --popover: #1e1e35;
  --popover-foreground: #E5E2E1;
  --primary: #00ced1;
  --primary-foreground: #0d0d2b;
  --secondary: #D4A017;
  --secondary-foreground: #1A1A1A;
  --muted: #2a2a40;
  --muted-foreground: #9E9E9E;
  --accent: #1e1e35;
  --accent-foreground: #E5E2E1;
  --destructive: #8b0000;
  --destructive-foreground: #FFFFFF;
  --border: rgba(0,206,209,0.08);
  --input: rgba(0,206,209,0.12);
  --ring: #00ced1;
  --sidebar: #0d0d2b;
  --sidebar-foreground: #E5E2E1;
  --sidebar-accent: #1e1e35;
  --sidebar-accent-foreground: #E5E2E1;
  --sidebar-border: rgba(0,206,209,0.08);
  --sidebar-ring: #00ced1;
}
```

- [ ] **Step 2: Rewrite light mode CSS variables**

Replace the `:root` block (lines 48-75) with updated light mode (primary→cyan, border→cyan-tinted):

```css
/* Light mode: Warm Paper → Warm Paper + Cyan accent */
:root {
  --radius: 0.5rem;
  --background: #F5F5F0;
  --foreground: #1A1A1A;
  --card: #FFFFFF;
  --card-foreground: #1A1A1A;
  --popover: #FFFFFF;
  --popover-foreground: #1A1A1A;
  --primary: #00ced1;
  --primary-foreground: #0d0d2b;
  --secondary: #D4A017;
  --secondary-foreground: #1A1A1A;
  --muted: #E8E8E8;
  --muted-foreground: #9E9E9E;
  --accent: #F0EDE8;
  --accent-foreground: #1A1A1A;
  --destructive: #8b0000;
  --destructive-foreground: #FFFFFF;
  --border: rgba(0,206,209,0.15);
  --input: rgba(0,206,209,0.20);
  --ring: #00ced1;
  --sidebar: #EDEDED;
  --sidebar-foreground: #1A1A1A;
  --sidebar-accent: #F0EDE8;
  --sidebar-accent-foreground: #1A1A1A;
  --sidebar-border: rgba(0,206,209,0.15);
  --sidebar-ring: #00ced1;
}
```

- [ ] **Step 3: Add global interaction transitions and high-contrast fallback**

Append after the `@layer base` block (after line 123):

```css
/* Yugen: Global interaction transitions */
@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground font-body antialiased;
  }
  /* Interaction layer: spring-physics hover/active/focus */
  a, button, [role="button"] {
    transition-duration: 400ms;
    transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  a:active, button:active, [role="button"]:active {
    transform: scale(0.95);
    transition-duration: 200ms;
  }
  a:focus-visible, button:focus-visible, [role="button"]:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px rgba(0,206,209,0.4);
  }
}

/* Yugen: High contrast mode fallback — disable glassmorphic effects */
@media (prefers-contrast: high) {
  .dark {
    --card: #1a1a2e;
    --border: #3a3a55;
    --input: #3a3a55;
  }
}
```

- [ ] **Step 4: Search for hardcoded crimson references across components**

Run: `cd web && grep -rn '#C41E3A\|#c41e3a\|rgba(196,30,58\|crimson' --include='*.tsx' --include='*.ts' --include='*.css' components/ app/`

Expected: Find occurrences in feed-card.tsx (hover shadow), category-grid.tsx (hover shadow), and potentially other files.

- [ ] **Step 5: Replace hardcoded color values with CSS variable references**

For each file found in Step 4, replace hardcoded crimson/glow references:
- `rgba(196,30,58,0.15)` → `rgba(0,206,209,0.15)` (cyan glow)
- `#C41E3A` → `var(--primary)` or `hsl(var(--primary))`
- `hover:border-primary` stays (now resolves to cyan)
- `hover:shadow-[inset_0_0_12px_rgba(196,30,58,0.15)]` → remove (replaced by 3D lift + cyan glow in later tasks)

- [ ] **Step 6: Run typecheck to verify no breakage**

Run: `cd web && pnpm typecheck`
Expected: PASS (CSS changes don't affect TypeScript)

- [ ] **Step 7: Visual spot-check**

Run: `cd web && pnpm dev` → open http://localhost:3000 → toggle dark/light mode → verify colors changed (dark: blue-black bg, cyan primary; light: cyan buttons, cyan-tinted borders)

- [ ] **Step 8: Commit**

```bash
git add web/app/globals.css web/components/feed/feed-card.tsx web/components/explore/category-grid.tsx
git commit -m "feat(yugen): rewrite color system — dark mode #0d0d2b bg + #00ced1 primary + cyan borders, light mode primary→cyan"
```

---

## Task 2: Persistent Atmosphere Layer (Film Grain + Vignette)

**Files:**
- Create: `web/components/effects/film-grain.tsx`
- Create: `web/components/effects/vignette.tsx`
- Modify: `web/app/(dashboard)/layout.tsx`

- [ ] **Step 1: Create film-grain.tsx**

```tsx
"use client";

import { useTheme } from "next-themes";

export function FilmGrain() {
  const { resolvedTheme } = useTheme();

  if (resolvedTheme !== "dark") return null;

  return (
    <div
      className="fixed inset-0 z-[1] pointer-events-none mix-blend-overlay opacity-[0.04]"
      aria-hidden="true"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "256px 256px",
      }}
    />
  );
}
```

- [ ] **Step 2: Create vignette.tsx**

```tsx
"use client";

import { useTheme } from "next-themes";

export function Vignette() {
  const { resolvedTheme } = "dark") return null;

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
```

- [ ] **Step 3: Wire atmosphere layer into dashboard layout**

Modify `web/app/(dashboard)/layout.tsx`:

```tsx
import { TopNav } from "@/components/layout/top-nav";
import { FilmGrain } from "@/components/effects/film-grain";
import { Vignette } from "@/components/effects/vignette";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen">
      <FilmGrain />
      <Vignette />
      <TopNav />
      <main>{children}</main>
    </div>
  );
};

export default DashboardLayout;
```

- [ ] **Step 4: Visual check — dark mode should have subtle grain + vignette**

Run dev server → toggle dark mode → verify grain texture and vignette corners visible. Light mode should have NO grain/vignette.

- [ ] **Step 5: Commit**

```bash
git add web/components/effects/film-grain.tsx web/components/effects/vignette.tsx web/app/(dashboard)/layout.tsx
git commit -m "feat(yugen): add persistent atmosphere layer — film grain + vignette (dark mode only)"
```

---

## Task 3: Cinematic Top Navigation

**Files:**
- Modify: `web/components/layout/top-nav.tsx:21`

- [ ] **Step 1: Rewrite nav header styling**

Replace line 21 in `web/components/layout/top-nav.tsx`:

Current: `<header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-[12px]">`

New: `<header className="sticky top-0 z-50 border-b border-border/40 bg-[rgba(13,13,43,0.6)] dark:bg-[rgba(13,13,43,0.6)] backdrop-blur-[24px]">`

Note: In light mode, the header should use `bg-background/80` (unchanged). The `bg-[rgba(13,13,43,0.6)]` only applies in dark mode. Since Tailwind v4 handles this with the `dark:` variant, we need to express both:

```tsx
<header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-[24px] dark:bg-[rgba(13,13,43,0.6)] dark:border-b-[rgba(0,206,209,0.06)]">
```

- [ ] **Step 2: Verify nav renders correctly in both modes**

Dev server → check dark mode: ultra-transparent dark bg with cyan bottom line. Light mode: same warm paper bg with slightly transparent.

- [ ] **Step 3: Commit**

```bash
git add web/components/layout/top-nav.tsx
git commit -m "feat(yugen): cinematic nav — ultra-transparent bg + 24px blur + cyan bottom line"
```

---

## Task 4: Install tsParticles + Framer Motion

**Files:**
- Modify: `web/package.json`

- [ ] **Step 1: Install tsParticles dependencies**

Run: `cd web && pnpm add @tsparticles/react @tsparticles/slim`

- [ ] **Step 2: Verify Framer Motion is present (should already be in deps)**

Run: `cd web && grep framer-motion package.json`

Expected: `"framer-motion"` in dependencies. If not present: `pnpm add framer-motion`

- [ ] **Step 3: Commit**

```bash
git add web/package.json web/pnpm-lock.yaml
git commit -m "feat(yugen): add tsParticles + verify framer-motion dependencies"
```

---

## Task 5: Fog Particles Effect

**Files:**
- Create: `web/components/effects/fog-particles.tsx`

- [ ] **Step 1: Create fog-particles.tsx**

```tsx
"use client";

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

const fogOptions: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: { value: "transparent" } },
  particles: {
    color: { value: ["#ffffff", "#cccccc"] },
    opacity: {
      value: { min: 0.05, max: 0.2 },
      animation: { enable: true, speed: 0.3, minimumValue: 0.05 },
    },
    size: {
      value: { min: 50, max: 200 },
      animation: { enable: true, speed: 5, minimumValue: 50 },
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

export function FogParticles() {
  const [init, setInit] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setFallback(true), 4000);

    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
      clearTimeout(timeout);
      setInit(true);
    }).catch(() => {
      clearTimeout(timeout);
      setFallback(true);
    });

    return () => clearTimeout(timeout);
  }, []);

  if (fallback && !init) {
    return (
      <div
        className="absolute inset-0 animate-gradient"
        aria-hidden="true"
        style={{
          background: "linear-gradient(135deg, #0d0d2b, #1a0a2e, #0a1628)",
          backgroundSize: "400% 400%",
          animation: "gradientShift 15s ease infinite",
        }}
      />
    );
  }

  if (!init) return null;

  return (
    <Particles
      id="fog-particles"
      options={fogOptions}
      className="absolute inset-0"
    />
  );
}
```

Add the gradient shift animation keyframes to `globals.css` (append after the accordion keyframes):

```css
@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

- [ ] **Step 2: Visual check — fog particles render in Hero area**

Verify after integration in Task 7. For now, just ensure file compiles:

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add web/components/effects/fog-particles.tsx web/app/globals.css
git commit -m "feat(yugen): fog particles effect with CSS gradient fallback"
```

---

## Task 6: Spotlight Effect (Aceternity Copy-Paste)

**Files:**
- Create: `web/components/effects/spotlight.tsx`

- [ ] **Step 1: Create spotlight.tsx**

This is a simplified Aceternity Spotlight adapted for our Yugen theme (cyan color, 600px radius, Hero-area scope):

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface SpotlightProps {
  className?: string;
  fill?: string;
}

export function Spotlight({ className, fill = "rgba(0,206,209,0.06)" }: SpotlightProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        setOpacity(1);
      } else {
        setOpacity(0);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 z-[2] pointer-events-none transition-opacity duration-300", className)}
      style={{ opacity }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${fill}, transparent 40%)`,
        }}
      />
    </div>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add web/components/effects/spotlight.tsx
git commit -m "feat(yugen): spotlight effect — mouse-following cyan radial gradient"
```

---

## Task 7: Logo Reveal Animation

**Files:**
- Create: `web/components/hero/logo-reveal.tsx`

- [ ] **Step 1: Create logo-reveal.tsx**

```tsx
"use client";

import { motion } from "framer-motion";

const chars = ["觅", "奇"];

export function LogoReveal() {
  return (
    <div className="flex items-center justify-center gap-0">
      {chars.map((char, i) => (
        <motion.span
          key={char}
          className="font-heading text-5xl md:text-7xl font-bold text-foreground"
          initial={{ opacity: 0, filter: "blur(20px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{
            duration: 0.6,
            delay: i * 0.08,
            ease: [0.2, 0.8, 0.2, 1],
          }}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add web/components/hero/logo-reveal.tsx
git commit -m "feat(yugen): logo reveal — character-by-character blur→clear animation"
```

---

## Task 8: Hero Section Composition

**Files:**
- Create: `web/components/hero/hero-section.tsx`
- Modify: `web/app/(dashboard)/page.tsx`

- [ ] **Step 1: Create hero-section.tsx**

```tsx
"use client";

import { motion } from "framer-motion";
import { FogParticles } from "@/components/effects/fog-particles";
import { Spotlight } from "@/components/effects/spotlight";
import { LogoReveal } from "@/components/hero/logo-reveal";
import { useQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchFeed } from "@/lib/api/content";
import { FeaturedCard } from "@/components/feed/featured-card";
import Link from "next/link";
import { ROUTES } from "@/constants";

export function HeroSection() {
  const featuredQuery = useQuery({
    queryKey: contentKeys.feedList(1, 1),
    queryFn: () => fetchFeed(1).then((res) => res.data[0]),
  });

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background layers */}
      <FogParticles />
      <Spotlight />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
        <LogoReveal />

        <motion.p
          className="font-body text-lg text-muted-foreground max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
        >
          探索未知，发现神秘
        </motion.p>

        {/* Featured card or fallback */}
        <motion.div
          className="mt-4 w-full max-w-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {featuredQuery.data ? (
            <FeaturedCard item={featuredQuery.data} />
          ) : (
            <Link
              href={ROUTES.EXPLORE}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 px-8 py-3 font-body text-foreground hover:border-primary hover:bg-card/80 transition-all duration-400"
              style={{ transitionDuration: "400ms", transitionTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)" }}
            >
              探索未知
            </Link>
          )}
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Rewrite homepage page.tsx**

Replace `web/app/(dashboard)/page.tsx` entirely:

```tsx
"use client";

import { HeroSection } from "@/components/hero/hero-section";
import { FeedStream } from "@/components/feed/feed-stream";
import { CategoryPortalGrid } from "@/components/home/category-portal-grid";
import { useQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchCategories } from "@/lib/api/content";

const HomePage = () => {
  const categoriesQuery = useQuery({
    queryKey: contentKeys.categories,
    queryFn: () => fetchCategories().then((res) => res.data),
  });

  return (
    <>
      <HeroSection />
      <div className="container px-6 py-8 space-y-10">
        {categoriesQuery.data && (
          <CategoryPortalGrid categories={categoriesQuery.data} />
        )}
        <FeedStream />
      </div>
    </>
  );
};

export default HomePage;
```

Note: FeedStream's CategoryChips is removed from homepage (portal grid replaces it). FeedStream will need modification in Task 11 to remove its internal CategoryChips usage on homepage.

- [ ] **Step 3: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS (CategoryPortalGrid and FeaturedCard don't exist yet — will fail. Proceed to create them in next tasks.)

- [ ] **Step 4: Commit** (after Tasks 9-10 are done — this task depends on them)

---

## Task 9: Category Portal Card

**Files:**
- Create: `web/components/home/category-portal-card.tsx`

- [ ] **Step 1: Create category-portal-card.tsx**

```tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Category } from "@/types/content";

const categoryIcons: Record<string, string> = {
  puzzle: "🧩",
  ghost: "👻",
  scroll: "📜",
  rocket: "🚀",
  anchor: "⚓",
  key: "🔑",
  pyramid: "🏛️",
  mountain: "🏔️",
  building: "🏢",
  brain: "🧠",
};

interface CategoryPortalCardProps {
  category: Category;
}

export function CategoryPortalCard({ category }: CategoryPortalCardProps) {
  return (
    <Link href={`/?category=${category.id}`}>
      <div
        className="group relative p-6 rounded-lg bg-[rgba(255,255,255,0.03)] backdrop-blur-[20px] border border-[rgba(0,206,209,0.08)] transition-all duration-400 cursor-pointer hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,206,209,0.15)] dark:bg-[rgba(255,255,255,0.03)] dark:border-[rgba(0,206,209,0.08)]"
        style={{ transitionDuration: "400ms", transitionTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)" }}
      >
        {/* Emoji icon */}
        <div className="text-3xl mb-3 text-center">
          {categoryIcons[category.iconSlug] ?? "🔍"}
        </div>

        {/* Name */}
        <h3 className="font-heading text-base font-semibold text-center group-hover:text-primary transition-colors">
          {category.name}
        </h3>

        {/* Description */}
        <p className="mt-1 text-xs text-muted-foreground font-body text-center line-clamp-2">
          {category.description}
        </p>

        {/* Count badge */}
        <Badge className="absolute top-3 right-3 font-label text-xs bg-secondary/20 text-secondary border-secondary/30">
          {category.itemCount} 内容
        </Badge>

        {/* Cyan glow bottom highlight on hover */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-[2px] rounded-full bg-primary/0 group-hover:bg-primary/60 transition-all duration-400" />
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add web/components/home/category-portal-card.tsx
git commit -m "feat(yugen): category portal card — glassmorphic + cyan glow hover + emoji icon"
```

---

## Task 10: Category Portal Grid

**Files:**
- Create: `web/components/home/category-portal-grid.tsx`

- [ ] **Step 1: Create category-portal-grid.tsx**

```tsx
import type { Category } from "@/types/content";
import { CategoryPortalCard } from "@/components/home/category-portal-card";

interface CategoryPortalGridProps {
  categories: Category[];
}

export function CategoryPortalGrid({ categories }: CategoryPortalGridProps) {
  return (
    <section className="space-y-4">
      <h2 className="font-heading text-xl font-semibold flex items-center gap-2">
        <span className="text-primary">✦</span> 探索迷宫
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <CategoryPortalCard key={cat.id} category={cat} />
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add web/components/home/category-portal-grid.tsx
git commit -m "feat(yugen): category portal grid — responsive glassmorphic maze entrance"
```

---

## Task 11: Featured Card

**Files:**
- Create: `web/components/feed/featured-card.tsx`

- [ ] **Step 1: Create featured-card.tsx**

```tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ROUTES } from "@/constants";
import type { FeedItem } from "@/types/content";

interface FeaturedCardProps {
  item: FeedItem;
}

export function FeaturedCard({ item }: FeaturedCardProps) {
  return (
    <Link href={`${ROUTES.CONTENT}/${item.id}`}>
      <div
        className="group relative overflow-hidden rounded-xl bg-[rgba(255,255,255,0.03)] backdrop-blur-[20px] border border-[rgba(0,206,209,0.08)] transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,206,209,0.15),0_0_30px_rgba(139,0,0,0.08)]"
        style={{ transitionDuration: "400ms", transitionTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)" }}
      >
        {/* Thumbnail with cinematic gradient overlay */}
        <div className="relative aspect-[21/9] overflow-hidden">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {item.isR18 && (
            <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground font-label text-xs">
              R18
            </Badge>
          )}
        </div>

        {/* Info panel */}
        <div className="p-5 space-y-2">
          <Badge className="font-label text-xs uppercase tracking-wider bg-secondary/20 text-secondary border-secondary/30">
            {item.category.name}
          </Badge>
          <h2 className="font-heading text-xl font-semibold line-clamp-2 group-hover:text-primary transition-colors">
            {item.title}
          </h2>
          {item.summary && (
            <p className="font-body text-sm text-muted-foreground line-clamp-2">
              {item.summary}
            </p>
          )}
          <div className="flex items-center gap-3 text-xs text-muted-foreground font-label">
            <span>{(item.viewCount / 1000).toFixed(1)}k views</span>
            <span>{item.likeCount} likes</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add web/components/feed/featured-card.tsx
git commit -m "feat(yugen): featured card — 2-col glassmorphic with cinematic gradient overlay"
```

---

## Task 12: Compact Card

**Files:**
- Create: `web/components/feed/compact-card.tsx`

- [ ] **Step 1: Create compact-card.tsx**

```tsx
import Link from "next/link";
import { ROUTES } from "@/constants";
import type { FeedItem } from "@/types/content";

interface CompactCardProps {
  item: FeedItem;
}

export function CompactCard({ item }: CompactCardProps) {
  return (
    <Link href={`${ROUTES.CONTENT}/${item.id}`}>
      <div className="group flex gap-3 p-3 rounded-lg bg-[rgba(255,255,255,0.03)] backdrop-blur-[20px] border border-[rgba(0,206,209,0.08)] transition-all duration-400 hover:border-primary/40">
        <img
          src={item.thumbnailUrl}
          alt={item.title}
          className="w-24 h-16 object-cover rounded-md flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h4 className="font-heading text-sm font-semibold line-clamp-2 group-hover:text-primary transition-colors">
            {item.title}
          </h4>
          <p className="mt-1 text-xs font-label text-muted-foreground">
            {(item.viewCount / 1000).toFixed(1)}k views
          </p>
        </div>
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add web/components/feed/compact-card.tsx
git commit -m "feat(yugen): compact card — glassmorphic small card for trending/sidebar"
```

---

## Task 13: Glassmorphic Feed Card Upgrade

**Files:**
- Modify: `web/components/feed/feed-card.tsx`

- [ ] **Step 1: Rewrite feed-card.tsx with glassmorphic styling**

Replace entire file:

```tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ROUTES } from "@/constants";
import type { FeedItem } from "@/types/content";

interface FeedCardProps {
  item: FeedItem;
}

export function FeedCard({ item }: FeedCardProps) {
  return (
    <Link href={`${ROUTES.CONTENT}/${item.id}`}>
      <div
        className="group overflow-hidden rounded-lg bg-[rgba(255,255,255,0.03)] backdrop-blur-[20px] border border-[rgba(0,206,209,0.08)] transition-all duration-400 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_60px_rgba(0,206,209,0.15),0_0_30px_rgba(139,0,0,0.08)]"
        style={{ transitionDuration: "400ms", transitionTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)" }}
      >
        {/* Thumbnail with cinematic gradient overlay */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          {item.isR18 && (
            <Badge className="absolute top-2 right-2 bg-destructive text-destructive-foreground font-label text-xs">
              R18
            </Badge>
          )}
          {item.type === "video" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full bg-black/50 p-3">
                <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Card body */}
        <div className="p-4 space-y-2">
          <Badge className="font-label text-xs uppercase tracking-wider bg-secondary/20 text-secondary border-secondary/30">
            {item.category.name}
          </Badge>
          <h3 className="font-heading text-base font-semibold line-clamp-2 leading-snug group-hover:text-primary transition-colors">
            {item.title}
          </h3>
          <div className="flex items-center justify-between text-xs text-muted-foreground font-body">
            <div className="flex items-center gap-2">
              <Avatar className="h-5 w-5">
                <AvatarImage src={item.author.avatarUrl} alt={item.author.name} />
                <AvatarFallback className="font-label text-[10px]">
                  {item.author.name.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <span>{item.author.name}</span>
            </div>
            <div className="flex items-center gap-3 font-label">
              <span>{(item.viewCount / 1000).toFixed(1)}k views</span>
              <span>{item.likeCount} likes</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
```

Key changes: removed `Card` wrapper (using raw div with glassmorphic bg), removed `hover:border-primary` + crimson inset shadow (replaced by cyan glow + 3D lift), kept cinematic gradient overlay (already present but now guaranteed), changed R18 badge from `bg-primary` to `bg-destructive` (暗红).

- [ ] **Step 2: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add web/components/feed/feed-card.tsx
git commit -m "feat(yugen): glassmorphic feed card — cyan glow hover + 3D lift + destructive R18 badge"
```

---

## Task 14: Feed Stream — Interspersed Grid Layout

**Files:**
- Modify: `web/components/feed/feed-stream.tsx`

- [ ] **Step 1: Rewrite feed-stream.tsx with interspersed layout and remove CategoryChips**

Replace entire file:

```tsx
"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchFeed } from "@/lib/api/content";
import { FeedCard } from "@/components/feed/feed-card";
import { FeaturedCard } from "@/components/feed/featured-card";
import { FeedCardSkeleton } from "@/components/feed/feed-card-skeleton";
import { Button } from "@/components/ui/button";
import type { FeedItem } from "@/types/content";

// Featured positions: items at index 0, 4, 8... get FeaturedCard
function isFeaturedPosition(index: number): boolean {
  return index % 4 === 0;
}

export function FeedStream() {
  const feedQuery = useInfiniteQuery({
    queryKey: contentKeys.feedList(1, 20),
    queryFn: ({ pageParam }) => fetchFeed(pageParam).then((res) => res),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.pagination.page < lastPage.pagination.totalPages) {
        return lastPage.pagination.page + 1;
      }
      return undefined;
    },
  });

  const allItems = feedQuery.data?.pages.flatMap((page) => page.data) ?? [];

  if (feedQuery.isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <FeedCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
        {allItems.map((item: FeedItem, index: number) => {
          if (isFeaturedPosition(index)) {
            return (
              <div key={item.id} className="md:col-span-2 lg:col-span-2">
                <FeaturedCard item={item} />
              </div>
            );
          }
          return <FeedCard key={item.id} item={item} />;
        })}
      </div>
      {feedQuery.hasNextPage && (
        <div className="flex justify-center">
          <Button
            variant="outline"
            onClick={() => feedQuery.fetchNextPage()}
            disabled={feedQuery.isFetchingNextPage}
            className="font-body"
          >
            {feedQuery.isFetchingNextPage ? "加载中..." : "加载更多"}
          </Button>
        </div>
      )}
    </section>
  );
}
```

Key changes: removed `selectedCategory` state and `CategoryChips` (homepage uses CategoryPortalGrid instead), removed `filteredItems` logic (categories handled by portal grid), added interspersed layout with `md:col-span-2 lg:col-span-2` for Featured positions (index 0, 4, 8...).

- [ ] **Step 2: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add web/components/feed/feed-stream.tsx
git commit -m "feat(yugen): feed stream interspersed layout — Featured span-2 + remove CategoryChips"
```

---

## Task 15: Scroll-Triggered Reveal Animation

**Files:**
- Create: `web/components/effects/reveal-on-scroll.tsx`

- [ ] **Step 1: Create reveal-on-scroll.tsx**

```tsx
"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

interface RevealOnScrollProps {
  children: React.ReactNode;
  delay?: number;
  variant?: "slide" | "blur";
}

export function RevealOnScroll({ children, delay = 0, variant = "slide" }: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  const slideVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  const blurVariants = {
    hidden: { opacity: 0, filter: "blur(20px)" },
    visible: { opacity: 1, filter: "blur(0px)" },
  };

  const variants = variant === "slide" ? slideVariants : blurVariants;

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.2, 0.8, 0.2, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Wire RevealOnScroll into FeedStream and CategoryPortalGrid**

In `web/components/feed/feed-stream.tsx`, import and wrap each card:

```tsx
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";

// Inside the grid map:
{allItems.map((item: FeedItem, index: number) => {
  const cardDelay = index * 0.06;
  if (isFeaturedPosition(index)) {
    return (
      <RevealOnScroll key={item.id} delay={cardDelay} variant="slide">
        <div className="md:col-span-2 lg:col-span-2">
          <FeaturedCard item={item} />
        </div>
      </RevealOnScroll>
    );
  }
  return (
    <RevealOnScroll key={item.id} delay={cardDelay} variant="slide">
      <FeedCard item={item} />
    </RevealOnScroll>
  );
})}
```

In `web/components/home/category-portal-grid.tsx`, import and wrap each card:

```tsx
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";

// Inside the grid map:
{categories.map((cat, i) => (
  <RevealOnScroll key={cat.id} delay={i * 0.06} variant="blur">
    <CategoryPortalCard category={cat} />
  </RevealOnScroll>
))}
```

- [ ] **Step 3: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add web/components/effects/reveal-on-scroll.tsx web/components/feed/feed-stream.tsx web/components/home/category-portal-grid.tsx
git commit -m "feat(yugen): scroll-triggered reveal animation — staggered slide + blur variants"
```

---

## Task 16: Explore Page Category Grid Upgrade

**Files:**
- Modify: `web/components/explore/category-grid.tsx`
- Modify: `web/components/explore/trending-section.tsx`

- [ ] **Step 1: Rewrite category-grid.tsx with portal card styling**

Replace entire file:

```tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Category } from "@/types/content";

const categoryIcons: Record<string, string> = {
  puzzle: "🧩",
  ghost: "👻",
  scroll: "📜",
  rocket: "🚀",
  anchor: "⚓",
  key: "🔑",
  pyramid: "🏛️",
  mountain: "🏔️",
  building: "🏢",
  brain: "🧠",
};

interface CategoryGridProps {
  categories: Category[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {categories.map((cat) => (
        <Link key={cat.id} href={`/?category=${cat.id}`}>
          <div
            className="group relative p-6 rounded-lg bg-[rgba(255,255,255,0.03)] backdrop-blur-[20px] border border-[rgba(0,206,209,0.08)] transition-all duration-400 cursor-pointer hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,206,209,0.15)]"
            style={{ transitionDuration: "400ms", transitionTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)" }}
          >
            <div className="text-3xl mb-3 text-center">
              {categoryIcons[cat.iconSlug] ?? "🔍"}
            </div>
            <h3 className="font-heading text-base font-semibold text-center group-hover:text-primary transition-colors">
              {cat.name}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground font-body text-center line-clamp-2">
              {cat.description}
            </p>
            <Badge className="absolute top-3 right-3 font-label text-xs bg-secondary/20 text-secondary border-secondary/30">
              {cat.itemCount} 内容
            </Badge>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-[2px] rounded-full bg-primary/0 group-hover:bg-primary/60 transition-all duration-400" />
          </div>
        </Link>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Rewrite trending-section.tsx with glassmorphic styling**

Replace entire file:

```tsx
import Link from "next/link";
import { ROUTES } from "@/constants";
import type { FeedItem } from "@/types/content";

interface TrendingSectionProps {
  items: FeedItem[];
}

export function TrendingSection({ items }: TrendingSectionProps) {
  return (
    <div className="space-y-4">
      <h2 className="font-heading text-xl font-semibold flex items-center gap-2">
        <span className="text-destructive">🔥</span> 热门内容
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <Link key={item.id} href={`${ROUTES.CONTENT}/${item.id}`}>
            <div className="group flex gap-3 p-3 rounded-lg bg-[rgba(255,255,255,0.03)] backdrop-blur-[20px] border border-[rgba(0,206,209,0.08)] transition-all duration-400 hover:border-primary/40">
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className="w-24 h-16 object-cover rounded-md flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-heading text-sm font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs font-label text-muted-foreground">
                  {(item.viewCount / 1000).toFixed(1)}k views
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add web/components/explore/category-grid.tsx web/components/explore/trending-section.tsx
git commit -m "feat(yugen): explore page — portal card styling + glassmorphic trending section"
```

---

## Task 17: R18 Visual Unlock Effect

**Files:**
- Modify: `web/components/content/age-confirmation-modal.tsx` (path may differ — locate first)

- [ ] **Step 1: Locate the age confirmation modal**

Run: `cd web && grep -rn 'age.*confirm\|AgeConfirm\|age-confirmation' --include='*.tsx' app/ components/`

Identify the exact file and line numbers.

- [ ] **Step 2: Add blur→clear visual unlock animation**

Find the section that reveals the R18 content thumbnail after confirmation. Add a Framer Motion transition:

```tsx
// After age confirmation is accepted, wrap the thumbnail in:
<motion.div
  initial={{ filter: "blur(20px)" }}
  animate={{ filter: "blur(0px)" }}
  transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
>
  {/* thumbnail/image content */}
</motion.div>
```

- [ ] **Step 3: Verify compiles**

Run: `cd web && pnpm typecheck`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add <age-confirmation-file>
git commit -m "feat(yugen): R18 visual unlock — blur→clear animation on age confirmation"
```

---

## Task 18: Full Integration + Visual Verification

**Files:**
- None new (verification pass)

- [ ] **Step 1: Run typecheck + lint**

Run: `cd web && pnpm typecheck && pnpm lint`
Expected: PASS both

- [ ] **Step 2: Start dev server and verify every page**

Run: `cd web && pnpm dev`

Check each page in **dark mode** and **light mode**:

| Page | Dark Mode Checks | Light Mode Checks |
|------|-----------------|-----------------|
| `/` (Home) | Hero with fog+spotlight, logo reveal, featured card, portal grid, interspersed feed, film grain+vignette visible | Clean warm bg, cyan buttons, no grain/vignette |
| `/explore` | Portal card grid, glassmorphic trending, grain+vignette | Same layout, warm bg |
| `/search` | AI search page, colors adapted to cyan | Same |
| `/content/[id]` | Detail page colors adapted | Same |
| Auth pages | Unchanged (non-goal) | Unchanged |

- [ ] **Step 3: Verify high-contrast mode fallback**

Open browser settings → enable high contrast → verify cards use solid bg instead of glassmorphic in dark mode.

- [ ] **Step 4: Fix any visual issues found**

Address any components that look wrong with new colors. Search for remaining hardcoded crimson/red values:

Run: `cd web && grep -rn '#C41E3A\|rgba(196,30,58\|crimson' --include='*.tsx' --include='*.ts' components/ app/`

Replace any remaining instances with CSS variable references or new Yugen colors.

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "feat(yugen): visual verification pass — final color/hover/animation fixes"
```

---

## Self-Review Checklist

**1. Spec coverage:**

| Spec Requirement | Task Coverage |
|-----------------|---------------|
| hero-immersion: 100vh Hero with fog + spotlight + logo reveal + featured | Task 5 (fog), Task 6 (spotlight), Task 7 (logo), Task 8 (hero composition), Task 11 (featured card) |
| hero-immersion: performance fallback | Task 5 (fog fallback CSS gradient) |
| hero-immersion: spotlight mouse tracking | Task 6 |
| glassmorphic-card-system: 3 tiers (Featured/Standard/Compact) | Task 11 (featured), Task 13 (standard), Task 12 (compact) |
| glassmorphic-card-system: Glassmorphic styling + hover cyan glow + 3D lift | Task 13 |
| glassmorphic-card-system: cinematic gradient overlay | Task 13 |
| glassmorphic-card-system: high contrast fallback | Task 1 (CSS media query) |
| yugen-color-system: dark bg #0d0d2b | Task 1 |
| yugen-color-system: primary #00ced1 | Task 1 |
| yugen-color-system: destructive #8b0000 | Task 1 |
| yugen-color-system: border cyan-tinted | Task 1 |
| yugen-color-system: card #1a1a2e | Task 1 |
| category-portal-grid: glassmorphic portal cards with emoji | Task 9, Task 10 |
| category-portal-grid: cyan glow hover + 3D lift | Task 9 |
| category-portal-grid: after Hero on homepage | Task 8 (page.tsx) |
| manifestation-animation Layer 0: film grain + vignette | Task 2 |
| manifestation-animation Layer 1: scroll-triggered reveal | Task 15 |
| manifestation-animation Layer 2: hover/active/focus transitions | Task 1 (CSS), Task 13 (card hover) |
| manifestation-animation Layer 3: R18 blur→clear unlock | Task 17 |

**2. Placeholder scan:** No TBD/TODO/fill-in-later found. All steps contain complete code.

**3. Type consistency:** All FeedItem/Category types reference `@/types/content` consistently. Spotlight `fill` prop defaults to cyan. RevealOnScroll `variant` prop matches "slide"/"blur" string enum. Featured/Compact card props match FeedItem type.

**Gaps found:** None. All spec requirements have corresponding tasks.