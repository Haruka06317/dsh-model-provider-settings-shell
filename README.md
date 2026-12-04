# 模型接入设置页空壳

这是一个真实的 DSH `settings.section` 插件空壳，用来预览模型接入插件的页面结构与交互标准。交互层使用 Radix Primitives，视觉仍然完全由 DSH 主题变量控制。

它同时可作为**设置页模板**：账号优先的布局、胶囊页签与滑动指示器、账号池管理、登录方式分段控件、Toast 反馈，都可以裁掉业务内容后复用到别的插件。套用提示词见 [PROMPTS.md](PROMPTS.md)。

## 安装

```sh
dsh plugin --profile <profile> add dsh-model-provider-settings-shell@<version>
```

用包名安装，不要填 GitHub 地址——GitHub 安装的插件拿不到更新提示。本地开发时也可以直接指向目录：

```sh
dsh plugin --profile <profile> add --workspace-root /path/to/this/checkout
```

改完源码要重新构建，`lib/client.js` 才是 DSH 真正加载的文件：

```sh
npm install
npm run build
```

宿主侧改动（`lib/host.js`、`package.json`）需要彻底退出 DSH 再启动；客户端改动在页面里硬刷新（`Ctrl+Shift+R`）。

## 包含

- 账号、模型、用量、显示四个页签（Radix Tabs，面板常驻以便保留草稿）；
- 本地账号扫描、手机验证码、平台扫码和浏览器跳转登录的演示界面（登录方式为 radiogroup 分段控件）；
- “账号 → 网关 → 模型”链路图与分层设置面板；
- 中英文界面文案；
- Radix Switch 的显示开关、Radix Tooltip 的状态说明、Radix Toast 的预览反馈（带关闭按钮与读屏播报区）；
- 键盘页签导航、可聚焦的模型表格滚动区、焦点样式、窄屏布局和减少动态效果支持；
- 明确标注的演示账号、模型与本地交互反馈。

## 不包含

- 不注册 provider，不实现模型调用；
- 不提供 API Key 或其他密钥输入框；
- 不读取本地文件，不读取或写入凭据；
- 不写入 DSH 配置；
- 不发送短信、不请求二维码、不发起网络请求，也不打开外部浏览器；
- 不新增输入区胶囊或其他非设置页 UI。

## 技术形态

- `src/` 是可读源码（ESM）；`lib/client.js` 由 `scripts/build.mjs` 生成，是 DSH 加载的浏览器产物。
- 打包用 esbuild：React 保持 external（由宿主提供，避免第二份 React），Radix 内联进单文件，最后包进 `window.__ModuleLoader__.load({ id, factory })`。
- 只有 `lib/`、`locale/`、patch 与文档进入发布包；`src/`、`test/`、`scripts/` 不随包分发。
- Radix 版本：`@radix-ui/react-tabs`、`react-switch`、`react-tooltip`、`react-toast`，均为 MIT。

## 查看

通过 DSH 的 **插件 → 添加插件** 选择本目录，启用后进入 **设置 → 模型接入模板**。

本包是可删除的视觉与交互夹具，因此没有提供插件列表品牌图标，插件管理器会使用默认图。设置导航图标复用本机 AStudio 插件的通用线性图形。

## 检查

```sh
npm run build     # 生成 lib/client.js
npm run check     # 校验产物与源码一致，并做语法检查
npm test          # 18 项：bundle 契约、Radix 语义、纯逻辑、清单
```

## 套用到其他插件

想看「把这个模板用到别的插件」的现成提示词，见 [PROMPTS.md](PROMPTS.md)：新建插件、只换业务内容、渐进升级、纯设置页、验收复查与常见故障排查，每题都带可验证的验收条件。
