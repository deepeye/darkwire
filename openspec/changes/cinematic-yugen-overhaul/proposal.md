## Why

觅奇当前的视觉设计像泛泛的内容聚合器——平面、均质、无氛围。首页直接跳入feed流缺少开场冲击力，3列等宽卡片千篇一律没有层次感，crimson红主色缺乏超自然叙事感，动效为零让页面像静态RSS阅读器。竞品分析显示：没有任何中国超自然平台做到了世界级电影感暗色UI，这是觅奇的核心差异化空间。需要将视觉体系从"技术感·平面·均质·静态"全面转为"幽玄感·深度·层次·显现"——像一部超自然电影的开场而非技术博客。

## What Changes

- **首页增加沉浸式Hero区**：全屏迷雾粒子背景 + Logo渐现动画 + 今日精选Featured Card，取代直接进入feed流
- **色彩体系重构** **BREAKING**：主色从crimson红(#C41E3A)改为幽青(#00ced1)；背景从灰黑(#131313)改为墨夜蓝黑(#0d0d2b)；边框从棕红改为幽青微光边；暗红(#8b0000)成为次级警示色(R18/热度)
- **卡片体系升级**：从3列等宽均质网格改为Featured(2列宽)+Standard(1列)+Compact穿插布局；卡片样式从普通Card改为Glassmorphic Card(低透明底+blur+幽青悬浮微光+3D lift)
- **分类展示重设计**：从小mono标签行改为玻璃卡片迷宫入口网格(emoji图标+描述+计数+幽青光悬浮效果)
- **三层动效体系**：Layer 0永续层(迷雾粒子+film grain+vignette)、Layer 1渐现层(scroll-triggered staggered reveal)、Layer 2交互层(hover 3D lift+spotlight+青光升起)
- **导航栏重构**：从标准毛玻璃改为超高透明度+超模糊+幽青底部光线电影感导航
- **新增依赖**：tsParticles(迷雾粒子)、Aceternity UI组件(Spotlight/Aurora/3D Card/Moving Border)、Magic UI(Shimmer Border/Marquee)

## Capabilities

### New Capabilities
- `hero-immersion`: 全屏沉浸式Hero区——迷雾粒子动画背景、Logo逐字显现、今日精选Featured Card、Spotlight鼠标追踪效果
- `glassmorphic-card-system`: Glassmorphic卡片体系——分级卡片(Featured/Standard/Compact)、玻璃态样式、幽青悬浮微光、3D lift动效、内容显现滑入
- `yugen-color-system`: 幽玄色彩体系——墨夜蓝黑底色、幽青主色叙事、暗红警示、沉金标记、鬼白文字、微光边框系统
- `category-portal-grid`: 分类迷宫入口网格——玻璃态分类卡片、emoji图标、悬浮幽青光升起效果
- `manifestation-animation`: 三层显现动效体系——永续层(粒子+grain+vignette)、渐现层(scroll staggered)、交互层(hover+spotlight)

### Modified Capabilities

## Impact

- **web/app/globals.css**: 色彩系统全面重构(@theme inline CSS变量)，半径/边框/阴影token调整
- **web/app/(dashboard)/page.tsx**: 首页结构从纯feed改为Hero+分类+瀑布流
- **web/components/feed/feed-card.tsx**: 卡片样式从普通Card改为Glassmorphic Card
- **web/components/feed/feed-stream.tsx**: 从等宽3列改为穿插布局
- **web/components/explore/category-grid.tsx**: 分类卡片改为迷宫入口样式
- **web/components/layout/top-nav.tsx**: 导航栏改为超高透明电影感
- **web/app/(dashboard)/layout.tsx**: 增加永续氛围层(迷雾粒子+vignette)
- **web/package.json**: 新增tsParticles依赖，引入Aceternity UI/Magic UI组件文件
- **所有使用primary/secondary/border token的组件**: 因色彩体系BREAKING变更需逐一适配