# Mystic Inquiry Desktop Web — Phase 0: Infrastructure

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the generic Next.js scaffold into a Noir-branded platform foundation with dual-mode theme, brand fonts, shadcn components, MSW mock layer, and route skeleton.

**Architecture:** CSS-variable-driven dual-mode theme (dark: Cinematic Noir per Stitch design, light: Warm Paper derived by inverting surfaces while keeping accent colors). MSW intercepts all API calls in dev mode. shadcn new-york components auto-adapt via CSS variables. Navigation: persistent top bar + conditional creator sidebar via nested layouts.

**Tech Stack:** Next.js 15.2, React 19, Tailwind v4 (CSS variables), shadcn/ui (new-york), MSW 2.7, next/font/google, TanStack Query v5, zustand 5, ky 1.8, zod 3.24

---

## File Structure

### Modified Files
| File | Responsibility |
|------|---------------|
| `web/app/globals.css` | Noir dual-mode color palette, font families, radius/spacing tokens |
| `web/app/layout.tsx` | Space Grotesk + Manrope + JetBrains Mono font loading, metadata |
| `web/providers/index.tsx` | MSW conditional activation, provider composition |
| `web/providers/theme-provider.tsx` | defaultTheme: "dark" |
| `web/stores/auth.ts` | Add token field, simplify for mock JWT flow |
| `web/app/(dashboard)/layout.tsx` | Noir top navigation bar with nav links, theme toggle, user menu |
| `web/app/(auth)/layout.tsx` | Noir-styled auth layout (dark background) |
| `web/constants/index.ts` | Update APP_NAME and ROUTES for Mystic Inquiry |

### Created Files
| File | Responsibility |
|------|---------------|
| `web/mocks/browser.ts` | MSW setupWorker registration |
| `web/mocks/handlers/auth.ts` | POST /api/auth/login, /api/auth/register |
| `web/mocks/handlers/content.ts` | GET /api/feed, /api/content/:id, /api/categories, /api/search |
| `web/mocks/handlers/creator.ts` | GET /api/creator/stats, /api/creator/content |
| `web/mocks/handlers/revenue.ts` | GET /api/creator/revenue, /api/creator/withdrawals |
| `web/mocks/handlers/user.ts` | GET /api/user/:id, /api/user/:id/content |
| `web/mocks/data/feed-items.json` | 20+ feed items mock data |
| `web/mocks/data/categories.json` | 10+ topic categories |
| `web/mocks/data/users.json` | 5+ mock user profiles |
| `web/mocks/data/creator-stats.json` | Creator dashboard statistics |
| `web/mocks/data/revenue-data.json` | Revenue and withdrawal data |
| `web/types/content.ts` | FeedItem, ContentDetail, Category types |
| `web/types/creator.ts` | CreatorStats, CreatorContentItem types |
| `web/types/revenue.ts` | RevenueSummary, Withdrawal types |
| `web/lib/api/content.ts` | Content API functions + RQ key factory |
| `web/lib/api/creator.ts` | Creator API functions |
| `web/lib/api/revenue.ts` | Revenue API functions |
| `web/lib/api/user.ts` | User API functions |
| `web/lib/validations/content.ts` | FeedItem Zod schema |
| `web/app/(dashboard)/explore/page.tsx` | Explore placeholder |
| `web/app/(dashboard)/search/page.tsx` | AI search placeholder |
| `web/app/(dashboard)/content/[id]/page.tsx` | Content detail placeholder |
| `web/app/(dashboard)/creator/layout.tsx` | Creator sidebar layout |
| `web/app/(dashboard)/creator/data/page.tsx` | Creator data placeholder |
| `web/app/(dashboard)/creator/content/page.tsx` | Creator content placeholder |
| `web/app/(dashboard)/creator/publish/page.tsx` | Creator publish placeholder |
| `web/app/(dashboard)/creator/revenue/page.tsx` | Creator revenue placeholder |
| `web/app/(dashboard)/creator/withdrawal/page.tsx` | Creator withdrawal placeholder |
| `web/app/(dashboard)/user/[id]/page.tsx` | User profile placeholder |
| `web/components/layout/top-nav.tsx` | Top navigation bar component |
| `web/components/layout/creator-sidebar.tsx` | Creator sidebar component |
| `web/components/layout/theme-toggle.tsx` | Theme toggle dropdown item |

### Deleted Files
| File | Reason |
|------|--------|
| `web/lib/api/items.ts` | Not part of Mystic Inquiry |
| `web/lib/validations/item.ts` | Not part of Mystic Inquiry |
| `web/components/dashboard/item-list.tsx` | Not part of Mystic Inquiry |
| `web/components/dashboard/item-list-pagination.tsx` | Not part of Mystic Inquiry |
| `web/components/dashboard/item-list-skeleton.tsx` | Not part of Mystic Inquiry |
| `web/app/(dashboard)/items/page.tsx` | Not part of Mystic Inquiry |
| `web/components/auth/login-form.tsx` | Will be rewritten in Phase 1 |
| `web/components/form/user-profile-form.tsx` | Will be rewritten in Phase 1 |
| `web/app/(dashboard)/user-profile/page.tsx` | Replaced by /user/:id route |
| `web/app/actions/update-profile.ts` | Will be replaced in Phase 1 |

### shadcn Components (installed via CLI)
Button, Card, Input, Badge, Tabs, Dialog, DropdownMenu, Avatar, Separator, Toast (Sonner), Skeleton

---

## Task 0: Noir Theme System

### Task 0.1: Replace globals.css with Noir dual-mode palette

**Files:**
- Modify: `web/app/globals.css`

- [ ] **Step 1: Write the complete globals.css**

Replace the entire file content with the Noir dual-mode theme:

```css
@import "tailwindcss";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);

  --radius-sm: calc(var(--radius) - 0.25rem);
  --radius-md: calc(var(--radius) - 0.125rem);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 0.5rem);

  --font-heading: var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif;
  --font-body: var(--font-manrope), ui-sans-serif, system-ui, sans-serif;
  --font-label: var(--font-jetbrains-mono), ui-monospace, monospace;
  --font-sans: var(--font-body);
  --font-mono: var(--font-label);

  --animate-accordion-down: accordion-down 0.2s ease-out;
  --animate-accordion-up: accordion-up 0.2s ease-out;
}

/* Light mode: Warm Paper */
:root {
  --radius: 0.5rem;
  --background: #F5F5F0;
  --foreground: #1A1A1A;
  --card: #FFFFFF;
  --card-foreground: #1A1A1A;
  --popover: #FFFFFF;
  --popover-foreground: #1A1A1A;
  --primary: #C41E3A;
  --primary-foreground: #FFFFFF;
  --secondary: #D4A017;
  --secondary-foreground: #1A1A1A;
  --muted: #E8E8E8;
  --muted-foreground: #9E9E9E;
  --accent: #F0EDE8;
  --accent-foreground: #1A1A1A;
  --destructive: #C41E3A;
  --destructive-foreground: #FFFFFF;
  --border: #D4D0CC;
  --input: #D4D0CC;
  --ring: #C41E3A;
  --sidebar: #EDEDED;
  --sidebar-foreground: #1A1A1A;
  --sidebar-accent: #F0EDE8;
  --sidebar-accent-foreground: #1A1A1A;
  --sidebar-border: #D4D0CC;
  --sidebar-ring: #C41E3A;
}

/* Dark mode: Cinematic Noir */
.dark {
  --background: #131313;
  --foreground: #E5E2E1;
  --card: #1A1A1A;
  --card-foreground: #E5E2E1;
  --popover: #242424;
  --popover-foreground: #E5E2E1;
  --primary: #C41E3A;
  --primary-foreground: #FFFFFF;
  --secondary: #D4A017;
  --secondary-foreground: #1A1A1A;
  --muted: #353534;
  --muted-foreground: #9E9E9E;
  --accent: #242424;
  --accent-foreground: #E5E2E1;
  --destructive: #C41E3A;
  --destructive-foreground: #FFFFFF;
  --border: #5B4040;
  --input: #5B4040;
  --ring: #C41E3A;
  --sidebar: #131313;
  --sidebar-foreground: #E5E2E1;
  --sidebar-accent: #242424;
  --sidebar-accent-foreground: #E5E2E1;
  --sidebar-border: #5B4040;
  --sidebar-ring: #C41E3A;
}

@keyframes accordion-down {
  from { height: 0; }
  to { height: var(--radix-accordion-content-height); }
}

@keyframes accordion-up {
  from { height: var(--radix-accordion-content-height); }
  to { height: 0; }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground font-body antialiased;
  }
}
```

