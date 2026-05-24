# Mystic Inquiry Phase 3 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 6 missing features — Notification Center, AI Chat Mode, Comment System, Interaction Enhancements, 18+ Age Confirmation Modal, and Interest Tags Onboarding.

**Architecture:** Follow established patterns — types → API + query keys → MSW handlers → components → pages. Each feature has its own type definitions, API functions, and MSW mock layer. Components are "use client" where needed. Pages follow existing directory layout under `(dashboard)` or `(auth)` route groups.

**Tech Stack:** Next.js 15.2, React 19, TypeScript, TanStack Query v5, shadcn/ui (Dialog already installed), Zustand, MSW 2.7, ky HTTP client

---

## File Structure

**New files:**
- `web/types/notification.ts` — Notification, NotificationType, NotificationTab interfaces
- `web/lib/api/notification.ts` — fetchNotifications, notificationKeys
- `web/lib/api/comment.ts` — fetchComments, postComment, commentKeys
- `web/mocks/data/notifications.json` — 6-8 notification mock items
- `web/mocks/data/comments.json` — 3-5 comment mock items
- `web/mocks/handlers/notification.ts` — GET /api/notifications handler
- `web/mocks/handlers/comment.ts` — GET + POST /api/content/:id/comments handlers
- `web/components/notification/notification-item.tsx` — single notification item row
- `web/components/notification/notification-list.tsx` — tabbed notification list
- `web/components/search/ai-message.tsx` — single chat message bubble
- `web/components/search/ai-chat.tsx` — full AI chat interface
- `web/components/content/comment-item.tsx` — single comment row
- `web/components/content/comment-section.tsx` — comment list + input
- `web/components/content/subscribe-button.tsx` — subscribe/unsubscribe toggle
- `web/components/content/age-confirmation-modal.tsx` — 18+ dialog
- `web/components/auth/interest-onboarding.tsx` — interest tag selection grid
- `web/app/(dashboard)/notifications/page.tsx` — notification center page
- `web/app/(auth)/onboarding/page.tsx` — interest onboarding page

**Modified files:**
- `web/types/content.ts` — add Comment interface
- `web/lib/api/query-keys.ts` — add notificationKeys + commentKeys re-exports
- `web/constants/index.ts` — add NOTIFICATIONS + ONBOARDING routes
- `web/mocks/browser.ts` — register notification + comment handlers
- `web/app/(dashboard)/search/page.tsx` — add AI chat mode toggle
- `web/app/(dashboard)/content/[id]/page.tsx` — add CommentSection, SubscribeButton, AgeConfirmationModal
- `web/components/auth/auth-form.tsx` — redirect to onboarding after registration

---

### Task 16: Foundation — Types, API, Query Keys, Routes, MSW

**Files:**
- Create: `web/types/notification.ts`
- Modify: `web/types/content.ts` (add Comment interface)
- Create: `web/lib/api/notification.ts`
- Create: `web/lib/api/comment.ts`
- Modify: `web/lib/api/query-keys.ts`
- Modify: `web/constants/index.ts`
- Create: `web/mocks/data/notifications.json`
- Create: `web/mocks/data/comments.json`
- Create: `web/mocks/handlers/notification.ts`
- Create: `web/mocks/handlers/comment.ts`
- Modify: `web/mocks/browser.ts`

- [ ] **Step 1: Create notification types**

```typescript
// web/types/notification.ts
export type NotificationType = "new_content" | "approval" | "revenue" | "subscription" | "comment" | "system";
export type NotificationTab = "all" | "interaction" | "system";

export interface Notification {
  id: string;
  type: NotificationType;
  content: string;
  isRead: boolean;
  createdAt: string;
  actorName?: string;
  actorAvatarUrl?: string;
}

export const NOTIFICATION_ICON_MAP: Record<NotificationType, { emoji: string; bg: string; color: string }> = {
  new_content: { emoji: "🔔", bg: "rgba(196,30,58,0.15)", color: "var(--blood)" },
  approval: { emoji: "✅", bg: "rgba(16,185,129,0.15)", color: "#10b981" },
  revenue: { emoji: "💰", bg: "rgba(212,160,23,0.15)", color: "#d4a017" },
  subscription: { emoji: "👤", bg: "var(--void-4)", color: "inherit" },
  comment: { emoji: "💬", bg: "var(--void-4)", color: "inherit" },
  system: { emoji: "📢", bg: "var(--void-4)", color: "inherit" },
};
```

- [ ] **Step 2: Add Comment interface to content types**

Add after the `SearchResult` interface in `web/types/content.ts`:

```typescript
export interface Comment {
  id: string;
  contentId: string;
  author: FeedItemAuthor;
  text: string;
  likeCount: number;
  createdAt: string;
}
```

