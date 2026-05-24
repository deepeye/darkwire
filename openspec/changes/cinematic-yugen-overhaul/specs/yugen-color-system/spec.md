## ADDED Requirements

### Requirement: 暗色模式底色必须为墨夜蓝黑
系统SHALL将暗色模式的页面底色从当前灰黑(#131313)改为墨夜蓝黑(#0d0d2b)。墨夜蓝黑MUST作为 `--background` CSS变量的暗色模式值。所有页面容器MUST使用此底色渲染。

#### Scenario: 暗色模式页面渲染
- **WHEN** 用户处于暗色模式
- **THEN** 页面背景色为墨夜蓝黑(#0d0d2b)，呈现深空/深夜感而非技术灰黑感

### Requirement: 主色必须从crimson红改为幽青cyan
系统SHALL将主色(primary)从当前crimson红(#C41E3A)改为幽青cyan(#00ced1)。此变更MUST影响所有使用 `--primary` CSS变量的组件：按钮、链接、强调色、hover状态。暗色模式和亮色模式的primaryMUST都使用幽青cyan(#00ced1)。

#### Scenario: 按钮颜色变更
- **WHEN** 渲染使用primary色的按钮(如登录按钮、操作按钮)
- **THEN** 按钮背景色为幽青cyan(#00ced1)，文字为深色(#0d0d2b)

#### Scenario: 亮色模式primary色
- **WHEN** 用户处于亮色模式
- **THEN** primary色同样为幽青cyan(#00ced1)，按钮文字为墨夜蓝黑(#0d0d2b)保证对比度

### Requirement: 暗红必须成为次级警示色
系统SHALL将暗红(#8b0000)定义为次级警示色，专用于R18标记、热度指标和危险/警告场景。暗红MUST作为 `--destructive` 或新增 `--warning` CSS变量值。暗红MUST不再作为primary主色使用。

#### Scenario: R18内容标记
- **WHEN** 渲染包含R18内容标记的卡片
- **THEN** R18徽章使用暗红(#8b0000)色，表达"血/危险"隐喻而非主色按钮感

#### Scenario: 热度指标渲染
- **WHEN** 渲染内容热度统计(浏览量、点赞等)
- **THEN** 高热度指标使用暗红(#8b0000)强调，低热度使用muted色

### Requirement: 沉金必须保留为分类和创作者标记色
系统SHALL将沉金(#c9a227)保留为secondary色，专用于分类徽章和创作者/权威标记。沉金MUST在暗色模式下保持当前值不变，在亮色模式下保持当前值不变。

#### Scenario: 分类徽章渲染
- **WHEN** 渲染内容分类徽章(怪谈、灵异、UFO等)
- **THEN** 徽章使用沉金(#c9a227)背景+边框，表达"权威/古老知识"隐喻

### Requirement: 边框系统必须改为幽青微光边
系统SHALL将暗色模式的边框色从当前棕红(#5B4040)改为幽青微光边 `rgba(0,206,209,0.08)`。亮色模式边框MUST改为 `rgba(0,206,209,0.15)` 保持可读性。所有使用 `--border` CSS变量的组件MUST自动适配。

#### Scenario: 暗色模式边框渲染
- **WHEN** 在暗色模式下渲染任何带边框的组件(卡片、输入框、分隔线)
- **THEN** 边框为极低透明度幽青微光线(rgba(0,206,209,0.08))，呈现科幻神秘质感

#### Scenario: 亮色模式边框渲染
- **WHEN** 在亮色模式下渲染边框组件
- **THEN** 边框为稍高透明度幽青线(rgba(0,206,209,0.15))，保证亮底上的可读性

### Requirement: 卡片底色必须适配新色彩体系
系统SHALL将暗色模式卡片底色从当前纯黑(#1A1A1A)改为稍深的蓝黑(#1a1a2e)，配合墨夜底色创造微妙层次感。亮色模式卡片底色MUST保持当前纯白(#FFFFFF)不变。

#### Scenario: 暗色模式卡片底色
- **WHEN** 在暗色模式下渲染卡片容器
- **THEN** 卡片底色为蓝黑(#1a1a2e)，在墨夜底色(#0d0d2b)上形成微妙可辨的层次