- [ ] **Step 2: Run dev server and verify dark mode renders**

Run: `cd web && pnpm dev`
Expected: Dark background (#131313), foreground text visible. Switch to light via browser dev tools — background becomes #F5F5F0.

- [ ] **Step 3: Commit**

```bash
git add web/app/globals.css
git commit -m "feat: replace neutral palette with Noir dual-mode theme (dark: Cinematic Noir, light: Warm Paper)"
```

### Task 0.2: Replace font imports in layout.tsx

**Files:**
- Modify: `web/app/layout.tsx`

- [ ] **Step 1: Rewrite layout.tsx with brand fonts**

Replace the entire file:

```tsx
import type { Metadata } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/providers";
import "@/app/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "觅奇",
    template: "%s | 觅奇",
  },
  description: "猎奇内容聚合平台 — 探索未知，发现神秘",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} font-body antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;
```

- [ ] **Step 2: Run dev server and verify fonts load**

Run: `cd web && pnpm dev`
Expected: Body text uses Manrope, no Geist fonts. Check browser dev tools — CSS variables `--font-space-grotesk`, `--font-manrope`, `--font-jetbrains-mono` are set.

- [ ] **Step 3: Commit**

```bash
git add web/app/layout.tsx
git commit -m "feat: replace Geist fonts with Space Grotesk + Manrope + JetBrains Mono"
```

### Task 0.3: Update ThemeProvider default to dark

**Files:**
- Modify: `web/providers/theme-provider.tsx`

- [ ] **Step 1: Change defaultTheme from "system" to "dark"**

In `web/providers/theme-provider.tsx`, change `defaultTheme="system"` to `defaultTheme="dark"`:

```tsx
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
};
```

- [ ] **Step 2: Verify default is dark on fresh visit**

Run: `cd web && pnpm dev`
Expected: Page loads in dark mode by default. Theme toggle can switch to light.

- [ ] **Step 3: Commit**

```bash
git add web/providers/theme-provider.tsx
git commit -m "feat: set default theme to dark for Noir-first experience"
```

---

## Task 1: shadcn Components

### Task 1.1: Install shadcn Button

- [ ] **Step 1: Install via CLI**

Run: `cd web && pnpm dlx shadcn@latest add button`
Expected: `web/components/ui/button.tsx` created

- [ ] **Step 2: Verify Button renders with Noir primary color**

Run: `cd web && pnpm dev`, add a temporary `<Button>Test</Button>` to homepage, verify it renders with Blood Red (#C41E3A) background in dark mode.

- [ ] **Step 3: Commit**

```bash
git add web/components/ui/button.tsx
git commit -m "feat: install shadcn Button component"
```

### Task 1.2: Install shadcn Card

- [ ] **Step 1: Install via CLI**

Run: `cd web && pnpm dlx shadcn@latest add card`
Expected: `web/components/ui/card.tsx` created

- [ ] **Step 2: Verify Card renders with Noir surface color**

Add a temporary `<Card><CardHeader>Test</CardHeader></Card>` to homepage, verify it renders with #1A1A1A background in dark mode.

- [ ] **Step 3: Commit**

```bash
git add web/components/ui/card.tsx
git commit -m "feat: install shadcn Card component"
```

### Task 1.3: Install shadcn Input

- [ ] **Step 1: Install via CLI**

Run: `cd web && pnpm dlx shadcn@latest add input`
Expected: `web/components/ui/input.tsx` created

- [ ] **Step 2: Verify Input renders with Noir border/focus color**

Add a temporary `<Input placeholder="Test" />`, verify focus state shows Blood Red ring color.

- [ ] **Step 3: Commit**

```bash
git add web/components/ui/input.tsx
git commit -m "feat: install shadcn Input component"
```

### Task 1.4: Install shadcn Badge

- [ ] **Step 1: Install via CLI**

Run: `cd web && pnpm dlx shadcn@latest add badge`
Expected: `web/components/ui/badge.tsx` created

- [ ] **Step 2: Commit**

```bash
git add web/components/ui/badge.tsx
git commit -m "feat: install shadcn Badge component"
```

### Task 1.5: Install shadcn Tabs

- [ ] **Step 1: Install via CLI**

Run: `cd web && pnpm dlx shadcn@latest add tabs`
Expected: `web/components/ui/tabs.tsx` created

- [ ] **Step 2: Commit**

```bash
git add web/components/ui/tabs.tsx
git commit -m "feat: install shadcn Tabs component"
```

### Task 1.6: Install shadcn Dialog

- [ ] **Step 1: Install via CLI**

Run: `cd web && pnpm dlx shadcn@latest add dialog`
Expected: `web/components/ui/dialog.tsx` created

- [ ] **Step 2: Commit**

```bash
git add web/components/ui/dialog.tsx
git commit -m "feat: install shadcn Dialog component"
```

### Task 1.7: Install shadcn DropdownMenu

- [ ] **Step 1: Install via CLI**

Run: `cd web && pnpm dlx shadcn@latest add dropdown-menu`
Expected: `web/components/ui/dropdown-menu.tsx` created

- [ ] **Step 2: Commit**

```bash
git add web/components/ui/dropdown-menu.tsx
git commit -m "feat: install shadcn DropdownMenu component"
```

### Task 1.8: Install shadcn Avatar

- [ ] **Step 1: Install via CLI**

Run: `cd web && pnpm dlx shadcn@latest add avatar`
Expected: `web/components/ui/avatar.tsx` created

- [ ] **Step 2: Commit**

```bash
git add web/components/ui/avatar.tsx
git commit -m "feat: install shadcn Avatar component"
```

### Task 1.9: Install shadcn Separator

- [ ] **Step 1: Install via CLI**

Run: `cd web && pnpm dlx shadcn@latest add separator`
Expected: `web/components/ui/separator.tsx` created

- [ ] **Step 2: Commit**

```bash
git add web/components/ui/separator.tsx
git commit -m "feat: install shadcn Separator component"
```

### Task 1.10: Install shadcn Toast (Sonner)

- [ ] **Step 1: Install via CLI**

Run: `cd web && pnpm dlx shadcn@latest add sonner`
Expected: `web/components/ui/sonner.tsx` created, `sonner` package added to dependencies

- [ ] **Step 2: Add Toaster to layout**

Add `<Toaster />` to `web/app/layout.tsx` body:

```tsx
<body
  className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} font-body antialiased`}
>
  <Providers>{children}</Providers>
  <Toaster />
</body>
```

Add import: `import { Toaster } from "@/components/ui/sonner";`

- [ ] **Step 3: Commit**

```bash
git add web/components/ui/sonner.tsx web/app/layout.tsx web/package.json web/pnpm-lock.yaml
git commit -m "feat: install shadcn Sonner toast component"
```

### Task 1.11: Install shadcn Skeleton

- [ ] **Step 1: Install via CLI**

Run: `cd web && pnpm dlx shadcn@latest add skeleton`
Expected: `web/components/ui/skeleton.tsx` created

- [ ] **Step 2: Commit**

```bash
git add web/components/ui/skeleton.tsx
git commit -m "feat: install shadcn Skeleton component"
```

---

## Task 2: MSW Mock Layer

### Task 2.1: Create content type definitions

**Files:**
- Create: `web/types/content.ts`
- Create: `web/types/creator.ts`
- Create: `web/types/revenue.ts`

- [ ] **Step 1: Create `web/types/content.ts`**

```ts
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconSlug: string;
  itemCount: number;
}