- [ ] **Step 3: Create notification API + query keys**

```typescript
// web/lib/api/notification.ts
import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type { Notification, NotificationTab } from "@/types/notification";

export const notificationKeys = {
  all: ["notifications"] as const,
  list: (tab: NotificationTab) => [...notificationKeys.all, tab] as const,
};

export async function fetchNotifications(tab: NotificationTab) {
  return apiClient.get(`notifications?tab=${tab}`).json<ApiResponse<Notification[]>>();
}
```

- [ ] **Step 4: Create comment API + query keys**

```typescript
// web/lib/api/comment.ts
import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type { Comment } from "@/types/content";

export const commentKeys = {
  all: ["comments"] as const,
  list: (contentId: string) => [...commentKeys.all, contentId] as const,
};

export async function fetchComments(contentId: string) {
  return apiClient.get(`content/${contentId}/comments`).json<ApiResponse<Comment[]>>();
}

export async function postComment(contentId: string, text: string) {
  return apiClient.post(`content/${contentId}/comments`, { json: { text } }).json<ApiResponse<Comment>>();
}
```

- [ ] **Step 5: Update query-keys.ts re-exports**

Add two lines to `web/lib/api/query-keys.ts`:

```typescript
export { notificationKeys } from "@/lib/api/notification";
export { commentKeys } from "@/lib/api/comment";
```

- [ ] **Step 6: Update ROUTES constant**

Add to `web/constants/index.ts` ROUTES object:

```typescript
NOTIFICATIONS: "/notifications",
ONBOARDING: "/onboarding",
```

- [ ] **Step 7: Create notifications mock data**

```json
// web/mocks/data/notifications.json
[
  {
    "id": "notif-1",
    "type": "new_content",
    "content": "谜团探索者 发布了新内容《百慕大三角新发现》",
    "isRead": false,
    "createdAt": "2026-05-22T08:30:00Z",
    "actorName": "谜团探索者",
    "actorAvatarUrl": "https://i.pravatar.cc/150?u=explorer"
  },
  {
    "id": "notif-2",
    "type": "approval",
    "content": "你的内容《深海生物探秘》已通过审核",
    "isRead": false,
    "createdAt": "2026-05-22T06:15:00Z"
  },
  {
    "id": "notif-3",
    "type": "revenue",
    "content": "你的内容收益 ¥450.00 已结算",
    "isRead": true,
    "createdAt": "2026-05-21T14:00:00Z"
  },
  {
    "id": "notif-4",
    "type": "subscription",
    "content": "深海迷航 关注了你",
    "isRead": true,
    "createdAt": "2026-05-21T10:30:00Z",
    "actorName": "深海迷航",
    "actorAvatarUrl": "https://i.pravatar.cc/150?u=navigator"
  },
  {
    "id": "notif-5",
    "type": "comment",
    "content": "深海迷航 评论了你的内容《UFO目击汇总》",
    "isRead": true,
    "createdAt": "2026-05-20T18:45:00Z",
    "actorName": "深海迷航",
    "actorAvatarUrl": "https://i.pravatar.cc/150?u=navigator"
  },
  {
    "id": "notif-6",
    "type": "system",
    "content": "平台更新：新增AI智能搜索功能",
    "isRead": true,
    "createdAt": "2026-05-19T09:00:00Z"
  }
]
```

- [ ] **Step 8: Create comments mock data**

```json
// web/mocks/data/comments.json
[
  {
    "id": "comment-1",
    "contentId": "feed-1",
    "author": { "id": "user-2", "name": "深海迷航", "avatarUrl": "https://i.pravatar.cc/150?u=navigator" },
    "text": "这个磁场数据太震撼了，百慕大三角的秘密远比我们想象的更深！",
    "likeCount": 328,
    "createdAt": "2026-05-19T12:00:00Z"
  },
  {
    "id": "comment-2",
    "contentId": "feed-1",
    "author": { "id": "user-3", "name": "暗夜行者", "avatarUrl": "https://i.pravatar.cc/150?u=nightwalker" },
    "text": "卫星数据终于公开了，之前军方一直压着不放",
    "likeCount": 156,
    "createdAt": "2026-05-18T08:30:00Z"
  },
  {
    "id": "comment-3",
    "contentId": "feed-1",
    "author": { "id": "user-5", "name": "量子观察者", "avatarUrl": "https://i.pravatar.cc/150?u=quantum" },
    "text": "如果异常磁场是自然现象，那为什么只在那个区域出现？",
    "likeCount": 89,
    "createdAt": "2026-05-17T15:45:00Z"
  }
]
```

- [ ] **Step 9: Create notification MSW handler**

