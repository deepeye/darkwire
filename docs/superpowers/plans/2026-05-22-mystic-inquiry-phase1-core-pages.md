# Mystic Inquiry Desktop Web — Phase 1: Core Pages

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement four core pages — homepage feed, login/register, explore/discover, content detail — with Noir styling, TanStack Query data fetching from MSW mock layer, and form validation.

**Architecture:** Client Components fetch data via TanStack Query hooks that call ky-based API functions. MSW intercepts all HTTP requests in dev. Each page is a route inside the (dashboard) or (auth) route group. Components are organized by feature: `components/feed/`, `components/auth/`, `components/explore/`, `components/content/`.

**Tech Stack:** Next.js 15.2, React 19, TanStack Query v5 (useQuery/useInfiniteQuery), shadcn/ui (Card, Badge, Button, Input, Skeleton, Avatar, Separator, Tabs, Form), React Hook Form + zod, Zustand 5 (auth store), MSW 2.7

---

## File Structure

### Created Files
| File | Responsibility |
|------|---------------|
| `web/components/feed/feed-card.tsx` | Feed card with thumbnail, title, category tag, metadata, hover interaction |
| `web/components/feed/feed-card-skeleton.tsx` | Skeleton placeholder matching FeedCard layout |
| `web/components/feed/category-chips.tsx` | Category filter chips above the feed |
| `web/components/feed/feed-stream.tsx` | Feed stream container with infinite scroll pagination |
| `web/components/auth/auth-form.tsx` | Login/register form with mode toggle, validation, mock auth |
| `web/lib/validations/auth.ts` | Zod schemas for login and register forms |
| `web/lib/api/auth.ts` | Auth API functions (login, register) |
| `web/components/explore/category-grid.tsx` | Topic category grid cards |
| `web/components/explore/trending-section.tsx` | Trending content section with compact cards |
| `web/components/content/interaction-buttons.tsx` | Like/Share/Bookmark buttons with counts |
| `web/components/content/recommended-sidebar.tsx` | Recommended content sidebar |

### Modified Files
| File | Responsibility |
|------|---------------|
| `web/app/(dashboard)/page.tsx` | Homepage with FeedStream + CategoryChips |
| `web/app/(auth)/login/page.tsx` | Login page with AuthForm |
| `web/app/(dashboard)/explore/page.tsx` | Explore page with CategoryGrid + TrendingSection |
| `web/app/(dashboard)/content/[id]/page.tsx` | Content detail with player + metadata + sidebar |
| `web/lib/api/query-keys.ts` | Add authKeys re-export |

### shadcn Components (installed via CLI)
| Component | Purpose |
|-----------|---------|
| `Form` | Login/register form with React Hook Form integration |
| `Label` | Form field labels |

---

## Task 4: Homepage Feed

### Task 4.1: Create FeedCard component

**Files:**
- Create: `web/components/feed/feed-card.tsx`

- [ ] **Step 1: Create `web/components/feed/feed-card.tsx`**

```tsx
import Link from "next/link";
import { Card } from "@/components/ui/card";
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
      <Card className="group overflow-hidden rounded-lg border border-transparent transition-all duration-300 hover:border-primary hover:shadow-[inset_0_0_12px_rgba(196,30,58,0.15)] bg-card">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          {item.isR18 && (
            <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground font-label text-xs">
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
      </Card>
    </Link>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add web/components/feed/feed-card.tsx
git commit -m "feat: add FeedCard component with Noir hover glow, Gold category badge, metadata"
```

### Task 4.2: Create FeedCard skeleton and CategoryChips

**Files:**
- Create: `web/components/feed/feed-card-skeleton.tsx`
- Create: `web/components/feed/category-chips.tsx`

- [ ] **Step 1: Create `web/components/feed/feed-card-skeleton.tsx`**

```tsx
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function FeedCardSkeleton() {
  return (
    <Card className="overflow-hidden rounded-lg bg-card">
      <Skeleton className="aspect-video w-full" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-4 w-20 rounded-sm" />
        <Skeleton className="h-5 w-full rounded-sm" />
        <Skeleton className="h-5 w-3/4 rounded-sm" />
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-24 rounded-sm" />
          <Skeleton className="h-3 w-32 rounded-sm" />
        </div>
      </div>
    </Card>
  );
}
```

- [ ] **Step 2: Create `web/components/feed/category-chips.tsx`**

