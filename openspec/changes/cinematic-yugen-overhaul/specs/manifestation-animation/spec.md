## ADDED Requirements

### Requirement: 永续氛围层(Layer 0)必须始终激活
系统SHALL在所有dashboard页面维持永续氛围层效果。永续层MUST包含三项效果：(1)迷雾粒子动画仅在Hero区域；(2)Film grain纹理叠加(4% opacity + mix-blend-mode: overlay)在全页面；(3)Vignette暗角径向渐变遮罩(radial-gradient从center transparent 50%到边缘rgba(0,0,0,0.8) 100%)在全页面。

#### Scenario: 永续层在dashboard页面渲染
- **WHEN** 用户访问任何dashboard页面(首页、探索、搜索、内容详情等)
- **THEN** Film grain纹理和Vignette暗角效果始终叠加在页面内容之上，创造电影质感

#### Scenario: Film grain在亮色模式
- **WHEN** 用户处于亮色模式
- **THEN** Film grain和Vignette效果不渲染(亮色模式保持干净简洁)

### Requirement: 渐现层(Layer 1)必须使用scroll-triggered staggered reveal
系统SHALL在内容卡片和分类卡片进入视口时触发渐现动画。渐现动画MUST使元素从 `opacity: 0 + translateY: 40px + scale: 0.95` 渐变到 `opacity: 1 + translateY: 0 + scale: 1`。同组元素MUST使用staggered延迟(nth-child * 60ms)。动画MUST使用spring-physics缓动 `cubic-bezier(0.2, 0.8, 0.2, 1)` 持续600ms。

#### Scenario: feed卡片滚动渐现
- **WHEN** 用户向下滚动，新一批feed卡片进入视口
- **THEN** 卡片以staggered延迟逐个渐现，每卡延迟60ms，从下方40px处滑入并微放大

#### Scenario: 分类卡片渐现
- **WHEN** 分类迷宫入口网格进入视口
- **THEN** 分类卡片同样以staggered延迟渐现，但从模糊(blur 20px→0)开始而非位移

### Requirement: 交互层(Layer 2)必须定义hover和active动效参数
系统SHALL定义统一的交互层动效参数。hover动效MUST使用 `cubic-bezier(0.2, 0.8, 0.2, 1)` 缓动，持续400ms。active/press动效MUST使元素 `scale(0.95)` 并快速回弹(200ms)。Focus状态MUST添加幽青色subtle glow。

#### Scenario: 卡片hover动效
- **WHEN** 用户hover在任何交互元素上(卡片、按钮、链接)
- **THEN** 元素以400ms spring-physics缓动过渡到hover状态

#### Scenario: 按钮按压动效
- **WHEN** 用户active(按压)按钮
- **THEN** 按钮缩小到95%并在200ms内回弹到100%

### Requirement: 特效层(Layer 3)必须定义Hero开场和焦点动画
系统SHALL在特定场景触发特效层动画。Hero开场MUST包含Logo逐字显现(hero-immersion spec)。R18确认模态框MUST使用视觉解锁效果(缩略图从blur(20px)渐清晰)。页面切换MUST可选使用黑幕过渡(opacity遮罩)。

#### Scenario: R18内容视觉解锁
- **WHEN** 用户确认18+年龄后进入R18内容
- **THEN** 内容缩略图从完全模糊(blur 20px)渐清晰(blur 0)的"视觉解锁"效果呈现，持续800ms