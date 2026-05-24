## ADDED Requirements

### Requirement: 卡片必须分为Featured、Standard、Compact三个视觉级别
系统SHALL将内容卡片分为三个视觉级别：Featured(2列宽度，大面积缩略图)、Standard(1列宽度，标准卡片)、Compact(半列宽度，紧凑卡片)。卡片级别MUST由数据驱动——后端标记的精选内容为Featured，其余为Standard，Compact用于热门列表等。

#### Scenario: 渲染不同级别的卡片
- **WHEN** feed流中包含不同级别的内容数据
- **THEN** Featured内容渲染为2列宽大卡片，Standard内容渲染为1列宽标准卡片，Compact内容渲染为紧凑小卡片

#### Scenario: 首页feed穿插布局
- **WHEN** 首页feed流加载内容列表
- **THEN** 卡片按规则穿插排列：第1位置为Featured(2列宽)，第2-4为Standard，第5为Featured，第6-8为Standard，形成节奏感

### Requirement: 所有卡片必须使用Glassmorphic样式
系统SHALL让所有内容卡片使用Glassmorphic视觉样式。卡片背景MUST为 `rgba(255,255,255,0.03)`，MUST使用 `backdrop-filter: blur(20px)`，边框MUST为 `rgba(0,206,209,0.08)` (1px solid)。卡片在暗色底色上MUST呈现"从暗中浮现"的视觉效果。

#### Scenario: 卡片在墨夜底色上的渲染
- **WHEN** 页面背景为墨夜蓝黑(#0d0d2b)
- **THEN** Glassmorphic卡片呈现半透明玻璃态效果，缩略图和信息层在微透明底+模糊效果上浮现

#### Scenario: 高对比度模式fallback
- **WHEN** 用户设备设置为高对比度模式(`prefers-contrast: high`)
- **THEN** 卡片fallback到solid背景色(`#1a1a2e`)，不使用backdrop-filter和低透明度

### Requirement: 卡片悬浮必须触发幽青微光和3D lift
系统SHALL在卡片hover时触发幽青微光和3D lift效果。hover状态MUST使卡片 `translateY(-8px) scale(1.02)`，MUST添加 `box-shadow: 0 20px 60px rgba(0,206,209,0.15)` 幽青微光和 `0 0 30px rgba(139,0,0,0.08)` 暗红底光。过渡MUST使用spring-physics缓动 `cubic-bezier(0.2, 0.8, 0.2, 1)` 持续400ms。

#### Scenario: 用户hover在内容卡片上
- **WHEN** 用户鼠标悬浮在Glassmorphic卡片上
- **THEN** 卡片向上浮起8px并微放大2%，幽青色光圈在卡片下方出现，暗红底光微弱可见

#### Scenario: 用户移开鼠标
- **WHEN** 用户鼠标离开卡片
- **THEN** 卡片平滑回落到原始位置，微光效果消失，过渡时长400ms

### Requirement: 卡片必须包含内容显现滑入效果
系统SHALL在卡片hover时让底部信息面板从下方滑入可见区域。信息面板(标题+分类+简介)初始状态MUST为 `translateY(100%)` 完全隐藏在缩略图下方，hover时MUST滑入到 `translateY(0)` 完全可见。

#### Scenario: Featured Card的悬浮信息显现
- **WHEN** 用户hover在Featured Card上
- **THEN** 底部信息面板从缩略图下方滑入可见，显示标题、分类徽章、简要描述

#### Scenario: Standard Card的悬浮信息显现
- **WHEN** 用户hover在Standard Card上
- **THEN** Standard Card的信息区域(标题+作者+统计)保持可见，但hover时增加幽青微光强调

### Requirement: 卡片必须包含电影感渐变遮罩
系统SHALL在所有包含缩略图的卡片上渲染电影感渐变遮罩。遮罩MUST为从底部到顶部的黑色渐变(从 `rgba(0,0,0,0.6)` 到 `transparent`)，MUST覆盖缩略图下半部分。遮罩MUST保证标题文字在缩略图上清晰可读。

#### Scenario: 缩略图卡片渲染
- **WHEN** 卡片包含内容缩略图
- **THEN** 缩略图下半部分覆盖渐变黑色遮罩，标题文字在遮罩区域清晰可读