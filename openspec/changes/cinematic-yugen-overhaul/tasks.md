## 1. 色彩体系重构 (yugen-color-system)

- [ ] 1.1 修改 `web/app/globals.css` 的 `@theme inline` CSS变量：暗色模式 background 从 #131313 改为 #0d0d2b，primary 从 #C41E3A 改为 #00ced1，card 从 #1A1A1A 改为 #1a1a2e，border 从 #5B4040 改为 rgba(0,206,209,0.08)
- [ ] 1.2 修改亮色模式的 border 从 #D4D0CC 改为 rgba(0,206,209,0.15)，primary 保持 #00ced1
- [ ] 1.3 修改 accent 暗色值从 #242424 改为配合新底色的中性暗值(如 #1a1a2e+10)
- [ ] 1.4 添加 --destructive 变量为 #8b0000 (暗红警示色)
- [ ] 1.5 全量搜索硬编码颜色值(#C41E3A, crimson, #5B4040等)并逐一替换为CSS变量引用

## 2. 永续氛围层 (manifestation-animation Layer 0)

- [ ] 2.1 创建 `web/components/effects/film-grain.tsx` — 全页面的noise纹理overlay组件(4% opacity + mix-blend-mode: overlay)，亮色模式不渲染
- [ ] 2.2 创建 `web/components/effects/vignette.tsx` — 全页面径向渐变暗角遮罩(radial-gradient center transparent → edge rgba(0,0,0,0.8))，亮色模式不渲染
- [ ] 2.3 在 `web/app/(dashboard)/layout.tsx` 中引入 FilmGrain + Vignette 组件作为永续背景层

## 3. 导航栏电影感重构

- [ ] 3.1 修改 `web/components/layout/top-nav.tsx` 样式：背景改为 rgba(13,13,43,0.6) + backdrop-filter:blur(24px) + 底部幽青微光线 border-bottom rgba(0,206,209,0.06)
- [ ] 3.2 修改导航栏Logo和链接颜色适配新primary色(幽青cyan)
- [ ] 3.3 修改登录按钮样式适配新primary色

## 4. Hero沉浸区 (hero-immersion)

- [ ] 4.1 安装 tsParticles 依赖：`pnpm add @tsparticles/react @tsparticles/slim`
- [ ] 4.2 创建 `web/components/effects/fog-particles.tsx` — tsParticles迷雾粒子配置(大尺寸50-200px + blur15px + 0.05-0.2 opacity + 0.3速度 + 20-50实例 + 性能fallback逻辑)
- [ ] 4.3 创建 `web/components/effects/spotlight.tsx` — Aceternity UI Spotlight组件copy-paste，鼠标追踪幽青径向渐变光圈(600px半径)
- [ ] 4.4 创建 `web/components/hero/hero-section.tsx` — 全屏Hero区(100vh)：迷雾粒子背景 + Spotlight光圈 + FilmGrain/Vignette + Logo逐字显现动画 + 副标题 + 今日精选Featured Card插槽
- [ ] 4.5 创建 `web/components/hero/logo-reveal.tsx` — "觅奇"逐字显现动画(每字80ms延迟 + blur→clear + opacity渐现 + spring-physics easing)
- [ ] 4.6 修改 `web/app/(dashboard)/page.tsx`：首页结构从纯feed改为 HeroSection → CategoryPortalGrid → FeedStream

## 5. Glassmorphic卡片体系 (glassmorphic-card-system)

- [ ] 5.1 创建 `web/components/ui/acuity/3d-card.tsx` — Aceternity UI 3D Card Effect copy-paste组件
- [ ] 5.2 重构 `web/components/feed/feed-card.tsx` — 应用Glassmorphic样式(rgba(255,255,255,0.03)底 + blur20px + rgba(0,206,209,0.08)边框)，添加3D lift hover(translateY(-8px) + scale(1.02) + 幽青微光shadow)，添加电影感渐变遮罩(bg-gradient-to-t from-black/60)
- [ ] 5.3 重构 `web/components/feed/feed-stream.tsx` — 从等宽3列grid改为穿插布局(CSS Grid + Featured span 2列 + Standard 1列)，定义穿插规则(第1、5、9位Featured)
- [ ] 5.4 为Featured Card创建 `web/components/feed/featured-card.tsx` — 2列宽大卡+内容显现滑入效果(hover时信息面板从底部滑入)
- [ ] 5.5 为Compact Card创建 `web/components/feed/compact-card.tsx` — 小卡片用于热门列表/推荐侧边栏

## 6. 分类迷宫入口网格 (category-portal-grid)

- [ ] 6.1 创建 `web/components/home/category-portal-grid.tsx` — Glassmorphic分类入口卡片网格(sm:2/md:3/lg:5列响应式)，每卡包含emoji+名称+描述+计数徽章
- [ ] 6.2 创建 `web/components/home/category-portal-card.tsx` — 单个分类入口卡片(Glassmorphic样式 + 幽青光升起hover效果 + 3D lift translateY(-6px) + 400ms过渡)
- [ ] 6.3 修改探索页 `web/components/explore/category-grid.tsx` 替换为CategoryPortalGrid样式

## 7. 渐现动效 (manifestation-animation Layer 1)

- [ ] 7.1 创建 `web/components/effects/reveal-on-scroll.tsx` — Framer Motion scroll-triggered reveal容器(IntersectionObserver + opacity/translateY/scale staggered动画 + nth-child 60ms延迟 + 600ms spring-physics)
- [ ] 7.2 在FeedStream中包裹每个FeedCard为RevealOnScroll容器
- [ ] 7.3 在CategoryPortalGrid中包裹每个CategoryPortalCard为RevealOnScroll容器(使用blur→clear而非位移)

## 8. 交互层动效统一 (manifestation-animation Layer 2)

- [ ] 8.1 在 `web/app/globals.css` 中添加全局交互过渡CSS：hover使用400ms cubic-bezier(0.2,0.8,0.2,1)，active使用scale(0.95)+200ms回弹，focus使用幽青subtle glow
- [ ] 8.2 修改 `web/components/feed/feed-card.tsx` hover效果从inset crimson glow改为幽青微光+3D lift

## 9. 特效层动效 (manifestation-animation Layer 3)

- [ ] 9.1 修改 `web/components/content/age-confirmation-modal.tsx` R18确认模态框：确认后缩略图从blur(20px)→blur(0)的视觉解锁效果(800ms过渡)
- [ ] 9.2 创建 `web/components/effects/page-transition.tsx` — 可选黑幕过渡效果(opacity遮罩)用于页面切换

## 10. 组件适配和全局验证

- [ ] 10.1 搜索所有使用 --primary/--secondary/--border CSS变量的组件，确认新色彩值适配后视觉正确
- [ ] 10.2 修改 `web/components/feed/category-chips.tsx` 分类标签行——确认是否保留(首页已有迷宫入口)或降级为辅助filter
- [ ] 10.3 修改 `web/components/explore/trending-section.tsx` 热门区域卡片样式适配Glassmorphic
- [ ] 10.4 修改 `web/components/search/ai-chat.tsx` AI搜索页适配新色彩体系
- [ ] 10.5 修改 `web/components/content/content-detail-page相关组件` 内容详情页适配新色彩体系
- [ ] 10.6 运行 `pnpm typecheck && pnpm lint` 确认无类型/lint错误
- [ ] 10.7 启动dev server全页面视觉验证：暗色模式+亮色模式逐页检查色彩/卡片/动效/氛围效果