```tsx
"use client";

import { Badge } from "@/components/ui/badge";
import type { Category } from "@/types/content";

interface CategoryChipsProps {
  categories: Category[];
  selectedId?: string | null;
  onSelect: (id: string | null) => void;
}

export function CategoryChips({ categories, selectedId, onSelect }: CategoryChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`rounded-sm px-3 py-1 text-xs font-label uppercase tracking-wider transition-colors ${
          selectedId === null
            ? "bg-secondary text-secondary-foreground"
            : "bg-accent text-muted-foreground hover:text-foreground"
        }`}
      >
        全部
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id === selectedId ? null : cat.id)}
          className={`rounded-sm px-3 py-1 text-xs font-label uppercase tracking-wider transition-colors ${
            selectedId === cat.id
              ? "bg-secondary text-secondary-foreground"
              : "bg-accent text-muted-foreground hover:text-foreground"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add web/components/feed/feed-card-skeleton.tsx web/components/feed/category-chips.tsx
git commit -m "feat: add FeedCardSkeleton and CategoryChips components"
```

### Task 4.3: Create FeedStream with infinite scroll

**Files:**
- Create: `web/components/feed/feed-stream.tsx`

- [ ] **Step 1: Create `web/components/feed/feed-stream.tsx`**

```tsx
"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchFeed, fetchCategories } from "@/lib/api/content";
import { FeedCard } from "@/components/feed/feed-card";
import { FeedCardSkeleton } from "@/components/feed/feed-card-skeleton";
import { CategoryChips } from "@/components/feed/category-chips";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { FeedItem } from "@/types/content";

export function FeedStream() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categoriesQuery = useQuery({
    queryKey: contentKeys.categories,
    queryFn: () => fetchCategories().then((res) => res.data),
  });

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
  const filteredItems = selectedCategory
    ? allItems.filter((item: FeedItem) => item.category.id === selectedCategory)
    : allItems;

  if (feedQuery.isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <FeedCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {categoriesQuery.data && (
        <CategoryChips
          categories={categoriesQuery.data}
          selectedId={selectedCategory}
          onSelect={setSelectedCategory}
        />
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item: FeedItem) => (
          <FeedCard key={item.id} item={item} />
        ))}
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
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add web/components/feed/feed-stream.tsx
git commit -m "feat: add FeedStream with TanStack Query infinite scroll and category filter"
```

### Task 4.4: Implement homepage with FeedStream

**Files:**
- Modify: `web/app/(dashboard)/page.tsx`

- [ ] **Step 1: Replace `web/app/(dashboard)/page.tsx`**

```tsx
import { FeedStream } from "@/components/feed/feed-stream";

const HomePage = () => {
  return (
    <div className="container px-6 py-8">
      <FeedStream />
    </div>
  );
};

export default HomePage;
```

- [ ] **Step 2: Run dev server and verify homepage loads feed**

Run: `cd web && pnpm dev`
Expected: Homepage shows 10 feed cards in dark mode with Noir styling. Category chips above. "加载更多" button at bottom. Clicking a chip filters the feed.

- [ ] **Step 3: Commit**

```bash
git add web/app/(dashboard)/page.tsx
git commit -m "feat: implement homepage with FeedStream component"
```

---

## Task 5: Login/Register

### Task 5.1: Install shadcn Form and Label components

- [ ] **Step 1: Install Form and Label via CLI**

Run: `cd web && pnpm dlx shadcn@latest add form label`

Expected: `web/components/ui/form.tsx` and `web/components/ui/label.tsx` created

- [ ] **Step 2: Commit**

```bash
git add web/components/ui/form.tsx web/components/ui/label.tsx web/package.json web/pnpm-lock.yaml
git commit -m "feat: install shadcn Form and Label components"
```

### Task 5.2: Create auth Zod schemas and API functions

**Files:**
- Create: `web/lib/validations/auth.ts`
- Create: `web/lib/api/auth.ts`
- Modify: `web/lib/api/query-keys.ts`

- [ ] **Step 1: Create `web/lib/validations/auth.ts`**

```ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("请输入有效的邮箱地址"),
  password: z.string().min(6, "密码至少6个字符"),
});