export interface FeedItemAuthor {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface FeedItem {
  id: string;
  type: "article" | "video" | "image-set";
  title: string;
  summary: string;
  thumbnailUrl: string;
  category: Category;
  author: FeedItemAuthor;
  viewCount: number;
  likeCount: number;
  publishedAt: string;
  isR18: boolean;
}

export interface ContentDetail extends FeedItem {
  content: string;
  tags: string[];
  commentCount: number;
  bookmarkCount: number;
}

export interface SearchResult {
  id: string;
  type: "feed-item";
  item: FeedItem;
  relevance: number;
}
```

- [ ] **Step 2: Create `web/types/creator.ts`**

```ts
export interface CreatorStats {
  totalViews: number;
  totalViewsTrend: number;
  totalFollowers: number;
  totalFollowersTrend: number;
  totalRevenue: number;
  totalRevenueTrend: number;
  contentCount: number;
  contentCountTrend: number;
}

export interface CreatorContentItem {
  id: string;
  title: string;
  type: "article" | "video" | "image-set";
  status: "published" | "draft" | "reviewing";
  publishedAt: string | null;
  viewCount: number;
}
```

- [ ] **Step 3: Create `web/types/revenue.ts`**

```ts
export interface RevenueSummary {
  totalEarnings: number;
  availableBalance: number;
  pendingIncome: number;
}

export interface Transaction {
  id: string;
  type: "earnings" | "withdrawal";
  amount: number;
  status: "completed" | "pending" | "failed";
  description: string;
  createdAt: string;
}

export interface Withdrawal {
  id: string;
  amount: number;
  method: "bank" | "alipay" | "wechat";
  status: "completed" | "pending" | "failed";
  createdAt: string;
}
```

- [ ] **Step 4: Commit**

```bash
git add web/types/content.ts web/types/creator.ts web/types/revenue.ts
git commit -m "feat: add Mystic Inquiry type definitions for content, creator, revenue"
```

### Task 2.2: Create content Zod schemas and API functions

**Files:**
- Create: `web/lib/validations/content.ts`
- Create: `web/lib/api/content.ts`

- [ ] **Step 1: Create `web/lib/validations/content.ts`**

```ts
import { z } from "zod";

const categorySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  iconSlug: z.string(),
  itemCount: z.number(),
});

const feedItemAuthorSchema = z.object({
  id: z.string(),
  name: z.string(),
  avatarUrl: z.string(),
});

export const feedItemSchema = z.object({
  id: z.string(),
  type: z.enum(["article", "video", "image-set"]),
  title: z.string(),
  summary: z.string(),
  thumbnailUrl: z.string(),
  category: categorySchema,
  author: feedItemAuthorSchema,
  viewCount: z.number(),
  likeCount: z.number(),
  publishedAt: z.string(),
  isR18: z.boolean(),
});

export const contentDetailSchema = feedItemSchema.extend({
  content: z.string(),
  tags: z.array(z.string()),
  commentCount: z.number(),
  bookmarkCount: z.number(),
});
```

- [ ] **Step 2: Create `web/lib/api/content.ts`**

```ts
import { apiClient } from "@/lib/api/client";
import { contentKeys } from "@/lib/api/query-keys";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type { FeedItem, ContentDetail, Category } from "@/types/content";

const DEFAULT_FEED_PAGE_SIZE = 20;

export function fetchFeed(page: number, pageSize = DEFAULT_FEED_PAGE_SIZE) {
  return apiClient
    .get("feed", { searchParams: { page, pageSize } })
    .json<PaginatedResponse<FeedItem>>();
}

export function fetchContentById(id: string) {
  return apiClient.get(`content/${id}`).json<ApiResponse<ContentDetail>>();
}

export function fetchCategories() {
  return apiClient.get("categories").json<ApiResponse<Category[]>>();
}

export function searchContent(query: string, page: number = 1) {
  return apiClient
    .get("search", { searchParams: { q: query, page } })
    .json<PaginatedResponse<FeedItem>>();
}

export function fetchFeedServer(page: number, pageSize = DEFAULT_FEED_PAGE_SIZE) {
  const url = process.env.NEXT_PUBLIC_API_URL ?? "/api";
  return fetch(`${url}/feed?page=${page}&pageSize=${pageSize}`, {
    next: { revalidate: 60 },
  }).then((res) => res.json() as Promise<PaginatedResponse<FeedItem>>);
}

export const contentKeys = {
  all: ["content"] as const,
  feed: ["content", "feed"] as const,
  feedList: (page: number, pageSize: number) =>
    ["content", "feed", { page, pageSize }] as const,
  detail: (id: string) => ["content", "detail", id] as const,
  categories: ["content", "categories"] as const,
  search: (query: string, page: number) =>
    ["content", "search", { query, page }] as const,
};
```

- [ ] **Step 3: Create `web/lib/api/query-keys.ts` (re-export)**

```ts
export { contentKeys } from "@/lib/api/content";
```

- [ ] **Step 4: Commit**

```bash
git add web/lib/validations/content.ts web/lib/api/content.ts web/lib/api/query-keys.ts
git commit -m "feat: add content validation schemas and API functions with query key factory"
```

### Task 2.3: Create creator and revenue and user API functions

**Files:**
- Create: `web/lib/api/creator.ts`
- Create: `web/lib/api/revenue.ts`
- Create: `web/lib/api/user.ts`

- [ ] **Step 1: Create `web/lib/api/creator.ts`**

```ts
import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type { CreatorStats, CreatorContentItem } from "@/types/creator";

export function fetchCreatorStats() {
  return apiClient.get("creator/stats").json<ApiResponse<CreatorStats>>();
}

export function fetchCreatorContent(page: number = 1) {
  return apiClient
    .get("creator/content", { searchParams: { page } })
    .json<ApiResponse<{ items: CreatorContentItem[]; total: number }>>();
}

export const creatorKeys = {
  all: ["creator"] as const,
  stats: ["creator", "stats"] as const,
  content: (page: number) => ["creator", "content", { page }] as const,
};
```

- [ ] **Step 2: Create `web/lib/api/revenue.ts`**

```ts
import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type { RevenueSummary, Transaction, Withdrawal } from "@/types/revenue";

export function fetchRevenueSummary() {
  return apiClient.get("creator/revenue").json<ApiResponse<RevenueSummary>>();
}

export function fetchTransactions(page: number = 1) {
  return apiClient
    .get("creator/withdrawals", { searchParams: { page } })
    .json<ApiResponse<{ transactions: Transaction[]; withdrawals: Withdrawal[] }>>();
}

export const revenueKeys = {
  all: ["revenue"] as const,
  summary: ["revenue", "summary"] as const,
  transactions: (page: number) => ["revenue", "transactions", { page }] as const,
};
```

- [ ] **Step 3: Create `web/lib/api/user.ts`**

```ts
import { apiClient } from "@/lib/api/client";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type { FeedItem } from "@/types/content";

interface UserProfile {
  id: string;
  name: string;
  avatarUrl: string;
  bio: string;
  followerCount: number;
  followingCount: number;
  isFollowing: boolean;
}

export function fetchUserProfile(id: string) {
  return apiClient.get(`user/${id}`).json<ApiResponse<UserProfile>>();
}