```typescript
// web/mocks/handlers/notification.ts
import { http, HttpResponse, delay } from "msw";
import notificationsData from "../data/notifications.json";
import type { Notification, NotificationTab } from "@/types/notification";

const data = notificationsData as Notification[];

export const notificationHandlers = [
  http.get("/api/notifications", async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const tab = (url.searchParams.get("tab") || "all") as NotificationTab;

    let filtered = data;
    if (tab === "interaction") {
      filtered = data.filter((n) => ["subscription", "comment"].includes(n.type));
    } else if (tab === "system") {
      filtered = data.filter((n) => ["system", "approval", "revenue"].includes(n.type));
    }

    return HttpResponse.json({ data: filtered, message: "ok" });
  }),
];
```

- [ ] **Step 10: Create comment MSW handler**

```typescript
// web/mocks/handlers/comment.ts
import { http, HttpResponse, delay } from "msw";
import commentsData from "../data/comments.json";
import type { Comment } from "@/types/content";

const data = commentsData as Comment[];

export const commentHandlers = [
  http.get("/api/content/:contentId/comments", async () => {
    await delay(300);
    return HttpResponse.json({ data, message: "ok" });
  }),

  http.post("/api/content/:contentId/comments", async ({ request }) => {
    await delay(200);
    const body = (await request.json()) as { text: string };
    const newComment: Comment = {
      id: `comment-new-${Date.now()}`,
      contentId: "feed-1",
      author: { id: "user-me", name: "我", avatarUrl: "https://i.pravatar.cc/150?u=me" },
      text: body.text,
      likeCount: 0,
      createdAt: new Date().toISOString(),
    };
    return HttpResponse.json({ data: newComment, message: "ok" });
  }),
];
```

- [ ] **Step 11: Register handlers in browser.ts**

Modify `web/mocks/browser.ts` — add imports and spread the two new handler arrays:

```typescript
import { notificationHandlers } from "./handlers/notification";
import { commentHandlers } from "./handlers/comment";

// In setupWorker call, add:
...notificationHandlers,
...commentHandlers,
```

Full modified file:

```typescript
import { setupWorker } from "msw/browser";
import { authHandlers } from "./handlers/auth";
import { contentHandlers } from "./handlers/content";
import { creatorHandlers } from "./handlers/creator";
import { revenueHandlers } from "./handlers/revenue";
import { userHandlers } from "./handlers/user";
import { notificationHandlers } from "./handlers/notification";
import { commentHandlers } from "./handlers/comment";

export const worker = setupWorker(
  ...authHandlers,
  ...contentHandlers,
  ...creatorHandlers,
  ...revenueHandlers,
  ...userHandlers,
  ...notificationHandlers,
  ...commentHandlers,
);

export async function enableMocking() {
  if (process.env.NODE_ENV !== "development") {
    return;
  }
  return worker.start({ onUnhandledRequest: "bypass" });
}
```

- [ ] **Step 12: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add \
  web/types/notification.ts \
  web/types/content.ts \
  web/lib/api/notification.ts \
  web/lib/api/comment.ts \
  web/lib/api/query-keys.ts \
  web/constants/index.ts \
  web/mocks/data/notifications.json \
  web/mocks/data/comments.json \
  web/mocks/handlers/notification.ts \
  web/mocks/handlers/comment.ts \
  web/mocks/browser.ts
git commit -m "feat: add notification and comment types, API, mock data, and MSW handlers"
```

---

### Task 17: Notification Center Page

**Files:**
- Create: `web/components/notification/notification-item.tsx`
- Create: `web/components/notification/notification-list.tsx`
- Create: `web/app/(dashboard)/notifications/page.tsx`

- [ ] **Step 1: Create NotificationItem component**

```typescript
// web/components/notification/notification-item.tsx
"use client";

import type { Notification } from "@/types/notification";
import { NOTIFICATION_ICON_MAP } from "@/types/notification";

interface NotificationItemProps {
  item: Notification;
}

