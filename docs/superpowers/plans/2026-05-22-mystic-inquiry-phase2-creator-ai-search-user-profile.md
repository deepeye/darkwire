# Mystic Inquiry Desktop Web — Phase 2: Creator Workspace, AI Search, User Profile

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement creator workspace (5 pages), AI search, and user profile — all using TanStack Query + MSW mock data with Noir styling.

**Architecture:** Client Components fetch data via TanStack Query hooks calling ky-based API functions. MSW intercepts all HTTP requests in dev. Creator pages share a sidebar layout with active-state highlighting. Publish/Withdrawal forms use React Hook Form + zod. StatCard is shared between Data Center and Revenue Center.

**Tech Stack:** Next.js 15.2, React 19, TanStack Query v5, shadcn/ui (Select, Textarea, Card, Badge, Input, Button, Avatar, Separator, Skeleton, Form, Label), React Hook Form + zod, Zustand 5, MSW 2.7

---

## File Structure

### Created Files
| File | Responsibility |
|------|---------------|
| `web/components/creator/stat-card.tsx` | Reusable stat card with value + optional trend indicator |
| `web/components/creator/publish-form.tsx` | Content publish form with type/category/content/tags |
| `web/lib/validations/creator.ts` | Zod schemas for publish and withdrawal forms |

### Modified Files
| File | Responsibility |
|------|---------------|
| `web/app/(dashboard)/creator/layout.tsx` | Sidebar with active state using usePathname + Next.js Link |
| `web/app/(dashboard)/creator/data/page.tsx` | Data center with stat cards |
| `web/app/(dashboard)/creator/content/page.tsx` | Content management list with status badges |
| `web/app/(dashboard)/creator/publish/page.tsx` | Content publish form page |
| `web/app/(dashboard)/creator/revenue/page.tsx` | Revenue center with summary + transactions |
| `web/app/(dashboard)/creator/withdrawal/page.tsx` | Withdrawal form + history |
| `web/app/(dashboard)/search/page.tsx` | AI search with input + results |
| `web/app/(dashboard)/user/[id]/page.tsx` | User profile with header + content feed |

### shadcn Components (installed via CLI)
| Component | Purpose |
|-----------|---------|
| `Select` | Type/category/method dropdowns in publish + withdrawal forms |
| `Textarea` | Content body input in publish form |

---

## Task 8: Setup — shadcn installs, sidebar, Zod schemas

### Task 8.1: Install shadcn Select + Textarea + enhance Creator Sidebar + create Zod schemas

**Files:**
- Create: `web/lib/validations/creator.ts`
- Modify: `web/app/(dashboard)/creator/layout.tsx`

- [ ] **Step 1: Install shadcn Select and Textarea**

Run: `cd web && pnpm dlx shadcn@latest add select textarea --yes`

Expected: `web/components/ui/select.tsx` and `web/components/ui/textarea.tsx` created

- [ ] **Step 2: Create `web/lib/validations/creator.ts`**

```ts
import { z } from "zod";

export const publishSchema = z.object({
  title: z.string().min(2, "标题至少2个字符").max(100, "标题最多100个字符"),
  type: z.enum(["article", "video", "image-set"], { required_error: "请选择内容类型" }),
  category: z.string().min(1, "请选择分类"),
  content: z.string().min(10, "内容至少10个字符"),
  tags: z.string().optional(),
});

export type PublishFormValues = z.infer<typeof publishSchema>;

export const withdrawalSchema = z.object({
  amount: z.coerce.number().min(1, "提现金额至少1元").max(10000, "单次提现不超过10000元"),
  method: z.enum(["bank", "alipay", "wechat"], { required_error: "请选择提现方式" }),
});

export type WithdrawalFormValues = z.infer<typeof withdrawalSchema>;
```

- [ ] **Step 3: Replace `web/app/(dashboard)/creator/layout.tsx`**

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/constants";

const navItems = [
  { label: "数据中心", href: ROUTES.CREATOR_DATA },
  { label: "内容管理", href: ROUTES.CREATOR_CONTENT },
  { label: "内容发布", href: ROUTES.CREATOR_PUBLISH },
  { label: "收益中心", href: ROUTES.CREATOR_REVENUE },
  { label: "提现", href: ROUTES.CREATOR_WITHDRAWAL },
];

interface CreatorLayoutProps {
  children: React.ReactNode;
}

