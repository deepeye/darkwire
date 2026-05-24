# Frontend App

基于现代工具链与最佳实践构建的全栈 Next.js 应用。

## 技术栈

| 分类 | 技术 |
|------|------|
| 框架 | Next.js 15.2（App Router, RSC, Streaming SSR） |
| 语言 | TypeScript 5.x（strict 模式） |
| React | 19.2 |
| 样式 | Tailwind CSS v4（@theme 指令, CSS 变量） |
| 组件 | shadcn/ui（Radix + Tailwind, CLI 按需添加） |
| 状态管理 | Zustand（immer + devtools + persist） |
| 数据获取 | TanStack Query v5 |
| 表单 | React Hook Form + Zod |
| 认证 | NextAuth.js v5 / Auth.js |
| ORM | Prisma |
| BaaS | Supabase |
| 请求客户端 | ky |
| 图标 | Lucide React |
| 国际化 | next-intl |
| 测试 | Vitest + Testing Library + MSW |
| 包管理器 | pnpm 9 |
| 运行时 | Node.js 22 LTS+ |

## 快速开始

### 前置要求

- Node.js 22+（推荐 LTS 版本）
- pnpm 9+

### 安装

```bash
# 安装依赖
pnpm install

# 复制环境变量
cp .env.example .env.local

# 启动开发服务器
pnpm dev
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动。

### 添加 shadcn/ui 组件

```bash
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add dialog
```

组件会被添加到 `components/ui/` 目录 — 请勿手动修改这些文件。

## 目录结构

```
frontend-app/
├── app/                        # App Router 路由
│   ├── (auth)/                 #   认证路由分组（登录、注册）
│   ├── (dashboard)/            #   主业务路由分组
│   ├── api/                    #   Route Handlers
│   ├── globals.css             #   Tailwind v4 入口 + 主题 token
│   ├── layout.tsx              #   根布局（字体、Metadata、Providers）
│   ├── page.tsx                #   首页
│   ├── error.tsx               #   根错误边界
│   ├── loading.tsx             #   根加载状态
│   └── not-found.tsx           #   404 页面
├── components/
│   ├── ui/                     #   shadcn/ui 组件（CLI 管理，勿手动修改）
│   ├── auth/                   #   认证相关组件
│   ├── dashboard/              #   仪表盘组件
│   └── form/                   #   表单组件
├── lib/
│   ├── utils.ts                #   cn() 等工具函数
│   ├── api/                    #   请求客户端与接口封装
│   └── validations/            #   Zod Schema 定义
├── stores/                     #   Zustand Store（按功能拆分）
├── hooks/                      #   自定义 React Hooks
├── types/                      #   全局类型定义
├── constants/                  #   常量与配置值
├── providers/                  #   React Context Providers
├── public/                     #   静态资源
├── next.config.ts              #   Next.js 配置
├── tsconfig.json               #   TypeScript 配置（@/ 路径别名）
├── vitest.config.ts            #   测试配置
├── eslint.config.mjs           #   ESLint Flat Config
├── postcss.config.mjs          #   PostCSS（Tailwind v4）
├── components.json             #   shadcn/ui 配置
└── package.json                #   依赖与脚本
```

## 开发规范

### Server Component 与 Client Component

- 默认使用 **Server Component** — 仅在必要时添加 `'use client'`
- 数据获取在 Server Component 中完成，通过 props 向下传递
- Client Component 通过 props 接收数据，禁止在 useEffect 中获取数据

### 样式

- 使用 Tailwind v4 + CSS 变量（废弃 `tailwind.config.js`）
- 主题 token 在 `app/globals.css` 中通过 `@theme inline {}` 定义
- 遵循 shadcn/ui CSS 变量体系（`--background`、`--primary` 等）
- 禁止滥用任意值（如 `w-[732px]`），应抽象为 token

### 状态管理

- Zustand Store 按功能领域拆分（`stores/auth.ts`、`stores/ui.ts`）
- 始终使用 `devtools` + `immer` 中间件
- 仅对需要跨页面刷新持久化的数据使用 `persist`
- **禁止**在 Server Component 中使用 Zustand

### 表单

- 所有表单使用 React Hook Form + `zodResolver`
- Zod Schema 定义在 `lib/validations/` 目录
- 数据变更通过 Server Actions 提交

### 图片与链接

- 图片一律使用 `next/image`
- 内部链接一律使用 `next/link`

### 环境变量

- 客户端可访问：`NEXT_PUBLIC_` 前缀
- 仅服务端使用：无前缀

## 脚本命令

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动开发服务器（Turbopack） |
| `pnpm build` | 生产构建 |
| `pnpm start` | 启动生产服务器 |
| `pnpm lint` | 运行 ESLint |
| `pnpm lint:fix` | 自动修复 ESLint 问题 |
| `pnpm format` | Prettier 格式化 |
| `pnpm typecheck` | TypeScript 类型检查 |
| `pnpm test` | 运行 Vitest |
| `pnpm test:ui` | Vitest 可视化界面 |
| `pnpm test:coverage` | Vitest 覆盖率报告 |

## 性能目标

- LCP < 2.5s
- FID < 100ms
- CLS < 0.1