export const registerSchema = z.object({
  email: z.string().email("请输入有效的邮箱地址"),
  name: z.string().min(2, "用户名至少2个字符").max(20, "用户名最多20个字符"),
  password: z.string().min(6, "密码至少6个字符"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "两次输入的密码不一致",
  path: ["confirmPassword"],
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
```

- [ ] **Step 2: Create `web/lib/api/auth.ts`**

```ts
import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";

interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    avatarUrl: string | null;
  };
  token: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  email: string;
  name: string;
  password: string;
}

export function login(payload: LoginPayload) {
  return apiClient
    .post("auth/login", { json: payload })
    .json<ApiResponse<AuthResponse>>();
}

export function register(payload: RegisterPayload) {
  return apiClient
    .post("auth/register", { json: payload })
    .json<ApiResponse<AuthResponse>>();
}

export const authKeys = {
  all: ["auth"] as const,
  login: ["auth", "login"] as const,
  register: ["auth", "register"] as const,
};
```

- [ ] **Step 3: Update `web/lib/api/query-keys.ts` — add authKeys**

```ts
export { contentKeys } from "@/lib/api/content";
export { creatorKeys } from "@/lib/api/creator";
export { revenueKeys } from "@/lib/api/revenue";
export { userKeys } from "@/lib/api/user";
export { authKeys } from "@/lib/api/auth";
```

- [ ] **Step 4: Commit**

```bash
git add web/lib/validations/auth.ts web/lib/api/auth.ts web/lib/api/query-keys.ts
git commit -m "feat: add auth Zod schemas and API functions with query key factory"
```

### Task 5.3: Create AuthForm component

**Files:**
- Create: `web/components/auth/auth-form.tsx`

- [ ] **Step 1: Create `web/components/auth/auth-form.tsx`**

```tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { login, register } from "@/lib/api/auth";
import { useAuthStore } from "@/stores/auth";
import { ROUTES } from "@/constants";
import { loginSchema, registerSchema, type LoginFormValues, type RegisterFormValues } from "@/lib/validations/auth";
import { Form, FormControl, FormField,FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type AuthMode = "login" | "register";

export function AuthForm() {
  const [mode, setMode] = useState<AuthMode>("login");
  const router = useRouter();
  const { setUser } = useAuthStore();

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: "", name: "", password: "", confirmPassword: "" },
  });

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (res) => {
      setUser(res.data.user, res.data.token);
      toast.success("登录成功");
      router.push(ROUTES.HOME);
    },
    onError: () => {
      toast.error("登录失败，请检查邮箱和密码");
    },
  });

  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: (res) => {
      setUser(res.data.user, res.data.token);
      toast.success("注册成功");
      router.push(ROUTES.HOME);
    },
    onError: () => {
      toast.error("注册失败，请稍后重试");
    },
  });

  const onLoginSubmit = (values: LoginFormValues) => {
    loginMutation.mutate(values);
  };

  const onRegisterSubmit = (values: RegisterFormValues) => {
    registerMutation.mutate({ email: values.email, name: values.name, password: values.password });
  };

  if (mode === "register") {
    return (
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="font-heading text-2xl font-bold">注册觅奇</h1>
          <p className="text-sm text-muted-foreground font-body">
            创建账号，开始探索未知
          </p>
        </div>
        <Form {...registerForm}>
          <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
            <FormField
              control={registerForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">邮箱</FormLabel>
                  <FormControl>
                    <Input placeholder="your@email.com" type="email" className="font-body" {...field} />
                  </FormControl>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <FormField
              control={registerForm.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">用户名</FormLabel>
                  <FormControl>
                    <Input placeholder="2-20个字符" className="font-body" {...field} />
                  </FormControl>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <FormField
              control={registerForm.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">密码</FormLabel>
                  <FormControl>
                    <Input placeholder="至少6个字符" type="password" className="font-body" {...field} />
                  </FormControl>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <FormField
              control={registerForm.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">确认密码</FormLabel>
                  <FormControl>
                    <Input placeholder="再次输入密码" type="password" className="font-body" {...field} />
                  </FormControl>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body"
              disabled={registerMutation.isPending}
            >
              {registerMutation.isPending ? "注册中..." : "创建账号"}
            </Button>
          </form>
        </Form>
        <p className="text-center text-sm text-muted-foreground font-body">
          已有账号？
          <button
            onClick={() => setMode("login")}
            className="text-primary hover:underline ml-1"
          >
            登录
          </button>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="font-heading text-2xl font-bold">登录觅奇</h1>
        <p className="text-sm text-muted-foreground font-body">
          探索未知，发现神秘
        </p>
      </div>
      <Form {...loginForm}>
        <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
          <FormField
            control={loginForm.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-body">邮箱</FormLabel>
                <FormControl>
                  <Input placeholder="your@email.com" type="email" className="font-body" {...field} />
                </FormControl>
                <FormMessage className="font-body text-primary" />
              </FormItem>
            )}
          />
          <FormField
            control={loginForm.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-body">密码</FormLabel>
                <FormControl>
                  <Input placeholder="至少6个字符" type="password" className="font-body" {...field} />
                </FormControl>
                <FormMessage className="font-body text-primary" />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? "登录中..." : "登录"}
          </Button>
        </form>
      </Form>
      <p className="text-center text-sm text-muted-foreground font-body">
        没有账号？
        <button
          onClick={() => setMode("register")}
          className="text-primary hover:underline ml-1"
        >
          注册
        </button>
      </p>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add web/components/auth/auth-form.tsx
git commit -m "feat: add AuthForm with login/register toggle, zod validation, mock auth integration"
```

### Task 5.4: Update login page with AuthForm

**Files:**
- Modify: `web/app/(auth)/login/page.tsx`

- [ ] **Step 1: Replace `web/app/(auth)/login/page.tsx`**

```tsx
import { AuthForm } from "@/components/auth/auth-form";

const LoginPage = () => {
  return <AuthForm />;
};

export default LoginPage;
```

- [ ] **Step 2: Run dev server and verify login page**

Run: `cd web && pnpm dev`
Expected: Login page shows form with email/password inputs, Blood Red "登录" button, "注册" link toggle. Submitting any email/password logs in via MSW and redirects to homepage. TopNav updates to show user avatar.

- [ ] **Step 3: Commit**

```bash
git add web/app/(auth)/login/page.tsx
git commit -m "feat: wire login page to AuthForm component with mock auth flow"
```

---

## Task 6: Explore/Discover

### Task 6.1: Create CategoryGrid and TrendingSection components

**Files:**
- Create: `web/components/explore/category-grid.tsx`
- Create: `web/components/explore/trending-section.tsx`

- [ ] **Step 1: Create `web/components/explore/category-grid.tsx`**

```tsx
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Category } from "@/types/content";

interface CategoryGridProps {
  categories: Category[];
}

const categoryIcons: Record<string, string> = {
  puzzle: "🧩", ghost: "👻", scroll: "📜", rocket: "🚀",
  anchor: "⚓", key: "🔑", pyramid: "🏛️", mountain: "🏔️",
  building: "🏢", brain: "🧠",
};

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {categories.map((cat) => (
        <Link key={cat.id} href={`/?category=${cat.id}`}>
          <Card className="group p-6 bg-card hover:border-primary transition-all duration-300 hover:shadow-[inset_0_0_12px_rgba(196,30,58,0.15)] cursor-pointer">
            <div className="text-2xl mb-3">
              {categoryIcons[cat.iconSlug] ?? "🔍"}
            </div>
            <h3 className="font-heading text-base font-semibold group-hover:text-primary transition-colors">
              {cat.name}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground font-body line-clamp-2">
              {cat.description}
            </p>
            <Badge className="mt-2 font-label text-xs bg-secondary/20 text-secondary border-secondary/30">
              {cat.itemCount} 内容
            </Badge>
          </Card>
        </Link>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create `web/components/explore/trending-section.tsx`**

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
        <span className="text-primary">🔥</span> 热门内容
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <Link key={item.id} href={`${ROUTES.CONTENT}/${item.id}`}>
            <div className="group flex gap-3 p-3 rounded-lg bg-card hover:bg-accent transition-colors">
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

- [ ] **Step 3: Commit**

```bash
git add web/components/explore/category-grid.tsx web/components/explore/trending-section.tsx
git commit -m "feat: add CategoryGrid and TrendingSection components for Explore page"
```

### Task 6.2: Implement Explore page

**Files:**
- Modify: `web/app/(dashboard)/explore/page.tsx`

- [ ] **Step 1: Replace `web/app/(dashboard)/explore/page.tsx`**

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchCategories, fetchFeed } from "@/lib/api/content";
import { CategoryGrid } from "@/components/explore/category-grid";
import { TrendingSection } from "@/components/explore/trending-section";
import { Skeleton } from "@/components/ui/skeleton";

const ExplorePage = () => {
  const categoriesQuery = useQuery({
    queryKey: contentKeys.categories,
    queryFn: () => fetchCategories().then((res) => res.data),
  });

  const trendingQuery = useQuery({
    queryKey: contentKeys.feedList(1, 8),
    queryFn: () => fetchFeed(1, 8).then((res) => res.data),
  });

  return (
    <div className="container px-6 py-8 space-y-10">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-bold">探索与发现</h1>
        <p className="text-muted-foreground font-body">
          选择你感兴趣的领域，开启猎奇之旅
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="font-heading text-xl font-semibold">话题分类</h2>
        {categoriesQuery.isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-lg" />
            ))}
          </div>
        ) : categoriesQuery.data ? (
          <CategoryGrid categories={categoriesQuery.data} />
        ) : null}
      </div>

      <div>
        {trendingQuery.isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-lg" />
            ))}
          </div>
        ) : trendingQuery.data ? (
          <TrendingSection items={trendingQuery.data} />
        ) : null}
      </div>
    </div>
  );
};