const CreatorLayout = ({ children }: CreatorLayoutProps) => {
  const pathname = usePathname();

  return (
    <div className="flex">
      <aside className="w-64 min-h-screen border-r border-border p-6">
        <h2 className="font-heading text-lg font-semibold mb-6">创作者中心</h2>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-md px-3 py-2 text-sm font-body transition-colors ${
                pathname === item.href
                  ? "bg-accent text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
};

export default CreatorLayout;
```

- [ ] **Step 4: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add web/components/ui/select.tsx web/components/ui/textarea.tsx web/package.json web/pnpm-lock.yaml web/lib/validations/creator.ts web/app/(dashboard)/creator/layout.tsx && git commit -m "feat: install Select/Textarea, enhance Creator Sidebar, add publish/withdrawal Zod schemas"
```

---

## Task 9: Data Center

### Task 9.1: Create StatCard component + implement Data Center page

**Files:**
- Create: `web/components/creator/stat-card.tsx`
- Modify: `web/app/(dashboard)/creator/data/page.tsx`

- [ ] **Step 1: Create `web/components/creator/stat-card.tsx`**

```tsx
import { Card } from "@/components/ui/card";

interface StatCardProps {
  label: string;
  value: string;
  trend?: number;
}

export function StatCard({ label, value, trend }: StatCardProps) {
  return (
    <Card className="p-6 bg-card hover:border-primary transition-all duration-300 hover:shadow-[inset_0_0_12px_rgba(196,30,58,0.15)]">
      <p className="font-label text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="font-heading text-2xl font-bold mt-2">{value}</p>
      {trend !== undefined && trend !== 0 && (
        <p className={`mt-1 font-label text-xs ${trend >= 0 ? "text-green-500" : "text-red-500"}`}>
          {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)}%
        </p>
      )}
    </Card>
  );
}
```

- [ ] **Step 2: Replace `web/app/(dashboard)/creator/data/page.tsx`**

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { creatorKeys } from "@/lib/api/query-keys";
import { fetchCreatorStats } from "@/lib/api/creator";
import { StatCard } from "@/components/creator/stat-card";
import { Skeleton } from "@/components/ui/skeleton";

const CreatorDataPage = () => {
  const statsQuery = useQuery({
    queryKey: creatorKeys.stats,
    queryFn: () => fetchCreatorStats().then((res) => res.data),
  });

  if (statsQuery.isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="font-heading text-2xl font-bold">数据中心</h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  const stats = statsQuery.data;
  if (!stats) return null;

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold">数据中心</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="总浏览量" value={stats.totalViews.toLocaleString()} trend={stats.totalViewsTrend} />
        <StatCard label="总粉丝" value={stats.totalFollowers.toLocaleString()} trend={stats.totalFollowersTrend} />
        <StatCard label="总收益" value={`¥${stats.totalRevenue.toFixed(2)}`} trend={stats.totalRevenueTrend} />
        <StatCard label="内容数量" value={stats.contentCount.toString()} trend={stats.contentCountTrend} />
      </div>
    </div>
  );
};

export default CreatorDataPage;
```

- [ ] **Step 3: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add web/components/creator/stat-card.tsx web/app/(dashboard)/creator/data/page.tsx && git commit -m "feat: add StatCard component and Data Center page with trend indicators"
```

---

## Task 10: Content Management

### Task 10.1: Implement Content Management page

**Files:**
- Modify: `web/app/(dashboard)/creator/content/page.tsx`

- [ ] **Step 1: Replace `web/app/(dashboard)/creator/content/page.tsx`**

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { creatorKeys } from "@/lib/api/query-keys";
import { fetchCreatorContent } from "@/lib/api/creator";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors: Record<string, string> = {
  published: "bg-green-500/20 text-green-500 border-green-500/30",
  draft: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
  reviewing: "bg-blue-500/20 text-blue-500 border-blue-500/30",
};

const statusLabels: Record<string, string> = {
  published: "已发布",
  draft: "草稿",
  reviewing: "审核中",
};

const typeLabels: Record<string, string> = {
  article: "文章",
  video: "视频",
  "image-set": "图集",
};

const CreatorContentPage = () => {
  const contentQuery = useQuery({
    queryKey: creatorKeys.content(1),
    queryFn: () => fetchCreatorContent(1).then((res) => res.data),
  });

  if (contentQuery.isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="font-heading text-2xl font-bold">内容管理</h1>
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-16 rounded-lg" />
        ))}
      </div>
    );
  }

  const data = contentQuery.data;
  if (!data) return null;

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold">内容管理</h1>
      <div className="space-y-3">
        {data.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 rounded-lg bg-card hover:bg-accent transition-colors">
            <div className="flex-1 min-w-0">
              <h3 className="font-heading text-base font-semibold truncate">{item.title}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge className="font-label text-xs bg-secondary/20 text-secondary border-secondary/30">
                  {typeLabels[item.type]}
                </Badge>
                <Badge className={`font-label text-xs ${statusColors[item.status]}`}>
                  {statusLabels[item.status]}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground font-label">
              {item.publishedAt && (
                <span>{new Date(item.publishedAt).toLocaleDateString("zh-CN")}</span>
              )}
              <span>{item.viewCount.toLocaleString()} views</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreatorContentPage;
```

- [ ] **Step 2: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add web/app/(dashboard)/creator/content/page.tsx && git commit -m "feat: implement Content Management page with type/status badges and view counts"
```

---

## Task 11: Content Publish

### Task 11.1: Create PublishForm component + implement Content Publish page

**Files:**
- Create: `web/components/creator/publish-form.tsx`
- Modify: `web/app/(dashboard)/creator/publish/page.tsx`

- [ ] **Step 1: Create `web/components/creator/publish-form.tsx`**

```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { publishSchema, type PublishFormValues } from "@/lib/validations/creator";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchCategories } from "@/lib/api/content";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const typeOptions = [
  { value: "article", label: "文章" },
  { value: "video", label: "视频" },
  { value: "image-set", label: "图集" },
];

export function PublishForm() {
  const form = useForm<PublishFormValues>({
    resolver: zodResolver(publishSchema),
    defaultValues: { title: "", type: undefined, category: "", content: "", tags: "" },
  });

  const categoriesQuery = useQuery({
    queryKey: contentKeys.categories,
    queryFn: () => fetchCategories().then((res) => res.data),
  });

  const publishMutation = useMutation({
    mutationFn: async (values: PublishFormValues) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return values;
    },
    onSuccess: () => {
      toast.success("内容已提交审核");
      form.reset();
    },
    onError: () => {
      toast.error("发布失败，请稍后重试");
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((values) => publishMutation.mutate(values))} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-body">标题</FormLabel>
              <FormControl>
                <Input placeholder="输入标题" className="font-body" {...field} />
              </FormControl>
              <FormMessage className="font-body text-primary" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-body">内容类型</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="font-body">
                    <SelectValue placeholder="选择类型" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {typeOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value} className="font-body">
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="font-body text-primary" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-body">分类</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="font-body">
                    <SelectValue placeholder="选择分类" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {categoriesQuery.data?.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id} className="font-body">
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="font-body text-primary" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-body">内容</FormLabel>
              <FormControl>
                <Textarea placeholder="输入内容..." className="font-body min-h-[200px]" {...field} />
              </FormControl>
              <FormMessage className="font-body text-primary" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tags"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-body">标签（可选）</FormLabel>
              <FormControl>
                <Input placeholder="多个标签用逗号分隔" className="font-body" {...field} />
              </FormControl>
              <FormMessage className="font-body text-primary" />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-body"
          disabled={publishMutation.isPending}
        >
          {publishMutation.isPending ? "提交中..." : "提交审核"}
        </Button>
      </form>
    </Form>
  );
}
```

- [ ] **Step 2: Replace `web/app/(dashboard)/creator/publish/page.tsx`**

```tsx
import { PublishForm } from "@/components/creator/publish-form";

const CreatorPublishPage = () => {
  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold">内容发布</h1>
      <PublishForm />
    </div>
  );
};

export default CreatorPublishPage;
```

- [ ] **Step 3: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add web/components/creator/publish-form.tsx web/app/(dashboard)/creator/publish/page.tsx && git commit -m "feat: add PublishForm component with type/category select, zod validation"
```

---

## Task 12: Revenue Center

### Task 12.1: Implement Revenue Center page

**Files:**
- Modify: `web/app/(dashboard)/creator/revenue/page.tsx`

- [ ] **Step 1: Replace `web/app/(dashboard)/creator/revenue/page.tsx`**

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { revenueKeys } from "@/lib/api/query-keys";
import { fetchRevenueSummary, fetchTransactions } from "@/lib/api/revenue";
import { StatCard } from "@/components/creator/stat-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const transactionTypeLabels: Record<string, string> = {
  earnings: "收益",
  withdrawal: "提现",
};

const transactionStatusColors: Record<string, string> = {
  completed: "bg-green-500/20 text-green-500 border-green-500/30",
  pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
  failed: "bg-red-500/20 text-red-500 border-red-500/30",
};

const transactionStatusLabels: Record<string, string> = {
  completed: "已完成",
  pending: "待处理",
  failed: "失败",
};

const CreatorRevenuePage = () => {
  const summaryQuery = useQuery({
    queryKey: revenueKeys.summary,
    queryFn: () => fetchRevenueSummary().then((res) => res.data),
  });

  const transactionsQuery = useQuery({
    queryKey: revenueKeys.transactions(1),
    queryFn: () => fetchTransactions(1).then((res) => res.data),
  });

  if (summaryQuery.isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="font-heading text-2xl font-bold">收益中心</h1>
        <div className="grid grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  const summary = summaryQuery.data;

  return (
    <div className="space-y-8">
      <h1 className="font-heading text-2xl font-bold">收益中心</h1>
      {summary && (
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="总收益" value={`¥${summary.totalEarnings.toFixed(2)}`} trend={15.2} />
          <StatCard label="可用余额" value={`¥${summary.availableBalance.toFixed(2)}`} />
          <StatCard label="待结算" value={`¥${summary.pendingIncome.toFixed(2)}`} />
        </div>
      )}
      <div className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">交易记录</h2>
        {transactionsQuery.isLoading ? (
          Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-lg" />)
        ) : transactionsQuery.data ? (
          <div className="space-y-3">
            {transactionsQuery.data.transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 rounded-lg bg-card">
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm truncate">{tx.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className={`font-label text-xs ${transactionStatusColors[tx.status]}`}>
                      {transactionStatusLabels[tx.status]}
                    </Badge>
                    <Badge className="font-label text-xs bg-secondary/20 text-secondary border-secondary/30">
                      {transactionTypeLabels[tx.type]}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-heading font-bold ${tx.type === "withdrawal" ? "text-red-500" : "text-green-500"}`}>
                    {tx.type === "withdrawal" ? "-" : "+"}¥{tx.amount.toFixed(2)}
                  </p>
                  <p className="font-label text-xs text-muted-foreground mt-1">
                    {new Date(tx.createdAt).toLocaleDateString("zh-CN")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default CreatorRevenuePage;
```

- [ ] **Step 2: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add web/app/(dashboard)/creator/revenue/page.tsx && git commit -m "feat: implement Revenue Center with summary cards, transaction list, status badges"
```

---

## Task 13: Withdrawal

### Task 13.1: Implement Withdrawal page

**Files:**
- Modify: `web/app/(dashboard)/creator/withdrawal/page.tsx`

- [ ] **Step 1: Replace `web/app/(dashboard)/creator/withdrawal/page.tsx`**

```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { withdrawalSchema, type WithdrawalFormValues } from "@/lib/validations/creator";
import { revenueKeys } from "@/lib/api/query-keys";
import { fetchTransactions } from "@/lib/api/revenue";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

const methodLabels: Record<string, string> = {
  bank: "银行卡",
  alipay: "支付宝",
  wechat: "微信",
};

const withdrawalStatusColors: Record<string, string> = {
  completed: "bg-green-500/20 text-green-500 border-green-500/30",
  pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
  failed: "bg-red-500/20 text-red-500 border-red-500/30",
};

const withdrawalStatusLabels: Record<string, string> = {
  completed: "已完成",
  pending: "待处理",
  failed: "失败",
};

const CreatorWithdrawalPage = () => {
  const form = useForm<WithdrawalFormValues>({
    resolver: zodResolver(withdrawalSchema),
    defaultValues: { amount: 0, method: undefined },
  });

  const withdrawalMutation = useMutation({
    mutationFn: async (values: WithdrawalFormValues) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return values;
    },
    onSuccess: () => {
      toast.success("提现申请已提交");
      form.reset();
    },
    onError: () => {
      toast.error("提现失败，请稍后重试");
    },
  });

  const historyQuery = useQuery({
    queryKey: revenueKeys.transactions(1),
    queryFn: () => fetchTransactions(1).then((res) => res.data),
  });

  return (
    <div className="space-y-8">
      <h1 className="font-heading text-2xl font-bold">提现</h1>
      <div className="max-w-md">
        <Form {...form}>
          <form onSubmit={form.handleSubmit((values) => withdrawalMutation.mutate(values))} className="space-y-4">
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">提现金额</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="输入金额"
                      className="font-body"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value)}
                    />
                  </FormControl>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="method"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">提现方式</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="font-body">
                        <SelectValue placeholder="选择方式" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="bank" className="font-body">银行卡</SelectItem>
                      <SelectItem value="alipay" className="font-body">支付宝</SelectItem>
                      <SelectItem value="wechat" className="font-body">微信</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-body"
              disabled={withdrawalMutation.isPending}
            >
              {withdrawalMutation.isPending ? "提交中..." : "提交提现"}
            </Button>
          </form>
        </Form>
      </div>
      <div className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">提现记录</h2>
        {historyQuery.isLoading ? (
          Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-lg" />)
        ) : historyQuery.data ? (
          <div className="space-y-3">
            {historyQuery.data.withdrawals.map((wd) => (
              <div key={wd.id} className="flex items-center justify-between p-4 rounded-lg bg-card">
                <div className="flex items-center gap-2">
                  <Badge className={`font-label text-xs ${withdrawalStatusColors[wd.status]}`}>
                    {withdrawalStatusLabels[wd.status]}
                  </Badge>
                  <span className="font-body text-sm">{methodLabels[wd.method]}</span>
                </div>
                <div className="text-right">
                  <p className="font-heading font-bold text-red-500">-¥{wd.amount.toFixed(2)}</p>
                  <p className="font-label text-xs text-muted-foreground mt-1">
                    {new Date(wd.createdAt).toLocaleDateString("zh-CN")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default CreatorWithdrawalPage;
```

- [ ] **Step 2: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add web/app/(dashboard)/creator/withdrawal/page.tsx && git commit -m "feat: implement Withdrawal page with form, method select, and withdrawal history"
```

---

## Task 14: AI Search

### Task 14.1: Implement AI Search page

**Files:**
- Modify: `web/app/(dashboard)/search/page.tsx`

- [ ] **Step 1: Replace `web/app/(dashboard)/search/page.tsx`**

```tsx
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { searchContent } from "@/lib/api/content";
import { FeedCard } from "@/components/feed/feed-card";
import { FeedCardSkeleton } from "@/components/feed/feed-card-skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const AISearchPage = () => {
  const [query, setQuery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const resultsQuery = useQuery({
    queryKey: contentKeys.search(searchQuery, 1),
    queryFn: () => searchContent(searchQuery, 1).then((res) => res.data),
    enabled: searchQuery.length > 0,
  });

  const handleSearch = () => {
    if (query.trim()) {
      setSearchQuery(query.trim());
    }
  };

  return (
    <div className="container px-6 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-bold">AI 智能搜索</h1>
        <p className="text-muted-foreground font-body">
          输入关键词，发现猎奇世界的隐藏宝藏
        </p>
      </div>
      <div className="flex gap-3 max-w-2xl">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="搜索内容、话题、创作者..."
          className="font-body"
        />
        <Button
          onClick={handleSearch}
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-body gap-2"
        >
          <Search className="h-4 w-4" />
          搜索
        </Button>
      </div>
      {searchQuery && resultsQuery.isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <FeedCardSkeleton key={i} />)}
        </div>
      )}
      {resultsQuery.data && resultsQuery.data.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resultsQuery.data.map((item) => <FeedCard key={item.id} item={item} />)}
        </div>
      )}
      {searchQuery && resultsQuery.data && resultsQuery.data.length === 0 && (
        <p className="text-muted-foreground font-body text-center py-12">
          未找到相关内容，试试其他关键词
        </p>
      )}
    </div>
  );
};

