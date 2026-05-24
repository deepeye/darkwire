## ADDED Requirements

### Requirement: Hero区域必须作为首页首屏呈现
系统SHALL在首页(`/`)首屏位置渲染全屏沉浸式Hero区域，取代当前直接进入feed流的设计。Hero区域MUST占据100vh视口高度，在Hero下方才开始feed内容流。

#### Scenario: 用户首次访问首页
- **WHEN** 用户访问 `/` 路径
- **THEN** 首屏显示全屏Hero区域（100vh高度），包含迷雾粒子动画背景、觅奇Logo逐字显现动画、副标题"探索未知，发现神秘"、今日精选Featured Card

#### Scenario: 用户向下滚动离开Hero
- **WHEN** 用户滚动超过Hero区域高度
- **THEN** Hero区域平滑过渡到feed内容区域，导航栏保持sticky在顶部

### Requirement: Hero区域必须包含迷雾粒子动画背景
系统SHALL在Hero区域渲染tsParticles迷雾粒子动画。粒子MUST为50-200px大尺寸、重模糊(blur 15px)、低透明度(0.05-0.2)、以0.3速度缓慢漂移。粒子颜色MUST为白色系(#ffffff到#cccccc)。粒子实例数量MUST限制在20-50个以保证性能。

#### Scenario: 正常设备渲染迷雾粒子
- **WHEN** 用户在正常性能设备上访问首页Hero区
- **THEN** Hero区显示20-50个大尺寸重模糊白色粒子缓慢漂移的迷雾动画效果

#### Scenario: 低性能设备fallback
- **WHEN** 用户在低性能设备上访问首页Hero区（tsParticles初始化超时）
- **THEN** Hero区fallback到纯CSS渐变动画背景（从墨夜蓝黑到深紫的缓慢渐变过渡）

### Requirement: Hero区域必须包含Logo逐字显现动画
系统SHALL将"觅奇"Logo文字以逐字显现动画呈现。每个字符MUST按序渐现（opacity 0→1 + blur 20px→0），字符间MUST有80ms延迟间隔。动画MUST使用spring-physics缓动曲线(cubic-bezier(0.2, 0.8, 0.2, 1))。

#### Scenario: Logo动画呈现
- **WHEN** Hero区域加载完成
- **THEN** "觅奇"两个字符依次显现，第1字延迟0ms，第2字延迟80ms，每字从完全模糊/透明渐变到清晰/可见

### Requirement: Hero区域必须包含今日精选Featured Card
系统SHALL在Hero区域中央或偏下位置渲染一张今日精选Featured Content Card。此卡MUST使用glassmorphic-card-system的Featured卡片样式（2列宽度），MUST显示精选内容的缩略图+标题+分类+简介。Featured CardMUST有电影感渐变遮罩覆盖(从底部black/60渐变)。

#### Scenario: 存在精选内容时显示Featured Card
- **WHEN** 后端返回了今日精选内容数据
- **THEN** Hero区在Logo动画完成后渐现一张Featured Card，显示精选内容的核心信息

#### Scenario: 无精选内容时的处理
- **WHEN** 后端未返回今日精选内容数据
- **THEN** Hero区显示"探索未知"入口按钮替代Featured Card，引导用户进入探索页

### Requirement: Hero区域必须包含Spotlight鼠标追踪效果
系统SHALL在Hero区域实现Spotlight鼠标追踪光圈效果。光圈MUST跟随鼠标位置移动，MUST为径向渐变(从幽青色中心到透明边缘)，MUST有600px半径。光圈MUST仅限于Hero区域范围内。

#### Scenario: 鼠标在Hero区域内移动
- **WHEN** 用户鼠标在Hero区域内移动
- **THEN** 一个幽青色径向渐变光圈(600px半径)跟随鼠标位置，照亮鼠标附近的区域内容

#### Scenario: 鼠标离开Hero区域
- **WHEN** 用户鼠标移出Hero区域边界
- **THEN** Spotlight光圈平滑消失(opacity过渡)，不影响feed区域