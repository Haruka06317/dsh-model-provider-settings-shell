---
name: "DSH 模型接入设置页空壳"
description: "继承 DSH 宿主视觉语言的 Operate 型账号优先设置页演示。"
colors:
  primary: "var(--dsw-alias-brand-primary)"
  primary-action: "var(--dsw-alias-button-primary-fill)"
  primary-action-hover: "var(--dsw-alias-button-primary-hover)"
  text-primary: "var(--dsw-alias-label-primary)"
  text-secondary: "var(--dsw-alias-label-secondary)"
  text-tertiary: "var(--dsw-alias-label-tertiary)"
  text-on-primary: "var(--dsw-alias-label-primary-inverted)"
  surface-base: "var(--dsw-alias-bg-base)"
  surface-panel: "var(--dsw-alias-bg-layer-1)"
  surface-subtle: "var(--dsw-alias-bg-layer-2)"
  border-control: "var(--dsw-alias-border-l3)"
  divider: "var(--dsw-alias-settings-card-stroke)"
  divider-tab: "var(--dsw-alias-border-l2)"
  hover: "var(--dsw-alias-interactive-bg-hover)"
  success: "var(--dsw-alias-state-success-primary)"
typography:
  headline:
    fontSize: "20px"
    fontWeight: 600
    lineHeight: "28px"
  title:
    fontSize: "14px"
    fontWeight: 600
  body:
    fontSize: "13px"
    lineHeight: 1.6
  helper:
    fontSize: "12px"
    lineHeight: 1.6
  table-label:
    fontSize: "12px"
    fontWeight: 500
  code:
    fontFamily: "var(--dsh-font-family-code-default)"
    fontSize: "11px"
  map-label:
    fontSize: "11px"
  stat:
    fontSize: "18px"
    fontWeight: 600
rounded:
  control: "var(--dsw-radius-md, 6px)"
  hero: "var(--dsw-radius-panel, 12px)"
  section: "var(--dsw-radius-xl, 12px)"
  pill: "999px"
spacing:
  page: "24px"
  page-narrow: "16px"
  hero: "20px"
  hero-narrow: "16px"
  section-gap: "16px"
  section: "18px"
  section-narrow: "14px"
  row-y: "12px"
  gutter: "16px"
  control-gap: "8px"
  field-top: "14px"
components:
  hero-panel:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.hero}"
    padding: "{spacing.hero}"
  section-panel:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.section}"
    padding: "{spacing.section}"
  status-chip:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.helper}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  button-primary:
    backgroundColor: "{colors.primary-action}"
    textColor: "{colors.text-on-primary}"
    rounded: "{rounded.control}"
    padding: "5px 12px"
    height: "32px"
  button-primary-hover:
    backgroundColor: "{colors.primary-action-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.control}"
    padding: "5px 12px"
    height: "32px"
  field:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.control}"
    padding: "6px 10px"
    height: "34px"
  tab:
    backgroundColor: "transparent"
    textColor: "{colors.text-secondary}"
    padding: "4px 12px"
    height: "30px"
  tab-selected:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    padding: "4px 12px"
    height: "30px"
  auth-tab:
    backgroundColor: "transparent"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.control}"
    padding: "3px 12px"
    height: "28px"
  auth-tab-selected:
    backgroundColor: "{colors.hover}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.control}"
    padding: "3px 12px"
    height: "28px"
  toggle:
    backgroundColor: "{colors.surface-subtle}"
    rounded: "{rounded.pill}"
    width: "38px"
    height: "22px"
  toggle-checked:
    backgroundColor: "{colors.primary-action}"
    rounded: "{rounded.pill}"
    width: "38px"
    height: "22px"
  feedback-success:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.success}"
    typography: "{typography.helper}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
  qr-placeholder:
    backgroundColor: "{colors.surface-base}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.control}"
    padding: "16px"
    width: "180px"
    height: "180px"
---

# Design System: DSH 模型接入设置页空壳

