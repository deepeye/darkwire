## Context

web/ 目录是一个 Next.js 15 + shadcn 脚手架，具备完整的架构骨架（RQ 数据层、zustand 状态层、ky HTTP 层、zod 验证层），但所有 UI 表面都是 stub 状态：neutral oklch 色板、Geist 字体、空的 components/ui/、未配置的 MSW、generic items 示例代码。

Stitch 项目「猎奇内容聚合平台」提供了完整的设计系统：Cinematic Noir 风格、Blood Red (#C41E3A) + Alchemy Gold (#D4A017) accent、Space Grotesk/Manrope/JetBrains Mono 字体组合、8px 基准间距、8px 圆角、16 个桌面端页面设计图（含 HTML 源码）。

当前 gap：设计系统与脚手架之间无任何映射关系，需要从零搭建品牌化前端。

## Goals / Non-Goals

**Goals:**
- 将 Noir 设计系统完整映射到 globals.css CSS 变量 + shadcn 组件主题
- 建立双模式主题（dark 严格遵循设计，light 推导 warm-paper 方案）
- 配置 MSW mock 数据层，覆盖所有页面所需 API
- 实现首页信息流 + 登录页 + 探索页为核心可运行页面
- 搭建完整路由骨架（所有页面目录存在，placeholder 或基本实现）
- 清理不属于本产品的 items 代码

**Non-Goals:**
- 不对接真实 API 后端（纯 mock，后续 change 处理）
- 不实现移动端响应式适配（仅 PC 1280px+ 视口）
- 不做性能优化/SEO/SSR 数据预取（mock 阶段不需要）
- 不实现图集详情页、小说详情页的桌面端版本（只有移动端设计）
- 不做表单复杂交互（如内容发布多步骤表单逻辑）— 仅页面骨架
- 不写测试（Phase 0-1 专注 UI 搭建）

## Decisions

### D1: 双模式主题策略 — 暗色优先 + Light 推导

**选择**: dark 严格遵循 Noir 设计系统色板；light 模式推导 warm-paper 方案（accent 色不变，反转 surface 层级）。

**理由**: 设计系统只定义了纯暗色。纯暗色方案牺牲了 light 用户偏好和 next-themes 已搭好的切换机制。推导 light 方案工作量可控（surface 反转 + accent 保持），且保留了未来灵活性。

**Light 推导原则**:
- accent 色（Blood Red #C41E3A、Gold #D4A017）双模式不变
- surface 层级反转：Void #131313 → Paper #F5F5F0，Archive #1A1A1A → White #FFFFFF
- 文字色反转：#E5E2E1 → #1A1A1A，muted #353534 → #9E9E9E
- border 色：#5B4040 → #D4D0CC

**替代方案**: 纯暗色 only — 放弃 light 模式。优点是与设计 100% 一致；缺点是丢失 next-themes 切换能力、部分用户不适应纯暗色。

### D2: Mock 数据 — MSW (Mock Service Worker)

**选择**: MSW 拦截 API 请求，返回预置 JSON 数据。

**理由**: web/ 已安装 MSW 为 devDependency，且 ky apiClient 已搭好。MSW 拦截层位于 HTTP 层，切换到真实 API 只需删除 handlers 或设环境变量，无需改动组件层代码。对比 API Routes 方案需要维护 Next.js 路由；对比 Zustand 注入方案需要重构数据获取层。

**结构**:
```
web/src/mocks/
  browser.ts           — setupWorker 启动
  handlers/
    auth.ts            — POST /api/auth/login, /api/auth/register
    content.ts         — GET /api/feed, /api/content/:id, /api/search
    creator.ts         — GET /api/creator/stats, /api/creator/content
    revenue.ts         — GET /api/creator/revenue, /api/creator/withdrawals
    user.ts            — GET /api/user/:id, /api/user/:id/content
  data/
    feed-items.json    — 首页 Feed 流数据 (20+ 条目)
    categories.json    — 分类/话题列表
    users.json         — 用户数据 (5+ 模拟用户)
    creator-stats.json — 创作者统计数据
    revenue-data.json  — 收益/提现数据
```

**激活**: providers/index.tsx 中条件启动 MSW（开发环境 only），layout.tsx 不阻塞渲染。

### D3: 字体 — next/font/google 三字体组合

**选择**: Space Grotesk（标题）+ Manrope（正文）+ JetBrains Mono（标签/元数据）。

**理由**: 完全遵循设计系统 specification。三种字体均在 Google Fonts 可用，next/font/google 支持自动优化和 CSS variable 导出。Geist 字体完全替换。

**实现**: layout.tsx 导入三个字体，设置 CSS variables `--font-heading`、`--font-body`、`--font-label`。globals.css 中 `@theme inline` 映射到 Tailwind 字体 family。

### D4: shadcn 组件 — Noir 主题适配

**选择**: 安装 shadcn new-york 变体组件，通过 CSS 变量（而非 component-level override）适配 Noir 主题。

**理由**: shadcn 的 CSS variable 模式意味着只要 globals.css 变量正确，所有组件自动适配。不需要逐个组件 override。安装顺序按页面需要逐步添加。

**Phase 0 安装清单**: Button, Card, Input, Badge, Tabs, Dialog, DropdownMenu, Avatar, Separator, Toast, Skeleton

**替代方案**: 手写所有组件 — 完全控制但工作量翻倍；shadcn + component override — 维护负担大。

### D5: 导航架构 — 顶部栏 + 条件侧边栏

**选择**: 全局顶部导航栏（logo + 主导航 + 用户菜单），创作者页面左侧侧边栏。

**理由**: 设计图中「导航统一版」在创作者页面（数据中心、内容管理、收益中心）有左侧侧边栏，但在首页/探索页只有顶部栏。这是两种共存模式。

**实现**: (dashboard)/ layout.tsx 提供顶部导航栏。创作者子路由 (creator)/ layout.tsx 在 (dashboard) 内嵌套，增加侧边栏。首页和浏览页只有顶部栏。

### D6: 圆角与间距 — 调整 Tailwind token

**选择**: `--radius: 0.5rem` (8px)，spacing 基于 8px 增量。

**理由**: 设计系统规定 8px 圆角（ROUND_EIGHT）和 8px 基准间距。当前 scaffold 用 0.625rem (10px) 和无间距基准。

## Risks / Trade-offs

- **[MSW 开发启动延迟]** MSW worker 初始化需要 ~500ms → 使用 `start()` 的 `onUnhandledRequest: 'bypass'` 避免阻塞，不等待 worker ready 再渲染
- **[Light 模式视觉一致性]** 推导的 light 色板未经设计验证 → Phase 1 先以 dark 为主要验证目标，light 模式后续迭代调整
- **[shadcn + Noir 冲突]** shadcn new-york 变体默认样式可能与 Noir 风格冲突（如默认阴影、边框）→ 通过 CSS 变量统一控制，必要时用 `@layer` override
- **[字体加载性能]** 三字体组合增加初始加载 → next/font/google 自动 subset + swap 策略，Space Grotesk 和 Manrope 是常用字体（CDN 缓存好）
- **[Mock 数据与真实 API 契约不一致]** mock handler 返回的数据结构可能与未来真实 API 不同 → mock data 类型定义要与 types/api.ts 对齐，后续对接时只改 handler