export default ExplorePage;
```

- [ ] **Step 2: Run dev server and verify Explore page**

Run: `cd web && pnpm dev`
Expected: /explore shows 10 category cards in a grid, 8 trending content items below, skeleton loading during fetch.

- [ ] **Step 3: Commit**

```bash
git add web/app/(dashboard)/explore/page.tsx
git commit -m "feat: implement Explore page with CategoryGrid, TrendingSection, TanStack Query"
```

---

## Task 7: Content Detail

### Task 7.1: Create InteractionButtons and RecommendedSidebar

**Files:**
- Create: `web/components/content/interaction-buttons.tsx`
- Create: `web/components/content/recommended-sidebar.tsx`

- [ ] **Step 1: Create `web/components/content/interaction-buttons.tsx`**

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Heart, Share2, Bookmark } from "lucide-react";

interface InteractionButtonsProps {
  likeCount: number;
  bookmarkCount: number;
}

export function InteractionButtons({ likeCount, bookmarkCount }: InteractionButtonsProps) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setLiked(!liked)}
        className={`font-body gap-1.5 ${liked ? "border-primary text-primary" : "text-muted-foreground"}`}
      >
        <Heart className={`h-4 w-4 ${liked ? "fill-primary" : ""}`} />
        <span className="font-label">{likeCount + (liked ? 1 : 0)}</span>
      </Button>
      <Button variant="outline" size="sm" className="font-body gap-1.5 text-muted-foreground">
        <Share2 className="h-4 w-4" />
        分享
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setBookmarked(!bookmarked)}
        className={`font-body gap-1.5 ${bookmarked ? "border-primary text-primary" : "text-muted-foreground"}`}
      >
        <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-primary" : ""}`} />
        <span className="font-label">{bookmarkCount + (bookmarked ? 1 : 0)}</span>
      </Button>
    </div>
  );
}
```

- [ ] **Step 2: Create `web/components/content/recommended-sidebar.tsx`**

```tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ROUTES } from "@/constants";
import type { FeedItem } from "@/types/content";

