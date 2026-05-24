## ADDED Requirements

### Requirement: 分类展示必须使用玻璃卡片迷宫入口网格
系统SHALL将分类展示从当前mono字体标签行改为Glassmorphic卡片迷宫入口网格。每个分类MUST渲染为独立的玻璃态卡片入口，包含emoji图标、分类名称、一句话描述、内容计数徽章。卡片MUST使用glassmorphic-card-system的样式规范(低透明底+blur+幽青微光边)。

#### Scenario: 分类入口网格渲染
- **WHEN** 用户访问首页分类区域或探索页
- **THEN** 分类以5列响应式网格(sm:2列, md:3列, lg:5列)呈现，每张卡片为Glassmorphic迷宫入口样式

#### Scenario: 分类卡片内容展示
- **WHEN** 渲染单个分类入口卡片
- **THEN** 卡片包含：emoji图标(居中大尺寸)、分类名称(下方)、一句话描述(小字)、内容计数徽章(右上角沉金样式)

### Requirement: 分类卡片悬浮必须触发幽青光升起效果
系统SHALL在分类入口卡片hover时触发幽青光从底部升起效果。hover状态MUST使卡片底部出现幽青色光晕(box-shadow从底部扩展)，MUST同时触发3D lift效果(translateY(-6px))，MUST使用manifestation-animation的交互层缓动参数。

#### Scenario: 鼠标悬浮在分类入口卡片上
- **WHEN** 用户鼠标悬浮在某分类入口卡片上
- **THEN** 卡片底部升起幽青色光晕效果，卡片微浮起6px，整体呈现"召唤你进入"的视觉隐喻

#### Scenario: 鼠标离开分类入口卡片
- **WHEN** 用户鼠标移开
- **THEN** 光晕效果平滑消退，卡片回落，过渡时长400ms

### Requirement: 分类入口网格必须作为首页Hero后的首段内容
系统SHALL将分类入口网格放置在首页Hero区域下方，作为feed流之前的第一个内容段。分类网格MUST在首页和探索页均可用。

#### Scenario: 首页内容顺序
- **WHEN** 用户访问首页并向下滚动超过Hero区域
- **THEN** 首先看到分类迷宫入口网格，然后是内容feed瀑布流