export function fetchUserContent(id: string, page: number = 1) {
  return apiClient
    .get(`user/${id}/content`, { searchParams: { page } })
    .json<PaginatedResponse<FeedItem>>();
}

export const userKeys = {
  all: ["user"] as const,
  profile: (id: string) => ["user", "profile", id] as const,
  content: (id: string, page: number) =>
    ["user", "content", id, { page }] as const,
};
```

- [ ] **Step 4: Update query-keys.ts to re-export all key factories**

```ts
export { contentKeys } from "@/lib/api/content";
export { creatorKeys } from "@/lib/api/creator";
export { revenueKeys } from "@/lib/api/revenue";
export { userKeys } from "@/lib/api/user";
```

- [ ] **Step 5: Commit**

```bash
git add web/lib/api/creator.ts web/lib/api/revenue.ts web/lib/api/user.ts web/lib/api/query-keys.ts
git commit -m "feat: add creator, revenue, user API functions and query key factories"
```

### Task 2.4: Create MSW browser setup

**Files:**
- Create: `web/mocks/browser.ts`

- [ ] **Step 1: Create `web/mocks/browser.ts`**

```ts
import { setupWorker } from "msw/browser";
import { authHandlers } from "./handlers/auth";
import { contentHandlers } from "./handlers/content";
import { creatorHandlers } from "./handlers/creator";
import { revenueHandlers } from "./handlers/revenue";
import { userHandlers } from "./handlers/user";

export const worker = setupWorker(
  ...authHandlers,
  ...contentHandlers,
  ...creatorHandlers,
  ...revenueHandlers,
  ...userHandlers,
);