interface RecommendedSidebarProps {
  items: FeedItem[];
}

export function RecommendedSidebar({ items }: RecommendedSidebarProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-heading text-lg font-semibold">推荐内容</h3>
      <div className="space-y-3">
        {items.map((item) => (
          <Link key={item.id} href={`${ROUTES.CONTENT}/${item.id}`}>
            <div className="group flex gap-3 p-2 rounded-lg hover:bg-accent transition-colors">
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className="w-20 h-14 object-cover rounded-md flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-heading text-sm font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <Badge className="mt-1 font-label text-xs bg-secondary/20 text-secondary border-secondary/30">
                  {item.category.name}
                </Badge>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add web/components/content/interaction-buttons.tsx web/components/content/recommended-sidebar.tsx
git commit -m "feat: add InteractionButtons and RecommendedSidebar for Content Detail page"
```

### Task 7.2: Implement Content Detail page

**Files:**
- Modify: `web/app/(dashboard)/content/[id]/page.tsx`

- [ ] **Step 1: Replace `web/app/(dashboard)/content/[id]/page.tsx`**

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchContentById, fetchFeed } from "@/lib/api/content";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { InteractionButtons } from "@/components/content/interaction-buttons";
import { RecommendedSidebar } from "@/components/content/recommended-sidebar";

const ContentDetailPage = () => {
  const params = useParams();
  const id = params.id as string;

  const detailQuery = useQuery({
    queryKey: contentKeys.detail(id),
    queryFn: () => fetchContentById(id).then((res) => res.data),
  });

  const recommendedQuery = useQuery({
    queryKey: contentKeys.feedList(1, 6),
    queryFn: () => fetchFeed(1, 6).then((res) => res.data),
  });

  if (detailQuery.isLoading) {
    return (
      <div className="container px-6 py-8 space-y-6">
        <Skeleton className="aspect-video w-full max-w-3xl rounded-lg" />
        <Skeleton className="h-8 w-3/4 rounded-lg" />
        <Skeleton className="h-4 w-1/2 rounded-lg" />
      </div>
    );
  }

  if (!detailQuery.data) {
    return (
      <div className="container px-6 py-8">
        <h1 className="font-heading text-3xl font-bold">内容不存在</h1>
      </div>
    );
  }

  const item = detailQuery.data;

  return (
    <div className="container px-6 py-8">
      <div className="flex gap-8">
        <div className="flex-1 max-w-3xl space-y-6">
          {/* Player / Image area */}
          <div className="aspect-video rounded-lg bg-muted/50 flex items-center justify-center overflow-hidden">
            <img
              src={item.thumbnailUrl}
              alt={item.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Metadata */}
          <div className="space-y-4">
            <h1 className="font-heading text-2xl font-bold">{item.title}</h1>
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={item.author.avatarUrl} alt={item.author.name} />
                <AvatarFallback className="font-label text-xs">
                  {item.author.name.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <span className="font-body text-sm">{item.author.name}</span>
              <span className="font-label text-xs text-muted-foreground">
                {new Date(item.publishedAt).toLocaleDateString("zh-CN")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="font-label text-xs uppercase tracking-wider bg-secondary/20 text-secondary border-secondary/30">
                {item.category.name}
              </Badge>
              <span className="font-label text-xs text-muted-foreground">
                {(item.viewCount / 1000).toFixed(1)}k views
              </span>
            </div>
            <Separator />
            <InteractionButtons likeCount={item.likeCount} bookmarkCount={item.bookmarkCount} />
            <Separator />
            <p className="font-body text-sm leading-relaxed text-muted-foreground">
              {item.summary}
            </p>
            <p className="font-body text-sm leading-relaxed">
              {item.content}
            </p>
          </div>
        </div>

        {/* Recommended sidebar */}
        <aside className="w-72 flex-shrink-0 hidden lg:block">
          {recommendedQuery.data && (
            <RecommendedSidebar items={recommendedQuery.data} />
          )}
        </aside>
      </div>
    </div>
  );
};

export default ContentDetailPage;
```

- [ ] **Step 2: Run dev server and verify Content Detail page**

Run: `cd web && pnpm dev`
Expected: /content/feed-1 shows content detail with player area, metadata, interaction buttons (Like/Share/Bookmark), and recommended sidebar. Blood Red outline on liked/bookmarked state.

- [ ] **Step 3: Commit**

```bash
git add web/app/(dashboard)/content/[id]/page.tsx
git commit -m "feat: implement Content Detail page with player, metadata, interactions, and recommended sidebar"
```

---

## Self-Review Checklist

**1. Spec coverage:**
- content-feed spec: FeedCard (4.1), CategoryChips (4.2), FeedSkeleton (4.2), FeedStream pagination (4.3), Homepage (4.4) — covered
- auth-pages spec: AuthForm login/register (5.3), form validation (5.2), mock auth + redirect (5.3), login page (5.4) — covered
- explore-discover spec: CategoryGrid (6.1), TrendingSection (6.1), ExplorePage (6.2) — covered
- content-detail spec: Player area (7.2), metadata (7.2), InteractionButtons (7.1), RecommendedSidebar (7.1), detail page (7.2) — covered

**2. Placeholder scan:**
- No "TBD", "TODO", "implement later", "fill in details" found
- No "similar to Task N" shortcuts — each component has complete code
- All code blocks contain actual content, no "fill in details" instructions

**3. Type consistency:**
- `FeedItem` type used consistently across FeedCard, CategoryChips, FeedStream, TrendingSection, RecommendedSidebar
- `ContentDetail` type used in Content Detail page via fetchContentById
- `LoginFormValues` / `RegisterFormValues` from auth Zod schemas used in AuthForm
- `ROUTES.CONTENT` used for content detail links, `ROUTES.HOME` for homepage redirect
- `contentKeys` from query-keys.ts used in all TanStack Query hooks
- Auth store `setUser(user, token)` matches MSW handler response shape `{user, token}`