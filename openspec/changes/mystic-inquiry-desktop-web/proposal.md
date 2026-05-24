## Why

猎奇内容聚合平台（觅奇/Mystic Inquiry）已有完整的 Stitch 设计系统（Cinematic Noir 风格），但 web/ 目录仍是一个通用脚手架（neutral 色板、Geist 字体、空 shadcn 组件），无法承载品牌化的暗色内容聚合体验。需要将设计系统落地为可运行的 PC 端前端，用 mock 数据填充内容，为后续对接真实 API 做好架构准备。

## What Changes

- **BREAKING**: 替换 globals.css 全部色板变量 → Noir 双模式色板（dark 严格遵循设计，light 推导 warm-paper 方案）
- **BREAKING**: 替换字体系统 → Space Grotesk（标题）+ Manrope（正文）+ JetBrains Mono（标签/元数据）
- 安装 shadcn 核心组件（Button, Card, Input, Badge, Tabs, Dialog, DropdownMenu, Avatar, Separator, Toast, Skeleton）并适配 Noir 主题
- 配置 MSW（Mock Service Worker）拦截层 + 预置 mock JSON 数据
- 调整主题默认值 → defaultTheme: "dark"，保留双模式切换能力
- 创建页面路由骨架：首页 /、登录 /login、探索 /explore、内容详情 /content/:id、AI 搜索 /search、创作者数据中心 /creator/data、内容管理 /creator/content、内容发布 /creator/publish、收益中心 /creator/revenue、提现 /creator/withdrawal、个人主页 /user/:id
- 实现首页信息流（Feed Stream）核心页面，含导航栏、分类标签、内容卡片
- 清理不属于本产品的 items 相关代码

## Capabilities

### New Capabilities

- `noir-theme`: 双模式主题系统（dark: Cinematic Noir, light: Warm Paper），含色板、字体、圆角、间距 token
- `msw-mock-layer`: MSW mock 数据拦截层，按 domain 分 handler（auth, content, creator, revenue, user），含静态 JSON 数据文件
- `content-feed`: 首页信息流 — 卡片式内容展示、分类筛选、分页加载、hover 交互（红色边框发光）
- `site-navigation`: 站点导航架构 — 顶部导航栏（首页/浏览场景）+ 侧边栏导航（创作者场景）
- `auth-pages`: 登录/注册页面 — 暗色背景 + Blood Red 按钮，表单验证 + mock 登录
- `explore-discover`: 探索与发现页面 — 话题分类 + 热门推荐 + 分类浏览
- `content-detail`: 内容详情页 — 视频详情（桌面端设计），含播放区、互动区、推荐区
- `creator-workspace`: 创作者工作区 — 数据中心、内容管理、发布流程、收益中心、提现流程（统一侧边栏导航）
- `ai-search`: AI 智能对话搜索 — 对话式搜索界面，含搜索框、结果展示、历史记录
- `user-profile`: 用户个人主页 — 他人视角的资料页，含关注、内容列表

### Modified Capabilities

（无现有 spec 需修改）

## Impact

- **CSS**: globals.css 全面重写（色板、字体变量、间距/圆角 token）
- **字体**: layout.tsx 字体加载从 Geist → Space Grotesk / Manrope / JetBrains Mono
- **shadcn**: components/ui/ 从空目录 → 10+ 核心组件，需 Noir 主题适配
- **路由**: app/ 目录结构大幅扩展，新增 7+ 页面路由
- **Mock**: 新增 src/mocks/ 目录（handlers + data），开发环境自动激活
- **删除**: lib/api/items.ts、components/dashboard/item-list.tsx 及相关代码
- **依赖**: MSW 从 devDependency → 实际配置并运行；新增 next/font/google 字体包
- **主题**: ThemeProvider defaultTheme 从 "system" → "dark"