export default AISearchPage;
```

- [ ] **Step 2: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add web/app/(dashboard)/search/page.tsx && git commit -m "feat: implement AI Search page with search input and FeedCard results"
```

---

## Task 15: User Profile

### Task 15.1: Implement User Profile page

**Files:**
- Modify: `web/app/(dashboard)/user/[id]/page.tsx`

- [ ] **Step 1: Replace `web/app/(dashboard)/user/[id]/page.tsx`**

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { userKeys } from "@/lib/api/query-keys";
import { fetchUserProfile, fetchUserContent } from "@/lib/api/user";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FeedCard } from "@/components/feed/feed-card";
import { Skeleton } from "@/components/ui/skeleton";

const UserProfilePage = () => {
  const params = useParams();
  const id = params.id as string;

  const profileQuery = useQuery({
    queryKey: userKeys.profile(id),
    queryFn: () => fetchUserProfile(id).then((res) => res.data),
  });

  const contentQuery = useQuery({
    queryKey: userKeys.content(id, 1),
    queryFn: () => fetchUserContent(id, 1).then((res) => res.data),
  });

  if (profileQuery.isLoading) {
    return (
      <div className="container px-6 py-8 space-y-6">
        <Skeleton className="h-32 rounded-lg" />
      </div>
    );
  }

  if (!profileQuery.data) {
    return (
      <div className="container px-6 py-8">
        <h1 className="font-heading text-3xl font-bold">用户不存在</h1>
      </div>
    );
  }

  const profile = profileQuery.data;

  return (
    <div className="container px-6 py-8 space-y-8">
      <div className="flex items-center gap-6">
        <Avatar className="h-20 w-20">
          <AvatarImage src={profile.avatarUrl} alt={profile.name} />
          <AvatarFallback className="font-label text-xl">
            {profile.name.slice(0, 2)}
          </AvatarFallback>
        </Avatar>
        <div className="space-y-2 flex-1">
          <h1 className="font-heading text-2xl font-bold">{profile.name}</h1>
          <p className="font-body text-sm text-muted-foreground">{profile.bio}</p>
          <div className="flex items-center gap-4 text-sm font-label">
            <span>{profile.followerCount.toLocaleString()} 粉丝</span>
            <span>{profile.followingCount.toLocaleString()} 关注</span>
          </div>
        </div>
        <Button
          variant={profile.isFollowing ? "outline" : "default"}
          className={`font-body ${profile.isFollowing ? "" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
        >
          {profile.isFollowing ? "已关注" : "关注"}
        </Button>
      </div>
      <Separator />
      <div>
        <h2 className="font-heading text-xl font-semibold mb-4">发布的内容</h2>
        {contentQuery.isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-lg" />)}
          </div>
        ) : contentQuery.data && contentQuery.data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contentQuery.data.map((item) => <FeedCard key={item.id} item={item} />)}
          </div>
        ) : (
          <p className="text-muted-foreground font-body">暂无内容</p>
        )}
      </div>
    </div>
  );
};

export default UserProfilePage;
```

- [ ] **Step 2: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add web/app/(dashboard)/user/[id]/page.tsx && git commit -m "feat: implement User Profile page with avatar, stats, follow button, and content feed"
```

---

## Self-Review Checklist

**1. Spec coverage:**
- Creator Data Center: StatCard (9.1), 4 stat cards with trends (9.1) — covered
- Creator Content Management: content list with type/status badges (10.1) — covered
- Creator Content Publish: PublishForm with Select + Textarea + zod (11.1) — covered
- Creator Revenue Center: summary cards reusing StatCard (12.1), transaction list (12.1) — covered
- Creator Withdrawal: form with amount + method Select + zod coerce (13.1), history (13.1) — covered
- Creator Sidebar: active state with usePathname (8.1) — covered
- AI Search: search input + FeedCard results (14.1) — covered
- User Profile: avatar + stats + follow + content feed (15.1) — covered

**2. Placeholder scan:**
- No "TBD", "TODO", "implement later", "fill in details" found
- No "Similar to Task N" shortcuts — each component/page has complete code
- All code blocks contain actual content

**3. Type consistency:**
- `CreatorStats` type fields used in Data Center: totalViews, totalViewsTrend, totalFollowers, totalFollowersTrend, totalRevenue, totalRevenueTrend, contentCount, contentCountTrend
- `CreatorContentItem` type fields: id, title, type, status, publishedAt, viewCount — matches MSW mock data
- `RevenueSummary` fields: totalEarnings, availableBalance, pendingIncome — matches mock data
- `Transaction` fields: id, type, amount, status, description, createdAt — matches mock data
- `Withdrawal` fields: id, amount, method, status, createdAt — matches mock data
- `UserProfile` fields: id, name, avatarUrl, bio, followerCount, followingCount, isFollowing — matches users.json mock data
- `StatCardProps`: label (string), value (string), trend (optional number) — consistent across Data Center and Revenue Center
- `publishSchema`: z.enum(["article", "video", "image-set"]) matches CreatorContentItem.type
- `withdrawalSchema`: z.enum(["bank", "alipay", "wechat"]) matches Withdrawal.method
- `searchContent` returns PaginatedResponse<FeedItem>, `.then(res => res.data)` gives FeedItem[]
- `fetchUserContent` returns PaginatedResponse<FeedItem>, `.then(res => res.data)` gives FeedItem[]
- `z.coerce.number()` used in withdrawalSchema for amount (Input type="number" returns string)