export function NotificationItem({ item }: NotificationItemProps) {
  const iconConfig = NOTIFICATION_ICON_MAP[item.type];

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 border-b border-border/50 hover:bg-accent/50 transition-colors ${
        item.isRead ? "" : "bg-primary/[0.04]"
      }`}
    >
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-base shrink-0"
        style={{ background: iconConfig.bg, color: iconConfig.color }}
      >
        {iconConfig.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-body text-[13px] leading-relaxed">
          {item.actorName && <strong className="font-semibold">{item.actorName}</strong>}
          {item.actorName ? ` ${item.content.replace(item.actorName + " ", "")}` : item.content}
        </p>
        <p className="font-label text-[11px] text-muted-foreground mt-0.5">
          {new Date(item.createdAt).toLocaleDateString("zh-CN")}
        </p>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create NotificationList component**

```typescript
// web/components/notification/notification-list.tsx
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { notificationKeys } from "@/lib/api/query-keys";
import { fetchNotifications } from "@/lib/api/notification";
import { NotificationItem } from "./notification-item";
import { Skeleton } from "@/components/ui/skeleton";
import type { NotificationTab } from "@/types/notification";

const TABS: { key: NotificationTab; label: string }[] = [
  { key: "all", label: "通知" },
  { key: "interaction", label: "互动" },
  { key: "system", label: "系统" },
];

export function NotificationList() {
  const [activeTab, setActiveTab] = useState<NotificationTab>("all");

  const query = useQuery({
    queryKey: notificationKeys.list(activeTab),
    queryFn: () => fetchNotifications(activeTab).then((res) => res.data),
  });

  return (
    <div>
      {/* Tabs */}
      <div className="flex sticky top-0 z-50 bg-card border-b border-border/50">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-3 text-center font-body text-[13px] relative transition-colors ${
              activeTab === tab.key
                ? "text-foreground font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
            {activeTab === tab.key && (
              <span className="absolute bottom-0 left-[20%] right-[20%] h-[2px] bg-primary rounded-[1px]" />
            )}
          </button>
        ))}
      </div>

      {/* List */}
      {query.isLoading && (
        <div className="space-y-4 p-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="w-9 h-9 rounded-full" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      )}
      {query.data && query.data.length > 0 && (
        <div>
          {query.data.map((item) => <NotificationItem key={item.id} item={item} />)}
        </div>
      )}
      {query.data && query.data.length === 0 && (
        <p className="font-body text-muted-foreground text-center py-12">暂无通知</p>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Create notifications page**

```typescript
// web/app/(dashboard)/notifications/page.tsx
import { NotificationList } from "@/components/notification/notification-list";

const NotificationsPage = () => {
  return (
    <div className="container px-6 py-8">
      <h1 className="font-heading text-3xl font-bold mb-6">通知中心</h1>
      <div className="max-w-[680px] mx-auto rounded-lg border border-border/50 bg-card">
        <NotificationList />
      </div>
    </div>
  );
};

export default NotificationsPage;
```

- [ ] **Step 4: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add \
  web/components/notification/notification-item.tsx \
  web/components/notification/notification-list.tsx \
  web/app/(dashboard)/notifications/page.tsx
git commit -m "feat: implement Notification Center page with tabs and unread indicators"
```

---

### Task 18: Comment System

**Files:**
- Create: `web/components/content/comment-item.tsx`
- Create: `web/components/content/comment-section.tsx`
- Modify: `web/app/(dashboard)/content/[id]/page.tsx`

- [ ] **Step 1: Create CommentItem component**

```typescript
// web/components/content/comment-item.tsx
"use client";

import type { Comment } from "@/types/content";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface CommentItemProps {
  comment: Comment;
}

export function CommentItem({ comment }: CommentItemProps) {
  return (
    <div className="flex gap-3 mb-4">
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
        <AvatarFallback className="font-label text-xs">
          {comment.author.name.slice(0, 2)}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <p className="font-body text-xs text-muted-foreground mb-0.5">{comment.author.name}</p>
        <p className="font-body text-[13px] leading-relaxed">{comment.text}</p>
        <div className="flex gap-4 mt-1 font-label text-[11px] text-muted-foreground">
          <span>👍 {comment.likeCount}</span>
          <span>回复</span>
          <span>{new Date(comment.createdAt).toLocaleDateString("zh-CN")}</span>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create CommentSection component**

```typescript
// web/components/content/comment-section.tsx
"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { commentKeys } from "@/lib/api/query-keys";
import { fetchComments, postComment } from "@/lib/api/comment";
import { CommentItem } from "./comment-item";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface CommentSectionProps {
  contentId: string;
  commentCount: number;
}

export function CommentSection({ contentId, commentCount }: CommentSectionProps) {
  const [newComment, setNewComment] = useState("");
  const queryClient = useQueryClient();

  const commentsQuery = useQuery({
    queryKey: commentKeys.list(contentId),
    queryFn: () => fetchComments(contentId).then((res) => res.data),
  });

  const postMutation = useMutation({
    mutationFn: (text: string) => postComment(contentId, text),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commentKeys.list(contentId) });
      setNewComment("");
    },
  });

  return (
    <div className="py-4">
      <h3 className="font-body text-sm font-semibold mb-4">
        评论 {commentCount.toLocaleString()}
      </h3>

      {/* Input */}
      <div className="flex gap-2 mb-6">
        <Input
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="写下你的评论..."
          className="font-body text-sm"
        />
        <Button
          onClick={() => newComment.trim() && postMutation.mutate(newComment.trim())}
          disabled={!newComment.trim() || postMutation.isPending}
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-body"
        >
          {postMutation.isPending ? "发送中..." : "发送"}
        </Button>
      </div>

      {/* List */}
      {commentsQuery.isLoading && (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-3 w-1/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </div>
      )}
      {commentsQuery.data && commentsQuery.data.map((c) => <CommentItem key={c.id} comment={c} />)}
    </div>
  );
}
```

- [ ] **Step 3: Add CommentSection to content detail page**

Add import and render after the content text section. In `web/app/(dashboard)/content/[id]/page.tsx`, add:

Import line (after existing imports):
```typescript
import { CommentSection } from "@/components/content/comment-section";
```

Add after the `{item.content}` paragraph block (after line 92), before the closing `</div>` of the main content area:
```typescript
            <Separator />
            <CommentSection contentId={item.id} commentCount={item.commentCount} />
```

- [ ] **Step 4: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add \
  web/components/content/comment-item.tsx \
  web/components/content/comment-section.tsx \
  web/app/(dashboard)/content/[id]/page.tsx
git commit -m "feat: add Comment System with list, input, and post mutation to content detail"
```

---

### Task 19: Interaction Enhancements — Subscribe Button

**Files:**
- Create: `web/components/content/subscribe-button.tsx`
- Modify: `web/app/(dashboard)/content/[id]/page.tsx`

- [ ] **Step 1: Create SubscribeButton component**

```typescript
// web/components/content/subscribe-button.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UserPlus, UserCheck } from "lucide-react";

interface SubscribeButtonProps {
  authorName: string;
  subscriberCount: number;
  isSubscribed?: boolean;
}

export function SubscribeButton({ authorName, subscriberCount, isSubscribed = false }: SubscribeButtonProps) {
  const [subscribed, setSubscribed] = useState(isSubscribed);

  return (
    <Button
      variant={subscribed ? "outline" : "default"}
      size="sm"
      onClick={() => setSubscribed(!subscribed)}
      className={`font-body gap-1.5 ${
        subscribed
          ? "text-muted-foreground"
          : "bg-primary text-primary-foreground hover:bg-primary/90"
      }`}
    >
      {subscribed ? <UserCheck className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
      {subscribed ? "已关注" : `关注 ${authorName}`}
      <span className="font-label text-xs text-muted-foreground">
        {(subscriberCount / 1000).toFixed(1)}k
      </span>
    </Button>
  );
}
```

- [ ] **Step 2: Add SubscribeButton to content detail page**

In `web/app/(dashboard)/content/[id]/page.tsx`, add import:
```typescript
import { SubscribeButton } from "@/components/content/subscribe-button";
```

Add after the author info row (after the `<span>` with `font-label text-xs text-muted-foreground` showing the date), replacing the existing author display section. Modify the author area (around line 64-72) to include SubscribeButton:

```typescript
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
              <SubscribeButton authorName={item.author.name} subscriberCount={12450} />
            </div>
```

- [ ] **Step 3: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add \
  web/components/content/subscribe-button.tsx \
  web/app/(dashboard)/content/[id]/page.tsx
git commit -m "feat: add Subscribe button with toggle state to content detail"
```

---

### Task 20: 18+ Age Confirmation Modal

**Files:**
- Create: `web/components/content/age-confirmation-modal.tsx`
- Modify: `web/app/(dashboard)/content/[id]/page.tsx`
- Modify: `web/components/feed/feed-card.tsx`

- [ ] **Step 1: Create AgeConfirmationModal component**

```typescript
// web/components/content/age-confirmation-modal.tsx
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface AgeConfirmationModalProps {
  open: boolean;
  onConfirm: () => void;
  onBack: () => void;
}

export function AgeConfirmationModal({ open, onConfirm, onBack }: AgeConfirmationModalProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onBack()}>
      <DialogContent className="max-w-[320px] text-center border-primary/30">
        <DialogHeader>
          <div className="text-5xl mb-4">🔐</div>
          <DialogTitle className="font-heading text-2xl text-primary">
            年龄确认
          </DialogTitle>
          <DialogDescription className="font-body text-[13px] leading-relaxed text-muted-foreground">
            此内容被标记为 18+ 限制级内容<br />请确认您已年满 18 周岁
          </DialogDescription>
        </DialogHeader>
        <div className="flex gap-3 mt-2">
          <Button variant="ghost" className="flex-1 font-body" onClick={onBack}>
            返回
          </Button>
          <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-body" onClick={onConfirm}>
            我已满 18 岁
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

- [ ] **Step 2: Add age gating to content detail page**

In `web/app/(dashboard)/content/[id]/page.tsx`, add import:
```typescript
import { AgeConfirmationModal } from "@/components/content/age-confirmation-modal";
```

Add state and conditional rendering. After the existing `const item = detailQuery.data;` line, add:

```typescript
  const [ageConfirmed, setAgeConfirmed] = useState(false);
```

Add the `useState` import to the existing React import.

Then wrap the content detail return in age-gate logic. After `if (!detailQuery.data)` block, add:

```typescript
  const item = detailQuery.data;
  const needsAgeGate = item.isR18 && !ageConfirmed;

  if (needsAgeGate) {
    return (
      <div className="container px-6 py-8">
        <AgeConfirmationModal
          open={true}
          onConfirm={() => setAgeConfirmed(true)}
          onBack={() => window.history.back()}
        />
        <div className="aspect-video max-w-3xl rounded-lg overflow-hidden relative">
          <img
            src={item.thumbnailUrl}
            alt="R级内容"
            className="w-full h-full object-cover blur-[20px] brightness-50"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-primary text-primary-foreground font-label text-xs px-2 py-1 rounded">
              18+
            </span>
          </div>
        </div>
      </div>
    );
  }
```

The existing main content return block stays unchanged (it renders when `ageConfirmed` is true or `isR18` is false).

- [ ] **Step 3: Add blurred R18 thumbnail to FeedCard**

Read `web/components/feed/feed-card.tsx`. Modify the thumbnail section — when `item.isR18` is true and user hasn't clicked, show blurred thumbnail with 18+ overlay instead of the normal image.

In the feed-card.tsx thumbnail area, find the `<div className="aspect-video ...">` block and wrap the image rendering with an R18 check. The card is a Server Component, so we can't use useState. Instead, we'll just show the blurred overlay as a visual indicator (the actual gating happens on the detail page).

Add after the existing video play icon conditional, inside the thumbnail div:

```typescript
{item.isR18 && (
  <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10">
    <span className="bg-primary text-primary-foreground font-label text-xs px-2 py-1 rounded">
      18+
    </span>
  </div>
)}
```

This overlay sits on top of the thumbnail (but the image remains visible, just dimmed). The full blur gating only happens on the detail page.

- [ ] **Step 4: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add \
  web/components/content/age-confirmation-modal.tsx \
  web/app/(dashboard)/content/[id]/page.tsx \
  web/components/feed/feed-card.tsx
git commit -m "feat: add 18+ Age Confirmation Modal with blurred thumbnail and R18 badge overlay"
```

---

### Task 21: AI Chat Mode

**Files:**
- Create: `web/components/search/ai-message.tsx`
- Create: `web/components/search/ai-chat.tsx`
- Modify: `web/app/(dashboard)/search/page.tsx`

- [ ] **Step 1: Create AiMessage component**

```typescript
// web/components/search/ai-message.tsx
"use client";

interface AiMessageProps {
  role: "user" | "bot";
  children: React.ReactNode;
}

export function AiMessage({ role, children }: AiMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={`max-w-[85%] font-body text-[13px] leading-relaxed ${
        isUser
          ? "self-end bg-primary/80 text-primary-foreground rounded-lg rounded-br-sm"
          : "self-start bg-card border border-border/50 rounded-lg rounded-bl-sm"
      } px-3 py-2`}
    >
      {children}
    </div>
  );
}
```

- [ ] **Step 2: Create AiChat component**

```typescript
// web/components/search/ai-chat.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { AiMessage } from "./ai-message";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

interface AiChatProps {
  onBack: () => void;
}

interface ChatMsg {
  role: "user" | "bot";
  text: string;
}

const INITIAL_BOT_MSG = "你好，我是觅奇 AI 助手。告诉我你想看什么，我会在猎奇世界中为你精准定位。";

export function AiChat({ onBack }: AiChatProps) {
  const [messages, setMessages] = useState<ChatMsg[]>([{ role: "bot", text: INITIAL_BOT_MSG }]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setIsTyping(true);

    // Simulate AI response with typing effect
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: `为您找到关于「${userMsg}」的相关内容，共 47 条\n\n查看搜索结果 ↓`,
        },
      ]);
      // Trigger actual search query so results appear below
      queryClient.invalidateQueries({ queryKey: contentKeys.search(userMsg, 1) });
    }, 2000);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-140px)]">
      {/* Back button */}
      <button
        onClick={onBack}
        className="font-body text-sm text-muted-foreground hover:text-foreground mb-2"
      >
        ← 返回发现模式
      </button>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 flex flex-col gap-4 overflow-y-auto px-4 py-2">
        {messages.map((msg, i) => (
          <AiMessage key={i} role={msg.role}>
            {msg.text}
          </AiMessage>
        ))}
        {isTyping && (
          <AiMessage role="bot">
            正在理解您的需求...
            <span className="inline-block w-[2px] h-[14px] bg-primary ml-1 animate-pulse" />
          </AiMessage>
        )}
      </div>

      {/* Input */}
      <div className="sticky bottom-0 flex gap-2 p-3 bg-card border-t border-border/50">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="继续追问，如「只看视频」「找更恐怖的」..."
          className="font-body text-sm flex-1"
        />
        <Button
          onClick={handleSend}
          disabled={!input.trim()}
          className="bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5 font-body"
        >
          <Send className="h-4 w-4" />
          发送
        </Button>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Update search page with discover/chat toggle**

Rewrite `web/app/(dashboard)/search/page.tsx` to support two modes:

```typescript
// web/app/(dashboard)/search/page.tsx
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { searchContent } from "@/lib/api/content";
import { FeedCard } from "@/components/feed/feed-card";
import { FeedCardSkeleton } from "@/components/feed/feed-card-skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Sparkles } from "lucide-react";
import { AiChat } from "@/components/search/ai-chat";

type SearchMode = "discover" | "chat";

const AISearchPage = () => {
  const [mode, setMode] = useState<SearchMode>("discover");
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

  if (mode === "chat") {
    return (
      <div className="container px-6 py-8">
        <AiChat onBack={() => setMode("discover")} />
        {/* Show search results below chat when available */}
        {resultsQuery.data && resultsQuery.data.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {resultsQuery.data.map((item) => <FeedCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="container px-6 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-bold">AI 智能搜索</h1>
        <p className="text-muted-foreground font-body">
          输入关键词，发现猎奇世界的隐藏宝藏
        </p>
      </div>

      {/* AI Search Card — entry to chat mode */}
      <button
        onClick={() => setMode("chat")}
        className="w-full max-w-2xl p-5 rounded-lg bg-gradient-to-br from-card to-muted/50 border border-primary/30 hover:border-primary/60 transition-colors text-left relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(196,30,58,0.08),transparent)] pointer-events-none" />
        <div className="flex items-center gap-1 font-label text-[10px] font-semibold uppercase tracking-widest text-primary mb-2">
          <Sparkles className="h-3 w-3" />
          AI 智能检索
        </div>
        <p className="font-heading text-lg">描述你想看的内容</p>
        <p className="font-body text-[13px] text-muted-foreground mt-1">让 AI 带你在猎奇世界中精准定位</p>
      </button>

      {/* Keyword search */}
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

      {/* Results */}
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

- [ ] **Step 4: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add \
  web/components/search/ai-message.tsx \
  web/components/search/ai-chat.tsx \
  web/app/(dashboard)/search/page.tsx
git commit -m "feat: add AI Chat Mode with message bubbles, typing cursor, and discover/chat toggle"
```

---

### Task 22: Interest Tags Onboarding

**Files:**
- Create: `web/components/auth/interest-onboarding.tsx`
- Create: `web/app/(auth)/onboarding/page.tsx`
- Modify: `web/components/auth/auth-form.tsx`

- [ ] **Step 1: Create InterestOnboarding component**

```typescript
// web/components/auth/interest-onboarding.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants";

const INTEREST_TAGS = [
  { icon: "👻", name: "都市传说" },
  { icon: "🌊", name: "深海探秘" },
  { icon: "🏗️", name: "废弃建筑" },
  { icon: "❓", name: "未解之谜" },
  { icon: "🧗", name: "极限挑战" },
  { icon: "🌀", name: "神秘现象" },
  { icon: "🖤", name: "暗黑历史" },
  { icon: "🛸", name: "UFO目击" },
  { icon: "🧬", name: "科学怪谭" },
  { icon: "⚰️", name: "古墓探险" },
  { icon: "🎨", name: "诡异艺术" },
  { icon: "🕸️", name: "暗网揭秘" },
  { icon: "🧟", name: "基因变异" },
  { icon: "⚡", name: "极端自然" },
  { icon: "📷", name: "诡异影像" },
  { icon: "🗺️", name: "禁区地图" },
  { icon: "🔮", name: "超自然" },
  { icon: "⚗️", name: "炼金术" },
];

export function InterestOnboarding() {
  const [selected, setSelected] = useState<Set<string>>(new Set(["都市传说", "深海探秘", "未解之谜"]));
  const router = useRouter();

  const toggleTag = (name: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const canProceed = selected.size >= 3;

  return (
    <div className="px-6 py-8 max-w-lg mx-auto">
      <h1 className="font-heading text-2xl font-bold mb-2">选择你的兴趣</h1>
      <p className="font-body text-[13px] text-muted-foreground mb-6">
        至少选择 3 个，帮助我们为你推荐最对味的内容
      </p>

      {/* Tag grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {INTEREST_TAGS.map((tag) => {
          const isActive = selected.has(tag.name);
          return (
            <button
              key={tag.name}
              onClick={() => toggleTag(tag.name)}
              className={`flex flex-col items-center gap-2 py-4 px-2 rounded-md border text-[12px] transition-colors relative ${
                isActive
                  ? "bg-primary border-primary text-primary-foreground"
                  : "bg-card border-border/50 text-muted-foreground hover:border-border hover:text-foreground"
              }`}
            >
              <span className="text-2xl">{tag.icon}</span>
              <span className="font-body">{tag.name}</span>
              {isActive && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-black/30 flex items-center justify-center text-[10px]">
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>

      <Button
        onClick={() => router.push(ROUTES.HOME)}
        disabled={!canProceed}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body mb-3"
      >
        进入觅奇
      </Button>
      <Button
        variant="ghost"
        onClick={() => router.push(ROUTES.HOME)}
        className="w-full font-body text-[12px] text-muted-foreground"
      >
        跳过
      </Button>
      <p className="text-center mt-2 font-body text-[11px] text-muted-foreground">
        跳过后推荐内容可能不够精准，可在设置中补充
      </p>
    </div>
  );
}
```

- [ ] **Step 2: Create onboarding page**

```typescript
// web/app/(auth)/onboarding/page.tsx
import { InterestOnboarding } from "@/components/auth/interest-onboarding";

const OnboardingPage = () => {
  return <InterestOnboarding />;
};

export default OnboardingPage;
```

- [ ] **Step 3: Wire onboarding from auth registration flow**

In `web/components/auth/auth-form.tsx`, modify the `registerMutation` `onSuccess` to redirect to onboarding instead of home:

Change line in `registerMutation`:
```typescript
onSuccess: (res) => {
  setUser(res.data.user, res.data.token);
  toast.success("注册成功");
  router.push(ROUTES.ONBOARDING);  // Changed from ROUTES.HOME
},
```

Also add the ROUTES import (it's already imported, so no change needed there).

- [ ] **Step 4: Commit**

```bash
cd /Users/felixwang/devspace/git/github/darkwire && git add \
  web/components/auth/interest-onboarding.tsx \
  web/app/(auth)/onboarding/page.tsx \
  web/components/auth/auth-form.tsx
git commit -m "feat: add Interest Tags Onboarding with 18 selectable tags and post-registration redirect"
```

---

## Self-Review

### 1. Spec Coverage
- **Notification Center**: Task 17 covers full page with 3 tabs, unread state, type-specific icons. ✅
- **AI Chat Mode**: Task 21 covers entry card, chat interface, typing animation, message bubbles. ✅
- **Comment System**: Task 18 covers comment list, input, post mutation, integration into detail page. ✅
- **Interaction Enhancements**: Task 19 covers Subscribe button with toggle, integration into detail page. ✅
- **18+ Age Confirmation**: Task 20 covers Dialog modal, blurred thumbnail gating, R18 badge on FeedCard. ✅
- **Interest Tags Onboarding**: Task 22 covers 18-tag grid, min-3 validation, post-registration redirect. ✅

### 2. Placeholder Scan
No TBD, TODO, "implement later", "add appropriate error handling", or "similar to Task N" found. All steps contain complete code. ✅

### 3. Type Consistency
- `Notification` interface defined in Task 16 Step 1, used in `notification-item.tsx` (Task 17 Step 1), `notification-list.tsx` (Task 17 Step 2), `notification handler` (Task 16 Step 9) — consistent. ✅
- `NotificationTab` type defined in Task 16 Step 1, used in `notification-keys` (Task 16 Step 3), `notification-list` (Task 17 Step 2), `notification handler` (Task 16 Step 9) — consistent. ✅
- `Comment` interface added to `content.ts` in Task 16 Step 2, used in `comment-item.tsx` (Task 18 Step 1), `comment-section.tsx` (Task 18 Step 2), `comment handler` (Task 16 Step 10) — consistent. ✅
- `commentKeys` defined in Task 16 Step 4, imported from `query-keys` in Task 18 Step 2 — consistent. ✅
- `notificationKeys` defined in Task 16 Step 3, imported from `query-keys` in Task 17 Step 2 — consistent. ✅
- `ROUTES.NOTIFICATIONS` and `ROUTES.ONBOARDING` added in Task 16 Step 6 — not used in page routes directly (pages use directory structure), but ONBOARDING is used in auth-form redirect (Task 22 Step 3). ✅