## Overview

**Creative North Star: “安静的账号工作面”**

这是一个 Operate 型设置页：用户检查账号到网关、模型的共享结构，试用主要控件，并始终知道自己仍在演示空壳中。视觉表达服从扫读、操作与状态辨识；页面沿用 DSH 宿主的主题、字体、圆角、阴影与控件密度，不建立另一套品牌世界。

账号是默认页签。页头以“账号 → 网关 → 模型”链路图交代结构，其下是四个下划线页签与纵向排列的分层设置面板。品牌色只承担主操作、当前页签、链路起点和焦点；浅色与深色主题均由宿主变量驱动。所有账号与模型动作都必须保持“当前页面已变化，但没有读取、请求、跳转或持久化”的诚实语义。

**Key Characteristics:**
- 账号优先的 DSH 原生设置界面，而非独立产品门户。
- 最大宽度 980px 的内容列，24px 桌面与 16px 窄屏页面 padding。
- 13px 正文、12px 辅助文字、20/28px 页面标题与 14px 区块标题。
- 页头链路图、分层设置面板、四个下划线主页签与局部登录方式页签。
- 32px 按钮、34px 输入/选择控件、180px 二维码占位。
- 中英文文案、键盘与 ARIA 支持、可聚焦表格滚动区和减少动态效果适配。
- 明确的“演示但不持久化”反馈，不制造已扫描、已登录或已保存的假象。

**记录边界：** 本文仅固化当前 `lib/client.js` 已实现的设置页。非目标包括模型后端与 provider 注册、真实模型调用或网络请求、真实本地凭证扫描、真实短信/扫码/浏览器登录、API Key 或其他密钥输入、真实凭据读取/写入、DSH 配置写入、输入区胶囊，以及任何非设置页 UI。本文不是这些能力的预留承诺。