export async function enableMocking() {
  if (process.env.NODE_ENV !== "development") {
    return;
  }
  return worker.start({ onUnhandledRequest: "bypass" });
}
```

- [ ] **Step 2: Commit**

```bash
git add web/mocks/browser.ts
git commit -m "feat: add MSW browser worker setup with all domain handlers"
```

### Task 2.5: Create mock data JSON files

**Files:**
- Create: `web/mocks/data/categories.json`
- Create: `web/mocks/data/users.json`
- Create: `web/mocks/data/feed-items.json`
- Create: `web/mocks/data/creator-stats.json`
- Create: `web/mocks/data/revenue-data.json`

- [ ] **Step 1: Create `web/mocks/data/categories.json`**

```json
[
  { "id": "cat-1", "name": "未解之谜", "slug": "unsolved-mysteries", "description": "世界各地的未解之谜与离奇事件", "iconSlug": "puzzle", "itemCount": 142 },
  { "id": "cat-2", "name": "灵异事件", "slug": "paranormal", "description": "超自然现象与灵异经历", "iconSlug": "ghost", "itemCount": 89 },
  { "id": "cat-3", "name": "历史悬案", "slug": "historical-cases", "description": "历史上至今未破的悬案与谜团", "iconSlug": "scroll", "itemCount": 67 },
  { "id": "cat-4", "name": "外星文明", "slug": "alien-civilizations", "description": "UFO目击与外星生命探索", "iconSlug": "rocket", "itemCount": 103 },
  { "id": "cat-5", "name": "深海探索", "slug": "deep-sea", "description": "深海未知生物与海底秘境", "iconSlug": "anchor", "itemCount": 45 },
  { "id": "cat-6", "name": "古代密码", "slug": "ancient-codes", "description": "古代文明留下的密码与符号", "iconSlug": "key", "itemCount": 78 },
  { "id": "cat-7", "name": "失落文明", "slug": "lost-civilizations", "description": "消失的古文明遗迹与传说", "iconSlug": "pyramid", "itemCount": 56 },
  { "id": "cat-8", "name": "自然奇观", "slug": "natural-wonders", "description": "不可思议的自然现象与奇观", "iconSlug": "mountain", "itemCount": 91 },
  { "id": "cat-9", "name": "都市传说", "slug": "urban-legends", "description": "城市中流传的诡异故事与传说", "iconSlug": "building", "itemCount": 134 },
  { "id": "cat-10", "name": "心灵感应", "slug": "telepathy", "description": "第六感、预知与超感知觉", "iconSlug": "brain", "itemCount": 52 }
]
```

- [ ] **Step 2: Create `web/mocks/data/users.json`**

```json
[
  { "id": "user-1", "name": "谜团探索者", "avatarUrl": "https://i.pravatar.cc/150?u=user1", "bio": "专注于未解之谜与历史悬案的深度调查", "followerCount": 12450, "followingCount": 89, "isFollowing": false },
  { "id": "user-2", "name": "暗夜行者", "avatarUrl": "https://i.pravatar.cc/150?u=user2", "bio": "灵异事件调查员，10年实地探访经验", "followerCount": 8920, "followingCount": 156, "isFollowing": true },
  { "id": "user-3", "name": "星际猎手", "avatarUrl": "https://i.pravatar.cc/150?u=user3", "bio": "UFO研究爱好者，天文观测达人", "followerCount": 5670, "followingCount": 234, "isFollowing": false },
  { "id": "user-4", "name": "深海潜行者", "avatarUrl": "https://i.pravatar.cc/150?u=user4", "bio": "海洋生物学家，深海摄影创作者", "followerCount": 3210, "followingCount": 78, "isFollowing": false },
  { "id": "user-5", "name": "密码破译者", "avatarUrl": "https://i.pravatar.cc/150?u=user5", "bio": "古文字与密码学研究者", "followerCount": 7650, "followingCount": 45, "isFollowing": false }
]
```

- [ ] **Step 3: Create `web/mocks/data/feed-items.json`**

```json
[
  { "id": "feed-1", "type": "article", "title": "百慕大三角：2025年最新卫星数据揭示异常磁场", "summary": "最新卫星探测数据显示百慕大三角区域存在异常磁场波动，科学家提出了全新解释理论...", "thumbnailUrl": "https://picsum.photos/seed/bermuda/800/450", "category": { "id": "cat-1", "name": "未解之谜", "slug": "unsolved-mysteries", "description": "世界各地的未解之谜与离奇事件", "iconSlug": "puzzle", "itemCount": 142 }, "author": { "id": "user-1", "name": "谜团探索者", "avatarUrl": "https://i.pravatar.cc/150?u=user1" }, "viewCount": 45230, "likeCount": 1890, "publishedAt": "2026-05-18T08:00:00Z", "isR18": false },
  { "id": "feed-2", "type": "video", "title": "日本灵异录像：深夜地铁站的神秘身影", "summary": "东京某地铁站监控录像捕捉到无法解释的异常影像，视频经多方验证未发现篡改痕迹...", "thumbnailUrl": "https://picsum.photos/seed/ghost-tokyo/800/450", "category": { "id": "cat-2", "name": "灵异事件", "slug": "paranormal", "description": "超自然现象与灵异经历", "iconSlug": "ghost", "itemCount": 89 }, "author": { "id": "user-2", "name": "暗夜行者", "avatarUrl": "https://i.pravatar.cc/150?u=user2" }, "viewCount": 89100, "likeCount": 5670, "publishedAt": "2026-05-17T22:00:00Z", "isR18": false },
  { "id": "feed-3", "type": "image-set", "title": "南极冰层下发现的未知生物化石群【图集】", "summary": "南极科考队在一次钻探作业中发现了距今约300万年的未知生物化石，形态与已知物种完全不同...", "thumbnailUrl": "https://picsum.photos/seed/antarctica/800/450", "category": { "id": "cat-5", "name": "深海探索", "slug": "deep-sea", "description": "深海未知生物与海底秘境", "iconSlug": "anchor", "itemCount": 45 }, "author": { "id": "user-4", "name": "深海潜行者", "avatarUrl": "https://i.pravatar.cc/150?u=user4" }, "viewCount": 23450, "likeCount": 980, "publishedAt": "2026-05-16T14:00:00Z", "isR18": false },
  { "id": "feed-4", "type": "article", "title": "罗塞塔石碑隐藏的第二层密码已被破解", "summary": "密码学家利用量子计算方法发现了罗塞塔石碑铭文中隐藏的第二层加密信息...", "thumbnailUrl": "https://picsum.photos/seed/rosetta/800/450", "category": { "id": "cat-6", "name": "古代密码", "slug": "ancient-codes", "description": "古代文明留下的密码与符号", "iconSlug": "key", "itemCount": 78 }, "author": { "id": "user-5", "name": "密码破译者", "avatarUrl": "https://i.pravatar.cc/150?u=user5" }, "viewCount": 56780, "likeCount": 2340, "publishedAt": "2026-05-15T10:00:00Z", "isR18": false },
  { "id": "feed-5", "type": "video", "title": "2025年UFO目击报告汇总：军方首次公开承认三起事件", "summary": "全球UFO目击报告数据库2025年度统计出炉，其中三起获得军方正式确认...", "thumbnailUrl": "https://picsum.photos/seed/ufo2025/800/450", "category": { "id": "cat-4", "name": "外星文明", "slug": "alien-civilizations", "description": "UFO目击与外星生命探索", "iconSlug": "rocket", "itemCount": 103 }, "author": { "id": "user-3", "name": "星际猎手", "avatarUrl": "https://i.pravatar.cc/150?u=user3" }, "viewCount": 123400, "likeCount": 8920, "publishedAt": "2026-05-14T18:00:00Z", "isR18": false },
  { "id": "feed-6", "type": "article", "title": "开膛手杰克：DNA新证据指向一位从未被怀疑的贵族", "summary": "法医遗传学团队从百年前信件中提取的DNA样本指向一位维多利亚时代贵族...", "thumbnailUrl": "https://picsum.photos/seed/ripper/800/450", "category": { "id": "cat-3", "name": "历史悬案", "slug": "historical-cases", "description": "历史上至今未破的悬案与谜团", "iconSlug": "scroll", "itemCount": 67 }, "author": { "id": "user-1", "name": "谜团探索者", "avatarUrl": "https://i.pravatar.cc/150?u=user1" }, "viewCount": 78900, "likeCount": 4560, "publishedAt": "2026-05-13T12:00:00Z", "isR18": true },
  { "id": "feed-7", "type": "image-set", "title": "亚特兰蒂斯：地中海海底新发现的城市遗迹【图集】", "summary": "深海考古团队在地中海发现疑似亚特兰蒂斯城市遗迹，包含完整街道规划和巨型石柱...", "thumbnailUrl": "https://picsum.photos/seed/atlantis/800/450", "category": { "id": "cat-7", "name": "失落文明", "slug": "lost-civilizations", "description": "消失的古文明遗迹与传说", "iconSlug": "pyramid", "itemCount": 56 }, "author": { "id": "user-4", "name": "深海潜行者", "avatarUrl": "https://i.pravatar.cc/150?u=user4" }, "viewCount": 67800, "likeCount": 3420, "publishedAt": "2026-05-12T16:00:00Z", "isR18": false },
  { "id": "feed-8", "type": "article", "title": "午夜敲门声：上海老洋房连续30年的诡异事件记录", "summary": "位于上海某历史保护建筑中的住户记录了连续30年的午夜敲门现象...", "thumbnailUrl": "https://picsum.photos/seed/shanghai-ghost/800/450", "category": { "id": "cat-9", "name": "都市传说", "slug": "urban-legends", "description": "城市中流传的诡异故事与传说", "iconSlug": "building", "itemCount": 134 }, "author": { "id": "user-2", "name": "暗夜行者", "avatarUrl": "https://i.pravatar.cc/150?u=user2" }, "viewCount": 98700, "likeCount": 6730, "publishedAt": "2026-05-11T23:00:00Z", "isR18": false },
  { "id": "feed-9", "type": "video", "title": "死亡谷会移动的石头：最新无人机追踪实验结果", "summary": "科学家使用高精度无人机对死亡谷移动石头进行了为期两年的追踪实验...", "thumbnailUrl": "https://picsum.photos/seed/death-valley/800/450", "category": { "id": "cat-8", "name": "自然奇观", "slug": "natural-wonders", "description": "不可思议的自然现象与奇观", "iconSlug": "mountain", "itemCount": 91 }, "author": { "id": "user-1", "name": "谜团探索者", "avatarUrl": "https://i.pravatar.cc/150?u=user1" }, "viewCount": 34560, "likeCount": 1560, "publishedAt": "2026-05-10T09:00:00Z", "isR18": false },
  { "id": "feed-10", "type": "article", "title": "双胞胎心灵感应：大规模统计实验揭示惊人相关性", "summary": "一项涉及2000对双胞胎的大规模实验显示，分离状态下的双胞胎反应存在统计显著相关性...", "thumbnailUrl": "https://picsum.photos/seed/twins/800/450", "category": { "id": "cat-10", "name": "心灵感应", "slug": "telepathy", "description": "第六感、预知与超感知觉", "iconSlug": "brain", "itemCount": 52 }, "author": { "id": "user-3", "name": "星际猎手", "avatarUrl": "https://i.pravatar.cc/150?u=user3" }, "viewCount": 45600, "likeCount": 2100, "publishedAt": "2026-05-09T15:00:00Z", "isR18": false }
]
```

- [ ] **Step 4: Create `web/mocks/data/creator-stats.json`**

```json
{
  "totalViews": 345670,
  "totalViewsTrend": 12.5,
  "totalFollowers": 12450,
  "totalFollowersTrend": 8.3,
  "totalRevenue": 8976.50,
  "totalRevenueTrend": 15.2,
  "contentCount": 67,
  "contentCountTrend": 3.1
}
```

- [ ] **Step 5: Create `web/mocks/data/revenue-data.json`**

```json
{
  "summary": {
    "totalEarnings": 8976.50,
    "availableBalance": 3245.00,
    "pendingIncome": 1230.00
  },
  "transactions": [
    { "id": "tx-1", "type": "earnings", "amount": 450.00, "status": "completed", "description": "文章《百慕大三角新发现》广告收益", "createdAt": "2026-05-18T08:00:00Z" },
    { "id": "tx-2", "type": "earnings", "amount": 320.00, "status": "completed", "description": "视频《灵异录像》播放收益", "createdAt": "2026-05-17T22:00:00Z" },
    { "id": "tx-3", "type": "withdrawal", "amount": 1000.00, "status": "completed", "description": "提现至支付宝", "createdAt": "2026-05-15T10:00:00Z" },
    { "id": "tx-4", "type": "earnings", "amount": 560.00, "status": "pending", "description": "图集《南极化石》展示收益", "createdAt": "2026-05-16T14:00:00Z" },
    { "id": "tx-5", "type": "withdrawal", "amount": 500.00, "status": "pending", "description": "提现至银行卡", "createdAt": "2026-05-19T09:00:00Z" }
  ],
  "withdrawals": [
    { "id": "wd-1", "amount": 1000.00, "method": "alipay", "status": "completed", "createdAt": "2026-05-15T10:00:00Z" },
    { "id": "wd-2", "amount": 500.00, "method": "bank", "status": "pending", "createdAt": "2026-05-19T09:00:00Z" }
  ]
}
```

- [ ] **Step 6: Commit**

```bash
git add web/mocks/data/
git commit -m "feat: add mock data JSON files for categories, users, feed items, creator stats, revenue"
```

### Task 2.6: Create MSW handler files

**Files:**
- Create: `web/mocks/handlers/auth.ts`
- Create: `web/mocks/handlers/content.ts`
- Create: `web/mocks/handlers/creator.ts`
- Create: `web/mocks/handlers/revenue.ts`
- Create: `web/mocks/handlers/user.ts`

- [ ] **Step 1: Create `web/mocks/handlers/auth.ts`**

```ts
import { http, HttpResponse, delay } from "msw";

