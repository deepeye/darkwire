## Context

觅奇(MiQi)是一个猎奇内容聚合平台，当前使用 Next.js 15 + React 19 + Tailwind v4 + Framer Motion 技术栈。现有视觉体系采用"暖纸vs电影 noir"双模式配色（crimson红主色+灰黑底色），但实际效果偏技术感，缺少超自然氛围。首页直接进入3列等宽feed流，无Hero开场区，卡片千篇一律，动效为零。

竞品分析结论：Creepypasta用深黑+血红纯恐怖美学，Mysterious Universe用深蓝黑+星空元素，Messynessychic用编辑式穿插布局，Moss & Fog用诗意神秘留白——但没有中国超自然平台做过世界级电影感暗色UI。觅奇的差异化空间在于：**幽玄(Yūgen)**美学——不是西方恐怖的直白，而是"深不可测的美"，像雾中轮廓、暗中微光。

## Goals / Non-Goals

**Goals:**
- 首页从"RSS阅读器感"转为"电影开场感"，第一眼冲击力
- 建立幽玄色彩叙事体系（墨夜底+幽青光+暗红血+沉金权），替代技术感的crimson+灰黑
- 卡片从均质网格转为层次分明穿插布局（Featured突出+小卡填充）
- 分类从技术标签行转为迷宫入口卡片（每个分类是一个"召唤入口"）
- 建立三层显现动效体系（永续氛围+渐现reveal+交互微光）

**Non-Goals:**
- 不改API后端或数据模型（纯前端视觉改造）
- 不改移动端(mobile/)——本change只覆盖web前端
- 不改内容详情页的内容布局逻辑（只改视觉样式层）
- 不做实时音效/声音系统（虽cool但非核心）
- 不做WebGL/Canvas沉浸式3D场景（性能风险太高，后续可选）
- 不改Auth页面和Creator Dashboard的布局（这些功能页面够用即可）

## Decisions

### D1: 色彩体系——幽青主色 vs 保持crimson红

**选择**: 主色从 `#C41E3A`(crimson) 改为 `#00ced1`(幽青cyan)

**原因**: crimson红是"按钮色"叙事——醒目但没有故事感。幽青是"暗中微光"叙事——在深黑底色上，青色光点像超自然现象的显现，视觉隐喻直接对齐产品定位。暗红(#8b0000)保留给R18和热度指标（"血"的隐喻），沉金(#c9a227)给创作者/分类标记（"权"的隐喻）。

**替代方案**: 保持crimson红只改底色——试过后结论是crimson在蓝黑底上过于刺眼，破坏幽玄平衡感。

### D2: Hero区——全屏迷雾粒子 vs 纯CSS渐变背景

**选择**: tsParticles迷雾粒子 + CSS vignette/grain叠加

**原因**: 纯CSS渐变无法创造真正的"雾中探索"氛围。tsParticles的大尺寸(50-200px)重模糊粒子以0.3速度漂移，配合CSS vignette暗角和4%opacity film grain纹理，形成电影质感。性能可控：限制20-50个粒子实例。

**替代方案**: 纯CSS animated gradient——视觉太"干净"，缺少深度和呼吸感。

### D3: 卡片体系——Glassmorphic vs Neumorphic vs 当前Card

**选择**: Glassmorphic Card（低透明底+blur+微光边）

**原因**: Neumorphic在暗色主题下可访问性差(WCAG不过)。Glassmorphic在深黑底上效果极好——半透明层创造深度感，`bg: rgba(255,255,255,0.03)` + `backdrop-filter: blur(20px)` + `border: rgba(0,206,209,0.08)` 在墨夜底色上产生"内容从暗中浮现"的视觉隐喻，完美匹配"显现"概念。

**替代方案**: 只改颜色不改卡片样式——视觉提升有限，卡片仍显"普通"。

### D4: 卡片布局——穿插瀑布流 vs 等宽3列网格 vs Masonry

**选择**: CSS Grid穿插布局（Featured 2col宽 + Standard 1col + 按数据驱动排列）

**原因**: Masonry(瀑布流)需要额外JS库(如react-masonry-css)且高度不规则影响阅读节奏。CSS Grid穿插用`grid-column: span 2`让Featured卡占2列宽，其余1列，简洁可控。第1、5、9位置自动为Featured（或按数据标记），保持视觉节奏。

**替代方案**: 完全Masonry——高度不一致增加扫描成本，不如规则穿插节奏感强。

### D5: 动效库——Framer Motion为主 vs GSAP ScrollTrigger

**选择**: Framer Motion（项目已有依赖）+ CSS scroll-driven animations补充

**原因**: Framer Motion已在项目依赖中，React生态原生集成好。CSS `animation-timeline: view()` (Chrome 115+)可做scroll-triggered渐现，无需额外库。GSAP ScrollTrigger功能更强但引入新重度依赖且与React 19并发模式有摩擦风险。

**替代方案**: GSAP——功能强大但增加依赖体积和React集成复杂度，当前需求Framer Motion足够。

### D6: 第三方组件——Aceternity UI/Magic UI copy-paste vs npm包

**选择**: Copy-paste组件文件到 `web/components/ui/acuity/` 和 `web/components/ui/magic/`

**原因**: Aceternity UI和Magic UI都是copy-paste设计(非npm包)，直接放入项目可自由定制且不增加依赖树。只引入需要的组件：Spotlight, 3D Card, Moving Border, Shimmer Border, Marquee, Text Generate Effect。

**替代方案**: npm安装——这些库不提供npm包，且copy-paste方式更可控。

## Risks / Trade-offs

- **[色彩BREAKING变更]** → 所有使用`primary`/`secondary`/`border` CSS变量的组件需逐一适配。通过在globals.css中统一改token值，大多数组件通过Tailwind class自动适配，但硬编码颜色的style属性需手动修复。
- **[tsParticles性能]** → 20-50个大尺寸粒子在低端设备可能卡顿。Mitigation: 检测设备性能(Promise.race timeout)，低端设备fallback到纯CSS渐变背景。
- **[Glassmorphic可访问性]** → blur效果在高对比度模式下失效。Mitigation: `@media (prefers-contrast: high)` fallback到solid card背景。
- **[暗色模式适配工作量]** → Light模式需同步调整（暖纸底色改为浅色调配幽青点缀）。Mitigation: Light模式保持简洁，只调整primary色为深青而非crimson，不引入粒子效果。
- **[新组件维护]** → Copy-paste的Aceternity/Magic UI组件需随项目升级手动维护。Mitigation: 隔离在ui/acuity/和ui/magic/目录，不改动内部逻辑，只调整样式token映射。