**证据基线：** [主实现](src/client.js#L94-L177)、[账号与反馈实现](src/client.js#L249-L398)、[纯逻辑](src/logic.js)、[构建脚本](scripts/build.mjs)、[说明与非目标](README.md#L5-L24)、[当前方向契约](.impeccable/surfaces/lib-client-js.md)。当前真实截图证据：[账号桌面](../../.impeccable/review/radix-accounts.png)、[模型页](../../.impeccable/review/radix-models.png)、[显示页](../../.impeccable/review/radix-display.png)、[390px 窄屏](../../.impeccable/review/radix-mobile.png)、[深色主题](../../.impeccable/review/radix-dark.png)。均为 Radix 版在隔离 DSH + 独立 Chrome 中的真实渲染；截图中的宿主导航与设置弹窗不纳入本插件范围。

## Colors

颜色来自 DSH 的 `--dsw-alias-*` 语义变量；同一组件在浅色与深色主题中保持相同角色，不在插件层另写固定色值。

### Primary

- **宿主品牌色**（`{colors.primary}`）：用于当前主页签下边线、链路图起点、输入光标和键盘焦点轮廓。
- **主操作填充**（`{colors.primary-action}`）：用于扫描账号、登录、获取二维码与打开登录页等当前流程主按钮，以及开关选中态；悬停使用 `{colors.primary-action-hover}`。
- **主操作反色文字**（`{colors.text-on-primary}`）：保证主按钮文字随宿主主题切换。

### Neutral

- **主要文字**（`{colors.text-primary}`）：页面标题、区块标题、行标签、账号名称、输入值和按钮文字。
- **次要文字**（`{colors.text-secondary}`）：说明、提示、未选中页签、表头、状态、链路节点与账号元信息。
- **三级文字**（`{colors.text-tertiary}`）：仅用于模型 ID 这类次级标识。
- **基础表面**（`{colors.surface-base}`）：输入、选择、普通按钮、局部登录页签条、链路节点与二维码占位的表面。
- **面板表面**（`{colors.surface-panel}`）：页头、功能区块与全局反馈的面板层。
- **弱层表面**（`{colors.surface-subtle}`）：文本选区、状态胶囊与未选中开关背景。
- **控件描边**（`{colors.border-control}`）：输入、选择、按钮、局部登录页签条和链路节点的边界。
- **区块分隔线**（`{colors.divider}`）：页头、区块、反馈、设置行、账号行、表格行与统计项的描边或细分隔。
- **页签基线**（`{colors.divider-tab}`）：主页签条底部基线与状态胶囊描边。
- **交互悬停层**（`{colors.hover}`）：普通按钮悬停与当前登录方式页签背景。

### Status

- **预览成功**（`{colors.success}`）：用于明确声明“未读取/未发送/未请求/未打开/未写入”的全局反馈，以及仅当前页面生效的账号和显示状态变化。

**宿主变量规则。** 不为浅色或深色主题复制十六进制色板，不以透明度叠色冒充新的语义色；新增状态必须先映射到宿主已有的角色。

## Typography

**Display Font:** 无独立展示字体。
**Body Font:** 继承 DSH 宿主字体。
**Label/Mono Font:** 模型 ID 使用宿主代码字体变量（`var(--dsh-font-family-code-default)`）；其余标签不另设字体。

**Character:** 字体不制造品牌声量，层级由有限的字号、600 字重和次要文字颜色完成。中英文共享相同尺寸与行高，不为任一语言替换字体。

### Hierarchy

- **Headline**（600，20px / 28px）：页面唯一主标题；允许平衡换行，不放大成营销标题。
- **Title**（600，14px）：本地账号、添加账号、模型目录、点数余额、本地用量和显示等区块标题。
- **Body**（继承字重，13px / 1.6）：正文、行标签、按钮、页签、字段值、账号名称与模型名称。
- **Helper**（继承字重，12px / 1.6）：页面限制说明、状态、反馈、账号元信息、二维码提示与空状态。
- **Table Label**（500，12px）：模型表头；表格单元格同样以 12px 为基准，模型名称回到 13px。
- **Code**（11px，宿主代码字体）：可换行的模型 ID，不用于普通说明文字。
- **Map Label**（11px）：账号、网关、模型三个链路节点标签。
- **Stat**（600，18px）：本地用量的零值统计，配合等宽数字特性保持位数对齐。

**继承优先规则。** 不声明新的字体家族、字体文件或字重体系；除已列出的层级外，不为单个面板发明展示字号。

## Layout

页面是居中的内容列：宽度 100%、最大宽度 980px，桌面 padding 为 24px。页头是一块双列网格面板：左侧为主标题、状态与限制说明，右侧为链路图；两列间距 24px，面板 padding 为 20px。

链路图由账号、网关、模型三个节点组成，节点为 11px 圆点与 11px 标签，节点间以 34px 长、1px 高的细线连接。第一个节点使用品牌色，其余节点使用控件描边色。

四个主页签与内容共享同一左右边界。功能区块采用纵向面板序列，而非嵌套卡片网格：区块上间距 16px、padding 18px，并使用面板表面、0.5px 描边、12px 级圆角和宿主一级阴影。全局反馈位于页头之后、主页签之前。

设置行采用“说明列 + 控件列”：说明列弹性占宽，控件列在 160–280px 范围内调整；行内垂直 padding 为 12px，列间距 16px。账号卡片采用“头像 + 信息 + 操作”三列，间距 10–12px，重命名与确认条横跨整行；620px 及以下操作组换到下一行并左对齐。字段之间以 14px 上间距拉开，字段标签与控件间距 5px。

模型表格至少占满容器，并按内容需要扩展宽度；外层区域负责横向滚动，模型名称与输入类型保持单行。用量统计桌面为四列、间距 12px；窄屏改为两列。二维码与浏览器流程的操作组桌面右对齐。

**窄屏断点（620px 及以下）：**
- 页面 padding 从 24px 收至 16px。
- 页头从双列改为单列，间距 18px、padding 16px；链路图改为左对齐。
- 功能区块 padding 从 18px 收至 14px。
- 设置行与账号行从两列改为单列，页头顶部对齐。
- 主页签水平 padding 从 12px 收至 8px，并继续允许换行。
- 用量统计从四列改为两列，操作组从右对齐改为左对齐。

## Elevation & Depth

深度由宿主面板表面、0.5px 描边与 `var(--dsw-shadow-lv1)` 共同表达。页头和功能区块共享这一级阴影；输入、按钮、页签与二维码占位不再叠加水印、光晕或第二层投影。

**宿主层级规则。** 只使用宿主一级阴影区分页头与功能面板；焦点通过 2px 轮廓表达，不新增自定义投影或浮层。

## Shapes

页头使用宿主面板圆角（`var(--dsw-radius-panel, 12px)`），功能区块使用宿主大圆角（`var(--dsw-radius-xl, 12px)`）。输入、选择、按钮、局部登录页签条、反馈和二维码占位使用宿主中等圆角（`var(--dsw-radius-md, 6px)`）。

状态标签与开关轨道采用胶囊形（999px）；状态点为 6px 圆形，链路节点为 11px 圆形，开关滑钮为 16px 圆形。二维码占位使用 180×180px、0.5px 虚线描边。主页签保持直角文本导航形态，以底部基线和 2px 选中线表达当前位置。

## Components

### Hero Header and Link Map

- **页头：** 左侧为 20/28px 页面标题、“空壳预览 / Shell preview”状态胶囊和 12px 账号优先限制说明；右侧为“账号 → 网关 → 模型”链路图。
- **状态胶囊：** 弱层表面、0.5px 描边、2px 8px padding 和 6px 状态点，不使用成功色伪装已连接。
- **链路图：** 仅表达信息架构；不是可点击步骤条，不显示真实连接状态，也不扩展为插画。

### Main Navigation

- **形式：** 账号、模型、用量、显示四个居中铺开的等宽胶囊页签，共用一条圆角轨道（`999px`）；账号为默认页。由 Radix Tabs 渲染，四个面板保持挂载（`forceMount`），切换不丢草稿。
- **选中：** 主文字色与 600 字重；选中位由一枚随选择滑动的胶囊指示器（`translateX` + 宽度过渡）承担，而不是给按钮换背景，因此切换时是一个元素在动，不是四个按钮在闪。
- **键盘：** 左右方向键在页签间移动并同步选中，焦点随选中项移动；Radix Tabs 不绑定 Home/End，这一点是已知的库行为，不写成承诺。
- **ARIA：** Radix 输出 `tablist` / `tab` / `tabpanel`，以 `aria-selected`、`aria-controls`、`aria-labelledby` 关联；指示器带 `aria-hidden`。
- **动效：** 文字与边线颜色使用宿主 `var(--ds-transition-duration-fast)` 和 `var(--ds-ease-in-out)`。

### Local Account Pool

- **扫描入口：** 区块标题右侧的主按钮显示“扫描本地账号 / Scan local accounts”；动作只加入一个“本地演示账号”，反馈明确未读取本地文件。
- **空状态：** 虚线边框的空池面板，说明“尚未登记账号”并提示登录同样只是演示；不画插画卡片。
- **账号卡片：** 每账号一张卡片，三栏布局——圆形首字母头像、名称与元信息、操作组。当前账号卡片描边转品牌色，头像填充主色，并显示“当前使用”徽章；另有“待验证”警示徽章。
- **管理动作：** 设为当前、重命名、移出。重命名在卡片内展开输入行，Enter 提交、Escape 或取消关闭，空名称就地报错；移出先在卡片内展开确认条（“确定移出…？此操作仅影响当前页面”），确认后才移除，取消保留账号。
- **状态表达：** 危险动作按钮用错误色描边；当前账号的“设为当前”不再出现，避免自我操作。
- **本地语义：** 所有管理动作只改变当前组件状态，反馈分别说明仅本次页面有效或演示账号已移出/已重命名。

### Add Account Navigation

- **形式：** 添加账号区块内使用手机验证码、平台扫码、浏览器跳转三个选项；同样是居中铺开的等宽胶囊单选组，语义是 `radiogroup` / `radio`，不是第二组 tablist。
- **选中：** 与主页签同一套滑动胶囊指示器，切换时胶囊平移；面板内容以轻微上移淡入（`mps-panel-in`）跟随。
- **键盘与 ARIA：** 方向键在选项间移动并选中，漫游 tabindex 保证只有当前项进入 Tab 顺序。刻意不用 tablist：一个面板里两套 tablist 会让读屏出现两个页签上下文，而外层缺少明确出口。

### SMS Form

- **字段：** 手机号与验证码均为 34px 输入框；手机号使用电话输入模式、11 位数字上限，验证码使用一次性代码自动完成语义、6 位数字上限。
- **操作：** 手机号旁的“获取验证码”和验证码旁的主按钮“登录”只演示忙态与反馈，不发送短信或登录请求。
- **校验：** 非 11 位手机号或非 6 位数字验证码会在当前登录面板内显示 `role="alert"` 的中英文提示；输入变化时清除局部错误。
- **焦点：** 输入、按钮和局部页签使用 2px 品牌色 `focus-visible` 轮廓，偏移 2px。

### QR Placeholder

- **入口：** “获取登录二维码”主按钮只切换布局占位并预览忙态；反馈明确未请求真实二维码。
- **占位：** 180×180px、16px padding、0.5px 虚线描边、居中说明；使用 `role="img"` 和可访问名称，不嵌入真实二维码或第三方图片。

### Browser Sign-in

- **入口：** “打开登录页”主按钮只触发预览反馈，不调用浏览器或外部跳转。
- **说明：** 中文和英文都明确空壳不会打开外部浏览器；反馈再次说明未打开外部浏览器。

### Buttons

- **普通按钮：** 基础表面、主文字色、0.5px 控件描边；最小高度 32px，padding 5px 12px。
- **主按钮：** 主操作填充与反色文字，用于每个当前流程的主要动作；悬停切换到主操作悬停色。
- **忙态与禁用：** 预览动作期间显示对应忙态文案，操作按钮、输入和选择控件禁用；页面根节点同步 `aria-busy`。
- **禁用样式：** 使用 0.55 不透明度，不额外发明禁用色。
- **位置：** 二维码与浏览器流程操作组桌面右对齐，620px 及以下左对齐。

### Setting Rows and Toggle

- **设置行：** 左侧为 13px 标签与可选 12px 提示，右侧为控件；行间只有 0.5px 分隔线，最后一行去掉底线。
- **开关：** 38×22px 胶囊轨道、16px 圆形滑钮；选中时轨道使用主操作填充，滑钮平移 16px，使用 `role="switch"` 与 `aria-checked`。
- **显示联动：** “显示模型 ID”只隐藏模型名称下方的 ID，不影响其他列。
- **用途边界：** “余额胶囊位置”只展示设置项，不向输入区新增胶囊。

### Feedback

- **全局位置：** 页头之后、主页签之前；采用面板表面、0.5px 描边、6px 级圆角与 10px 12px padding，长文案可任意换行。由 Radix Toast 渲染：上一轮预览完成后开启，按 4 秒计时或关闭按钮收起，再触发时重新开启。
- **关闭与播报：** 右侧 24px 关闭按钮，`aria-label` 为“关闭提示 / Dismiss notification”；播报区放在本页节点内，而不是 `document.body`。
- **来源标识：** 全局 `role="status"` 反馈以触发时的顶层页签名称开头，如“账号 · 空壳预览：未读取本地文件；已填入一个演示账号。”，避免切换页签后误读来源。
- **账号语义：** 本地扫描明确未读取文件，获取验证码明确未发送短信，登录明确未发送请求，二维码明确未请求真实二维码，浏览器明确未打开外部浏览器。
- **模型与用量语义：** 刷新目录与读取余额明确未请求；保存模型明确未写入配置。
- **显示语义：** 显示偏好明确仅在当前页面更新且不会持久化。
- **局部校验：** 手机号和验证码错误显示在当前添加账号面板内，使用 `role="alert"`，不伪装成网络或厂商错误。
- **文案原则：** 绿色反馈也保留“空壳预览 / Shell preview”或等价的仅本地状态说明，不只写“成功”。

### Model Table

- **结构：** 七列依次为启用、模型、别名、上下文、推理档位、输入与操作；两行均为明确标注的演示数据。
- **样式：** 12px 表格文字、500 字重次要色表头、0.5px 行分隔；模型名称 13px，模型 ID 为 11px 宿主代码字体。
- **控件：** 启用复选框、别名输入、推理选择及模型保存按钮均为页面草稿控件；保存模型不产生配置写入。
- **键盘滚动：** 横向滚动区域使用 `role="region"`、可访问名称和 `tabIndex="0"`，让键盘用户聚焦后滚动，并以 2px 品牌色焦点轮廓标示。
- **表格语义：** 表头使用列作用域，交互控件带模型相关标签；模型名称与输入类型保持单行。

### Usage Stats

- **结构：** 请求、输入 token、输出 token、推理 token 四项零值统计，桌面四列、窄屏两列。
- **样式：** 12px 次要色标签配 18px / 600 等宽数字；每项用顶部细线而非新增独立卡片分组。
- **状态：** 点数余额与本地用量保持空状态；读取余额只预览忙态和“未请求”反馈。

### Motion and Reduced Motion

主页签、按钮和开关滑钮只使用宿主快速过渡时长与宿主缓动。`prefers-reduced-motion: reduce` 下，页面内所有动画与过渡均关闭；不另设弹跳、视差或装饰性循环动效。

## Do's and Don'ts

### Do:

- **Do** 使用 DSH `--dsw-alias-*` 语义色彩，让同一结构自然适配浅色与深色主题。
- **Do** 保持 980px 最大内容宽度、24px 桌面 padding、16px 窄屏 padding 和 620px 断点。
- **Do** 使用 13px 正文、12px 辅助文字、20/28px 页面标题与 14px 区块标题维持紧凑层级。
- **Do** 区分四个下划线主页签与添加账号区块内的三个登录方式单选选项，前者用 tablist、后者用 radiogroup。
- **Do** 用 Radix Tabs/Switch/Toast 承担交互语义，视觉与 token 仍由本插件和 DSH 变量控制。
- **Do** 保留 ARIA 关联、可见焦点、可聚焦模型表格滚动区与减少动态效果支持。
- **Do** 让全局反馈携带来源页签，并在中英文中说明未读取、未发送、未请求、未打开或未持久化。
- **Do** 用宿主面板、细线和一级阴影组织账号、模型、用量与显示区块。

### Don't:

- **Don't** 添加 API Key 或其他密钥输入，不把本地扫描、短信、扫码或浏览器按钮接成真实读取、网络请求或跳转。
- **Don't** 添加独立品牌色、硬编码浅色/深色十六进制值、定制字体、真实二维码图片或新的展示字体层级。
- **Don't** 把链路图改成营销插画或可点击步骤条，也不把功能区块扩展成嵌套卡片网格。
- **Don't** 用第二组下划线导航或第二个 tablist 替代登录方式单选组，或为普通操作普遍使用主按钮填充。
- **Don't** 把“演示但不持久化”的动作写成已扫描、已登录、已发送、已连接、已刷新或已读取真实余额。
- **Don't** 新增输入区胶囊、插件外导航或任何非设置页 UI。
- **Don't** 为窄屏简单缩小全部内容；按既有断点堆叠页头、设置行和账号行，并保留表格的键盘横向滚动。