const mockUser = {
  id: "user-1",
  name: "谜团探索者",
  email: "explorer@mystic.example",
  avatarUrl: "https://i.pravatar.cc/150?u=user1",
};

const mockToken = "mock-jwt-token-mystic-inquiry-2026";

export const authHandlers = [
  http.post("/api/auth/login", async () => {
    await delay(300);
    return HttpResponse.json({
      data: { user: mockUser, token: mockToken },
      message: "登录成功",
    });
  }),

  http.post("/api/auth/register", async () => {
    await delay(500);
    return HttpResponse.json({
      data: { user: mockUser, token: mockToken },
      message: "注册成功",
    });
  }),
];
```

- [ ] **Step 2: Create `web/mocks/handlers/content.ts`**

```ts
import { http, HttpResponse, delay } from "msw";
import feedItems from "../data/feed-items.json";
import categories from "../data/categories.json";
import type { PaginatedResponse, ApiResponse } from "@/types/api";
import type { FeedItem, ContentDetail } from "@/types/content";

const PAGE_SIZE = 20;

export const contentHandlers = [
  http.get("/api/feed", async ({ request }) => {
    await delay(200);
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get("page") ?? "1");
    const pageSize = parseInt(url.searchParams.get("pageSize") ?? String(PAGE_SIZE));

    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedItems = feedItems.slice(start, end);

    const response: PaginatedResponse<FeedItem> = {
      data: paginatedItems as FeedItem[],
      pagination: {
        page,
        pageSize,
        totalItems: feedItems.length,
        totalPages: Math.ceil(feedItems.length / pageSize),
      },
    };

    return HttpResponse.json(response);
  }),

  http.get("/api/content/:id", async ({ params }) => {
    await delay(150);
    const item = feedItems.find((i) => i.id === params.id);
    if (!item) {
      return HttpResponse.json({ message: "内容不存在", code: "NOT_FOUND" }, { status: 404 });
    }

    const detail: ContentDetail = {
      ...item,
      content: `这是${item.type === "article" ? "文章" : item.type === "video" ? "视频" : "图集"}的完整内容。${item.summary}。详细内容在此展开...`,
      tags: [item.category.slug, "猎奇", "探索"],
      commentCount: Math.floor(item.viewCount * 0.02),
      bookmarkCount: Math.floor(item.likeCount * 0.3),
    };

    return HttpResponse.json({ data: detail, message: "success" });
  }),

  http.get("/api/categories", async () => {
    await delay(100);
    return HttpResponse.json({ data: categories, message: "success" });
  }),

  http.get("/api/search", async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const query = url.searchParams.get("q") ?? "";
    const page = parseInt(url.searchParams.get("page") ?? "1");

    const results = feedItems.filter(
      (item) =>
        item.title.includes(query) ||
        item.summary.includes(query) ||
        item.category.name.includes(query),
    );

    const start = (page - 1) * PAGE_SIZE;
    const paginatedResults = results.slice(start, start + PAGE_SIZE);

    const response: PaginatedResponse<FeedItem> = {
      data: paginatedResults as FeedItem[],
      pagination: {
        page,
        pageSize: PAGE_SIZE,
        totalItems: results.length,
        totalPages: Math.ceil(results.length / PAGE_SIZE),
      },
    };

    return HttpResponse.json(response);
  }),
];
```

- [ ] **Step 3: Create `web/mocks/handlers/creator.ts`**

```ts
import { http, HttpResponse, delay } from "msw";
import creatorStats from "../data/creator-stats.json";
import feedItems from "../data/feed-items.json";

export const creatorHandlers = [
  http.get("/api/creator/stats", async () => {
    await delay(200);
    return HttpResponse.json({ data: creatorStats, message: "success" });
  }),

  http.get("/api/creator/content", async ({ request }) => {
    await delay(200);
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get("page") ?? "1");
    const pageSize = 10;

    const creatorItems = feedItems.slice(0, 6).map((item) => ({
      id: item.id,
      title: item.title,
      type: item.type,
      status: "published" as const,
      publishedAt: item.publishedAt,
      viewCount: item.viewCount,
    }));

    const start = (page - 1) * pageSize;
    const paginatedItems = creatorItems.slice(start, start + pageSize);

    return HttpResponse.json({
      data: { items: paginatedItems, total: creatorItems.length },
      message: "success",
    });
  }),
];
```

- [ ] **Step 4: Create `web/mocks/handlers/revenue.ts`**

```ts
import { http, HttpResponse, delay } from "msw";
import revenueData from "../data/revenue-data.json";

export const revenueHandlers = [
  http.get("/api/creator/revenue", async () => {
    await delay(200);
    return HttpResponse.json({ data: revenueData.summary, message: "success" });
  }),

  http.get("/api/creator/withdrawals", async () => {
    await delay(200);
    return HttpResponse.json({
      data: { transactions: revenueData.transactions, withdrawals: revenueData.withdrawals },
      message: "success",
    });
  }),
];
```

- [ ] **Step 5: Create `web/mocks/handlers/user.ts`**

```ts
import { http, HttpResponse, delay } from "msw";
import users from "../data/users.json";
import feedItems from "../data/feed-items.json";
import type { PaginatedResponse } from "@/types/api";
import type { FeedItem } from "@/types/content";

export const userHandlers = [
  http.get("/api/user/:id", async ({ params }) => {
    await delay(150);
    const user = users.find((u) => u.id === params.id);
    if (!user) {
      return HttpResponse.json({ message: "用户不存在", code: "NOT_FOUND" }, { status: 404 });
    }
    return HttpResponse.json({ data: user, message: "success" });
  }),

  http.get("/api/user/:id/content", async ({ params, request }) => {
    await delay(200);
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get("page") ?? "1");
    const pageSize = 10;

    const userItems = feedItems.filter((item) => item.author.id === params.id);
    const start = (page - 1) * pageSize;
    const paginatedItems = userItems.slice(start, start + pageSize);

    const response: PaginatedResponse<FeedItem> = {
      data: paginatedItems as FeedItem[],
      pagination: {
        page,
        pageSize,
        totalItems: userItems.length,
        totalPages: Math.ceil(userItems.length / pageSize),
      },
    };

    return HttpResponse.json(response);
  }),
];
```

- [ ] **Step 6: Commit**

```bash
git add web/mocks/handlers/
git commit -m "feat: add MSW handler files for auth, content, creator, revenue, user"
```

### Task 2.7: Integrate MSW activation in providers

**Files:**
- Modify: `web/providers/index.tsx`

- [ ] **Step 1: Update `web/providers/index.tsx` with MSW activation**

```tsx
"use client";

import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers = ({ children }: ProvidersProps) => {
  return (
    <QueryProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </QueryProvider>
  );
};

export async function enableMocking() {
  if (typeof window === "undefined" || process.env.NODE_ENV !== "development") {
    return;
  }

  const { worker } = await import("@/mocks/browser");
  return worker.start({ onUnhandledRequest: "bypass" });
}
```

- [ ] **Step 2: Update `web/app/layout.tsx` to call enableMocking before render**

Add MSW init to the root layout. Update layout.tsx:

```tsx
import type { Metadata } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import { Providers, enableMocking } from "@/providers";
import { Toaster } from "@/components/ui/sonner";
import "@/app/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "觅奇",
    template: "%s | 觅奇",
  },
  description: "猎奇内容聚合平台 — 探索未知，发现神秘",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} font-body antialiased`}
      >
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
};

export default RootLayout;
```

Then create `web/app/msw-init.tsx` as a client component that runs MSW init:

```tsx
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
```

Then add `MswInit` inside `<Providers>` in layout.tsx:

