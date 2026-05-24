# MobileApp — UniApp 3.x 跨平台脚手架

社交 / 内容类 UniApp 3.x（Vue 3.5+ Composition API + TypeScript strict）跨平台项目脚手架，支持微信小程序、App（iOS/Android）、H5 三端。

## 技术栈

| 类目 | 选型 |
|------|------|
| 框架 | UniApp 3.x + Vue 3.5+ Composition API |
| 语言 | TypeScript 5（strict 模式） |
| 构建 | Vite 5 + @dcloudio/vite-plugin-uni |
| UI | uView Plus 3.x（50+ 组件，SCSS 主题定制） |
| 状态管理 | Pinia + pinia-plugin-persistedstate |
| 包管理 | pnpm 9+ |
| Node.js | 20 LTS+ |

## 开发环境搭建

### 1. 安装依赖

```bash
# 需要 Node.js 20 LTS+ 和 pnpm 9+
corepack enable pnpm
pnpm install
```

### 2. 多平台运行

```bash
# 微信小程序（需微信开发者工具）
pnpm dev:mp-weixin

# H5 网页
pnpm dev:h5

# App（需 HBuilderX 或本地 CLI 打包）
pnpm dev:app
```

### 3. 微信小程序调试

1. 运行 `pnpm dev:mp-weixin`，产物输出到 `dist/dev/mp-weixin`
2. 打开微信开发者工具，导入 `dist/dev/mp-weixin` 目录
3. AppID 在 `src/manifest.json` 的 `mp-weixin.appid` 字段配置

### 4. 构建生产包

```bash
pnpm build:mp-weixin   # 微信小程序
pnpm build:h5           # H5 网页
pnpm build:app          # App 原生包
```

## 分包配置

微信小程序包体限制：主包 ≤2MB，总包 ≤20MB。

分包配置在 `src/pages.json` 的 `subPackages` 字段：

```
主包 (pages/)         — 首页、登录、我的
pages-user/          — 用户子包（资料、设置、关于）
pages-content/       — 内容子包（详情、发布、搜索）
```

`preloadRule` 配置首页加载时预下载内容子包。

新增页面时：
1. 在对应子包目录创建页面文件
2. 在 `pages.json` 的 `subPackages.pages` 中注册路由
3. 超过 2MB 的页面放子包，核心页面放主包

## 项目结构

```
src/
├── pages/              # 主包页面
│   ├── index/          # 首页（下拉刷新、骨架屏、列表）
│   ├── user/           # 我的页面
│   ├── login/          # 登录页（微信/手机号）
│   └── webview/        # 内嵌网页
│
├── pages-user/         # 用户分包
├── pages-content/      # 内容分包
│
├── components/
│   ├── base/           # 基础组件（Skeleton / LazyImage）
│   ├── layout/         # 布局组件（NavBar / SafeArea）
│   └── business/       # 业务组件（待扩展）
│
├── composables/        # Composition API 封装
│   ├── useAuth.ts      # 登录态 + 微信/手机号登录流程
│   ├── useRequest.ts   # 请求状态管理（loading/error/data）
│   ├── useLocation.ts  # 定位（含后台定位 / 权限引导）
│   ├── useRouter.ts    # 统一跳转（栈限制 / 参数序列化）
│
├── stores/             # Pinia Store
│   ├── modules/user.ts # 登录态 + Token + 用户信息
│   ├── modules/app.ts  # 主题 / 系统信息 / 网络状态
│   └── index.ts
│
├── api/                # 接口层
│   ├── types/          # 请求/响应 TypeScript 类型
│   ├── user.ts         # 用户相关 API
│   └── content.ts      # 内容相关 API
│
├── utils/
│   ├── request.ts      # uni.request 封装（拦截器/Token刷新/loading管理）
│   ├── platform.ts     # 条件编译统一封装（登录/支付/分享/推送）
│   ├── storage.ts      # Storage 封装（加密存储/统一key管理）
│   ├── validate.ts     # 表单校验（手机号/身份证/邮箱）
│   ├── format.ts       # 格式化（金额/日期/数字/文件大小）
│
├── styles/
│   ├── variables.scss  # Design Token（颜色/间距/字体/圆角/阴影）
│   ├── mixins.scss     # 混入（hairline/ellipsis/safe-area/flex）
│   └── common.scss     # 全局样式（reset + 通用类）
│
├── types/              # 全局类型声明
│   ├── global.d.ts     # ComponentCustomProperties + ImportMetaEnv
│   ├── uni.d.ts        # uni-app API 类型补充（plus/wx）
│
├── constants/
│   ├── api.ts          # API 路径 + Storage Keys
│   ├── enum.ts         # 业务枚举（OrderStatus/UserRole/ThemeMode）
│
├── App.vue             # 根组件（onLaunch 初始化）
├── main.ts             # 入口（Pinia 注册）
├── pages.json          # 路由 + tabBar + 分包 + easycom
└── manifest.json       # App/小程序平台配置 + 权限
```

## 核心封装说明

### 请求封装 (`src/utils/request.ts`)
- 基于 `uni.request` 的 Promise 封装，支持泛型返回类型
- 请求拦截：自动注入 `Authorization: Bearer {token}` + 设备信息 header
- 响应拦截：统一解包 `{ code, data, message }`，`code !== 0` 抛业务异常
- 401 处理：加入刷新队列，token 刷新完成后重放请求
- loading 管理：计数器模式，最后一个请求完成才隐藏 loading

### 平台差异封装 (`src/utils/platform.ts`)
- 所有平台特有代码通过条件编译隔离
- `platformLogin()` — 微信一键登录 / 手机号登录自动路由
- `platformPay()` — 微信支付 / 支付宝支付统一抽象
- `platformShare()` — 微信分享 / App 分享 / H5 Web Share API
- `setupPush()` — App 推送 / 微信订阅消息统一初始化
- 禁止在业务代码直接调用 `wx.*` / `my.*`，必须通过此封装层

### Token 管理
- accessToken：内存缓存 + `uni.setStorageSync`
- refreshToken：加密存储（XOR obfuscation）+ App 端 `plus.storage`
- 401 触发静默刷新队列，刷新失败 → 清除登录态 → 重定向登录页

## 工程化命令

```bash
pnpm lint           # ESLint + Prettier
pnpm format         # 格式化源码
pnpm type-check     # vue-tsc 类型检查
pnpm test           # Vitest 单元测试
pnpm test:coverage  # 测试覆盖率报告
```

Git 提交规范（commitlint）：
```
feat: 新功能
fix: 修复
docs: 文档
style: 格式
refactor: 重构
perf: 性能
test: 测试
build: 构建
ci: CI/CD
chore: 杂项
revert: 回退
```

## 发版流程

1. 修改 `src/manifest.json` 的 `versionName` 和 `versionCode`
2. `pnpm build:mp-weixin` → 微信开发者工具上传 → 提交审核
3. `pnpm build:app` → HBuilderX 或 CLI 离线打包 → 上架应用商店
4. `pnpm build:h5` → 部署 CDN / Nginx

## 注意事项

- 尺寸单位统一使用 rpx（750px 设计稿基准），H5 通过 Vite 插件转换
- 安全区域适配使用 `@include safe-area-bottom` mixin
- 1px 边框使用 `@include hairline` mixin（伪元素 + scaleY(0.5)）
- 页面栈最多 10 层，`useRouter().push()` 自动降级为 `redirectTo`
- 微信小程序分享需在页面 `onShareAppMessage` / `onShareTimeline` 配置