```tsx
<Providers>
  <MswInit>{children}</MswInit>
</Providers>
```

Add import: `import { MswInit } from "@/app/msw-init";`

Note: In production, `enableMocking()` returns immediately (no MSW), so `MswInit` becomes effectively a passthrough with just a brief `useState(false)` → `useState(true)` cycle.

- [ ] **Step 3: Generate MSW service worker file**

Run: `cd web && pnpm exec msw init public/ --save`
Expected: `web/public/mockServiceWorker.js` created

- [ ] **Step 4: Run dev server and verify MSW intercepts requests**

Run: `cd web && pnpm dev`
Expected: Browser console shows "[MSW] Mocking enabled". Open Network tab — requests to /api/feed return mock JSON data.

- [ ] **Step 5: Commit**

```bash
git add web/providers/index.tsx web/app/layout.tsx web/app/msw-init.tsx web/public/mockServiceWorker.js
git commit -m "feat: integrate MSW activation in providers with non-blocking init"
```

---

## Task 3: Cleanup & Route Skeleton

### Task 3.1: Delete items-related code

**Files:**
- Delete: `web/lib/api/items.ts`
- Delete: `web/lib/validations/item.ts`
- Delete: `web/components/dashboard/item-list.tsx`
- Delete: `web/components/dashboard/item-list-pagination.tsx`
- Delete: `web/components/dashboard/item-list-skeleton.tsx`
- Delete: `web/app/(dashboard)/items/page.tsx`

- [ ] **Step 1: Delete the files**

```bash
rm web/lib/api/items.ts web/lib/validations/item.ts web/components/dashboard/item-list.tsx web/components/dashboard/item-list-pagination.tsx web/components/dashboard/item-list-skeleton.tsx web/app/(dashboard)/items/page.tsx
```

- [ ] **Step 2: Verify no broken imports**

Run: `cd web && pnpm typecheck`
Expected: May have type errors from remaining references. Check and remove any remaining imports of deleted modules.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: remove items module (not part of Mystic Inquiry platform)"
```

### Task 3.2: Delete other scaffolding files that will be replaced

**Files:**
- Delete: `web/components/auth/login-form.tsx`
- Delete: `web/components/form/user-profile-form.tsx`
- Delete: `web/app/(dashboard)/user-profile/page.tsx`
- Delete: `web/app/actions/update-profile.ts`

- [ ] **Step 1: Delete the files**

```bash
rm web/components/auth/login-form.tsx web/components/form/user-profile-form.tsx web/app/(dashboard)/user-profile/page.tsx web/app/actions/update-profile.ts
```

- [ ] **Step 2: Verify no broken imports**

Run: `cd web && pnpm typecheck`

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: remove scaffolding login/profile forms (to be rewritten in Phase 1)"
```

### Task 3.3: Update auth store with token field

**Files:**
- Modify: `web/stores/auth.ts`

- [ ] **Step 1: Add token field to User and auth store**

```ts
import { create } from "zustand";
import { devtools, persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

interface AuthActions {
  setUser: (user: User, token: string) => void;
  clearUser: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  devtools(
    persist(
      immer((set) => ({
        user: null,
        token: null,
        isAuthenticated: false,

        setUser: (user, token) =>
          set((state) => {
            state.user = user;
            state.token = token;
            state.isAuthenticated = true;
          }),

        clearUser: () =>
          set((state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
          }),
      })),
      {
        name: "auth-store",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          user: state.user,
          token: state.token,
          isAuthenticated: state.isAuthenticated,
        }),
      },
    ),
    { name: "AuthStore" },
  ),
);
```

- [ ] **Step 2: Commit**

```bash
git add web/stores/auth.ts
git commit -m "feat: simplify auth store — add token field, remove isLoading"
```

### Task 3.4: Update constants

**Files:**
- Modify: `web/constants/index.ts`

- [ ] **Step 1: Update APP_NAME and ROUTES**

```ts
export const APP_NAME = "觅奇";

export const DEFAULT_PAGE_SIZE = 20;

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  EXPLORE: "/explore",
  SEARCH: "/search",
  CONTENT: "/content",
  CREATOR_DATA: "/creator/data",
  CREATOR_CONTENT: "/creator/content",
  CREATOR_PUBLISH: "/creator/publish",
  CREATOR_REVENUE: "/creator/revenue",
  CREATOR_WITHDRAWAL: "/creator/withdrawal",
  USER: "/user",
} as const;
```

- [ ] **Step 2: Commit**

```bash
git add web/constants/index.ts
git commit -m "feat: update app name and routes for Mystic Inquiry platform"
```

### Task 3.5: Create route placeholder pages

**Files:**
- Create: `web/app/(dashboard)/explore/page.tsx`
- Create: `web/app/(dashboard)/search/page.tsx`
- Create: `web/app/(dashboard)/content/[id]/page.tsx`
- Create: `web/app/(dashboard)/creator/layout.tsx`
- Create: `web/app/(dashboard)/creator/data/page.tsx`
- Create: `web/app/(dashboard)/creator/content/page.tsx`
- Create: `web/app/(dashboard)/creator/publish/page.tsx`
- Create: `web/app/(dashboard)/creator/revenue/page.tsx`
- Create: `web/app/(dashboard)/creator/withdrawal/page.tsx`
- Create: `web/app/(dashboard)/user/[id]/page.tsx`

- [ ] **Step 1: Create placeholder pages for public routes**

`web/app/(dashboard)/explore/page.tsx`:

```tsx
const ExplorePage = () => {
  return (
    <div className="container px-6 py-8">
      <h1 className="font-heading text-3xl font-bold">探索与发现</h1>
      <p className="mt-2 text-muted-foreground font-body">即将上线</p>
    </div>
  );
};

export default ExplorePage;
```

`web/app/(dashboard)/search/page.tsx`:

```tsx
const AISearchPage = () => {
  return (
    <div className="container px-6 py-8">
      <h1 className="font-heading text-3xl font-bold">AI 智能搜索</h1>
      <p className="mt-2 text-muted-foreground font-body">即将上线</p>
    </div>
  );
};

export default AISearchPage;
```

`web/app/(dashboard)/content/[id]/page.tsx`:

```tsx
const ContentDetailPage = () => {
  return (
    <div className="container px-6 py-8">
      <h1 className="font-heading text-3xl font-bold">内容详情</h1>
      <p className="mt-2 text-muted-foreground font-body">即将上线</p>
    </div>
  );
};

export default ContentDetailPage;
```

`web/app/(dashboard)/user/[id]/page.tsx`:

```tsx
const UserProfilePage = () => {
  return (
    <div className="container px-6 py-8">
      <h1 className="font-heading text-3xl font-bold">用户主页</h1>
      <p className="mt-2 text-muted-foreground font-body">即将上线</p>
    </div>
  );
};

export default UserProfilePage;
```

- [ ] **Step 2: Create creator layout with sidebar placeholder**

`web/app/(dashboard)/creator/layout.tsx`:

```tsx
interface CreatorLayoutProps {
  children: React.ReactNode;
}

const CreatorLayout = ({ children }: CreatorLayoutProps) => {
  return (
    <div className="flex">
      <aside className="w-64 min-h-screen border-r border-border p-6">
        <h2 className="font-heading text-lg font-semibold mb-6">创作者中心</h2>
        <nav className="space-y-2">
          {[
            { label: "数据中心", href: "/creator/data" },
            { label: "内容管理", href: "/creator/content" },
            { label: "内容发布", href: "/creator/publish" },
            { label: "收益中心", href: "/creator/revenue" },
            { label: "提现", href: "/creator/withdrawal" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block rounded-md px-3 py-2 text-sm font-body text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
};

export default CreatorLayout;
```

- [ ] **Step 3: Create creator placeholder pages**

Each follows the same pattern. Create all 5 files:

`web/app/(dashboard)/creator/data/page.tsx`:

```tsx
const CreatorDataPage = () => {
  return <h1 className="font-heading text-2xl font-bold">数据中心</h1>;
};

export default CreatorDataPage;
```

`web/app/(dashboard)/creator/content/page.tsx`:

```tsx
const CreatorContentPage = () => {
  return <h1 className="font-heading text-2xl font-bold">内容管理</h1>;
};

export default CreatorContentPage;
```

`web/app/(dashboard)/creator/publish/page.tsx`:

```tsx
const CreatorPublishPage = () => {
  return <h1 className="font-heading text-2xl font-bold">内容发布</h1>;
};

export default CreatorPublishPage;
```

`web/app/(dashboard)/creator/revenue/page.tsx`:

```tsx
const CreatorRevenuePage = () => {
  return <h1 className="font-heading text-2xl font-bold">收益中心</h1>;
};

export default CreatorRevenuePage;
```

`web/app/(dashboard)/creator/withdrawal/page.tsx`:

```tsx
const CreatorWithdrawalPage = () => {
  return <h1 className="font-heading text-2xl font-bold">提现</h1>;
};

export default CreatorWithdrawalPage;
```

- [ ] **Step 4: Update homepage to be a placeholder under (dashboard)**

Replace `web/app/(dashboard)/page.tsx` with:

```tsx
const DashboardPage = () => {
  return (
    <div className="container px-6 py-8">
      <h1 className="font-heading text-4xl font-bold">觅奇</h1>
      <p className="mt-2 text-muted-foreground font-body">
        猎奇内容聚合平台 — 首页信息流即将上线
      </p>
    </div>
  );
};

export default DashboardPage;
```

Delete the root `web/app/page.tsx` since (dashboard)/page.tsx now serves `/`:

```bash
rm web/app/page.tsx
```

- [ ] **Step 5: Verify all routes load**

Run: `cd web && pnpm dev`
Expected: `/` shows "觅奇" placeholder with top nav. `/explore`, `/search`, `/content/test`, `/creator/data`, `/user/test-1` all load without errors.

- [ ] **Step 6: Commit**

```bash
git add web/app/ web/constants/
git commit -m "feat: create route skeleton with placeholder pages for all Mystic Inquiry routes"
```

### Task 3.6: Implement Noir top navigation bar

**Files:**
- Create: `web/components/layout/top-nav.tsx`
- Create: `web/components/layout/theme-toggle.tsx`
- Modify: `web/app/(dashboard)/layout.tsx`

- [ ] **Step 1: Create `web/components/layout/theme-toggle.tsx`**

```tsx
"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <DropdownMenuItem
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="font-body"
    >
      <Sun className="mr-2 h-4 w-4" />
      <Moon className="mr-2 h-4 w-4 hidden dark:block" />
      <span className="dark:hidden">切换至暗色</span>
      <span className="hidden dark:inline">切换至亮色</span>
    </DropdownMenuItem>
  );
}
```

- [ ] **Step 2: Create `web/components/layout/top-nav.tsx`**

```tsx
"use client";

import Link from "next/link";
import { useAuthStore } from "@/stores/auth";
import { ROUTES } from "@/constants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, LogOut, Settings, User } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function TopNav() {
  const { user, isAuthenticated, clearUser } = useAuthStore();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-[12px]">
      <div className="container flex h-14 items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link href={ROUTES.HOME} className="font-heading text-xl font-bold tracking-tight">
            觅奇
          </Link>
          <nav className="hidden md:flex gap-6 text-sm font-body">
            <Link
              href={ROUTES.HOME}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              首页
            </Link>
            <Link
              href={ROUTES.EXPLORE}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              探索
            </Link>
            <Link
              href={ROUTES.SEARCH}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              AI 搜索
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={ROUTES.SEARCH}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Search className="h-5 w-5" />
          </Link>

          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-8 w-8 cursor-pointer">
                  <AvatarImage src={user.avatarUrl ?? ""} alt={user.name} />
                  <AvatarFallback className="font-label text-xs">
                    {user.name.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="font-body">
                <DropdownMenuItem asChild>
                  <Link href={`${ROUTES.USER}/${user.id}`}>
                    <User className="mr-2 h-4 w-4" />
                    个人主页
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={ROUTES.CREATOR_DATA}>
                    <Settings className="mr-2 h-4 w-4" />
                    创作者中心
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <ThemeToggle />
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={clearUser}>
                  <LogOut className="mr-2 h-4 w-4" />
                  退出登录
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              href={ROUTES.LOGIN}
              className="rounded-md bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors font-body"
            >
              登录
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 3: Rewrite `web/app/(dashboard)/layout.tsx`**

```tsx
import { TopNav } from "@/components/layout/top-nav";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen">
      <TopNav />
      <main>{children}</main>
    </div>
  );
};

export default DashboardLayout;
```

- [ ] **Step 4: Run dev server and verify navigation bar renders**

Run: `cd web && pnpm dev`
Expected: Top nav shows "觅奇" logo in Space Grotesk, nav links (首页/探索/AI搜索), search icon, and "登录" button in Blood Red. Dark mode default. Dropdown menu works.

- [ ] **Step 5: Commit**

```bash
git add web/components/layout/ web/app/(dashboard)/layout.tsx
git commit -m "feat: implement Noir top navigation bar with theme toggle and user menu"
```

### Task 3.7: Update auth layout for Noir theme

**Files:**
- Modify: `web/app/(auth)/layout.tsx`

- [ ] **Step 1: Rewrite auth layout with Noir styling**

```tsx
interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-8">
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-8 shadow-sm">
        {children}
      </div>
    </main>
  );
};

export default AuthLayout;
```

- [ ] **Step 2: Create placeholder login page**

Replace `web/app/(auth)/login/page.tsx`:

```tsx
const LoginPage = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="font-heading text-2xl font-bold">登录觅奇</h1>
        <p className="text-sm text-muted-foreground font-body">
          探索未知，发现神秘
        </p>
      </div>
      <p className="text-center text-muted-foreground font-body text-sm">
        登录表单即将上线
      </p>
    </div>
  );
};

export default LoginPage;
```

- [ ] **Step 3: Commit**

```bash
git add web/app/(auth)/
git commit -m "feat: update auth layout with Noir card styling and placeholder login page"
```

---

## Self-Review Checklist

**1. Spec coverage:**
- noir-theme spec: Task 0.1 (palette), 0.2 (fonts), 0.3 (default dark) — covered
- msw-mock-layer spec: Tasks 2.1-2.7 (browser setup, handlers, data, integration) — covered
- site-navigation spec: Task 3.6 (top nav + theme toggle), 3.5 (creator sidebar) — covered
- content-feed spec: Types/API functions created in 2.2-2.3, actual page deferred to Phase 1 — acceptable (Phase 0 is infrastructure)
- auth-pages spec: Placeholder in 3.7, actual form deferred to Phase 1 — acceptable
- Other specs (explore, content-detail, creator-workspace, ai-search, user-profile): Route placeholders in 3.5, actual implementation deferred to Phase 1-2 — acceptable

**2. Placeholder scan:**
- No "TBD", "TODO", "implement later" found
- No "similar to Task N" shortcuts — each creator placeholder page has its own complete code
- All code blocks contain actual content, no "fill in details" instructions

**3. Type consistency:**
- `FeedItem` type defined in Task 2.1, used consistently in handlers (2.6), API functions (2.2)
- `User` type in auth store (3.3) matches mock user structure in handler (2.6)
- `ROUTES` constant names match route directory names in Task 3.5

---

Phase 0 complete. Phase 1 (Homepage Feed, Login, Explore, Content Detail) and Phase 2 (Creator Workspace, AI Search, User Profile) will be planned as separate documents after Phase 0 is implemented and verified.