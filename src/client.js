// Source half of the DSH Client bundle. `scripts/build.mjs` bundles this file
// (React external, Radix inlined) and wraps the result in
// `window.__ModuleLoader__.load({ id, factory })` for lib/client.js.
import react from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import * as SwitchPrimitive from '@radix-ui/react-switch'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import * as ToastPrimitive from '@radix-ui/react-toast'
import { AUTH_TABS, DEFAULT_MODEL_DRAFT, MODELS, TABS, cloneDraft, digitsOnly, validateCode, validateMobile } from './logic.js'
const h = react.createElement
const NS = 'dsh-model-provider-settings-shell'
const inject = ['slots', 'locale']
    const dictionaries = {
      zh: {
        'section.label': '模型接入模板', 'page.title': '模型接入模板',
        'page.description': '面向本地客户端与登录网关的账号接入预览。所有数据均为演示内容，不读取文件、不连接厂商，也不保存配置。',
        'status.shell': '空壳预览', 'link.account': '账号', 'link.gateway': '网关', 'link.models': '模型',
        'tab.accounts': '账号', 'tab.models': '模型', 'tab.usage': '用量', 'tab.display': '显示',
        'accounts.poolTitle': '本地账号', 'accounts.poolNote': '扫描本机已知客户端会话，或手动添加一个账号。',
        'accounts.scan': '扫描本地账号', 'accounts.scanning': '扫描中…', 'accounts.count': '{count} 个账号',
        'accounts.empty': '尚未登记账号。点击“扫描本地账号”可查看演示账号的出现过程。',
        'accounts.demoLabel': '本地演示账号', 'accounts.demoMeta': '本地会话 · 待验证',
        'accounts.active': '当前使用', 'accounts.switch': '设为当前', 'accounts.remove': '移出',
        'accounts.rename': '重命名', 'accounts.renameLabel': '账号名称', 'accounts.renameSave': '保存名称',
        'accounts.needsCheck': '待验证',
        'accounts.removeConfirm': '确定移出“{label}”？此操作仅影响当前页面。',
        'accounts.removeConfirmAction': '确认移出',
        'accounts.emptyHint': '账密、验证码与扫码登录都只演示界面，不产生真实会话。',
        'accounts.addTitle': '添加账号', 'accounts.addNote': '选择一种登录方式；这里只演示界面，不产生真实登录。',
        'accounts.sms': '手机验证码', 'accounts.qr': '平台扫码', 'accounts.browser': '浏览器跳转',
        'sms.mobile': '手机号', 'sms.mobilePlaceholder': '输入 11 位演示手机号',
        'sms.code': '验证码', 'sms.codePlaceholder': '6 位演示验证码',
        'sms.send': '获取验证码', 'sms.sending': '发送中…', 'sms.submit': '登录', 'sms.submitting': '登录中…',
        'qr.title': '使用平台账号扫码', 'qr.hint': '二维码区域只作布局占位，不会请求真实二维码。',
        'qr.create': '获取登录二维码', 'qr.creating': '获取中…', 'qr.placeholder': '登录二维码占位',
        'browser.title': '通过浏览器完成平台登录', 'browser.hint': '真实插件可在这里接入授权回调；空壳不会打开外部浏览器。',
        'browser.open': '打开登录页',
        'models.title': '模型目录', 'models.count': '{count} 个示例',
        'models.demoHint': '两行均为演示数据；开关、别名和档位只改变当前页面。',
        'models.enabled': '启用', 'models.name': '模型', 'models.alias': '别名', 'models.context': '上下文',
        'models.reasoning': '推理档位', 'models.input': '输入', 'models.actions': '操作', 'models.default': '默认',
        'models.demoChat': '示例对话模型', 'models.demoVision': '示例视觉模型', 'input.text': '文本', 'input.image': '图片',
        'action.refresh': '重新加载目录', 'action.refreshing': '刷新中…', 'action.saveModel': '保存模型', 'action.dismiss': '关闭提示',
        'usage.balanceTitle': '点数余额', 'usage.balanceEmpty': '尚未读取余额。点击按钮可预览忙态与反馈。',
        'usage.localTitle': '本地用量', 'usage.range': '统计范围', 'usage.days': '近 {days} 天',
        'usage.requests': '请求', 'usage.input': '输入 token', 'usage.output': '输出 token', 'usage.reasoning': '推理 token',
        'usage.empty': '暂无用量记录；这里预留按模型统计表。',
        'action.readBalance': '读取余额', 'action.readingBalance': '读取中…',
        'display.balancePosition': '余额胶囊位置', 'display.positionHint': '仅展示设置项；空壳不会在输入区新增胶囊。',
        'display.inside': '输入栏内', 'display.below': '输入栏下', 'display.showModelId': '显示模型 ID',
        'display.showModelIdHint': '隐藏模型名称下方的模型 ID，不影响其他列。',
        'feedback.scan': '空壳预览：未读取本地文件；已填入一个演示账号。',
        'feedback.code': '空壳预览：未发送短信验证码。', 'feedback.login': '空壳预览：未发送登录请求。',
        'feedback.qr': '空壳预览：未请求真实二维码。', 'feedback.browser': '空壳预览：未打开外部浏览器。',
        'feedback.refresh': '空壳预览：未请求模型目录。', 'feedback.balance': '空壳预览：未请求余额。',
        'feedback.modelSaved': '空壳预览：模型草稿未写入配置。', 'feedback.display': '显示偏好已在当前页面更新，不会持久化。',
        'feedback.accountActive': '演示账号已设为当前，仅本次页面有效。', 'feedback.accountRemoved': '演示账号已移出。',
        'feedback.accountRenamed': '演示账号名称已在当前页面更新，不会持久化。',
        'error.mobile': '请输入 11 位手机号后再获取验证码。', 'error.code': '请输入 6 位数字验证码后再登录。',
        'error.accountName': '账号名称不能为空。',
        'action.cancel': '取消',
      },
      en: {
        'section.label': 'Provider template', 'page.title': 'Model provider template',
        'page.description': 'An account-first preview for local clients and sign-in gateways. Everything is synthetic: no files, providers, or persisted settings.',
        'status.shell': 'Shell preview', 'link.account': 'Account', 'link.gateway': 'Gateway', 'link.models': 'Models',
        'tab.accounts': 'Accounts', 'tab.models': 'Models', 'tab.usage': 'Usage', 'tab.display': 'Display',
        'accounts.poolTitle': 'Local accounts', 'accounts.poolNote': 'Scan known client sessions on this machine, or add an account.',
        'accounts.scan': 'Scan local accounts', 'accounts.scanning': 'Scanning…', 'accounts.count': '{count} accounts',
        'accounts.empty': 'No accounts yet. Scan local accounts to preview how a demo account appears.',
        'accounts.demoLabel': 'Local demo account', 'accounts.demoMeta': 'Local session · Not verified',
        'accounts.active': 'In use', 'accounts.switch': 'Use this account', 'accounts.remove': 'Remove',
        'accounts.rename': 'Rename', 'accounts.renameLabel': 'Account name', 'accounts.renameSave': 'Save name',
        'accounts.needsCheck': 'Not verified',
        'accounts.removeConfirm': 'Remove “{label}”? This only affects the current page.',
        'accounts.removeConfirmAction': 'Remove account',
        'accounts.emptyHint': 'Password, SMS, and QR sign-in are interface demos; no real session is created.',
        'accounts.addTitle': 'Add an account', 'accounts.addNote': 'Choose a sign-in method. This shell never performs a real sign-in.',
        'accounts.sms': 'SMS code', 'accounts.qr': 'Platform QR', 'accounts.browser': 'Browser redirect',
        'sms.mobile': 'Mobile number', 'sms.mobilePlaceholder': 'Enter an 11-digit demo number',
        'sms.code': 'Verification code', 'sms.codePlaceholder': '6-digit demo code',
        'sms.send': 'Get code', 'sms.sending': 'Sending…', 'sms.submit': 'Sign in', 'sms.submitting': 'Signing in…',
        'qr.title': 'Scan with a platform account', 'qr.hint': 'This QR area is a layout placeholder; no real code is requested.',
        'qr.create': 'Get login QR code', 'qr.creating': 'Getting code…', 'qr.placeholder': 'Login QR placeholder',
        'browser.title': 'Sign in through the browser', 'browser.hint': 'A real plugin can connect an authorization callback here; this shell never opens a browser.',
        'browser.open': 'Open login page',
        'models.title': 'Model catalog', 'models.count': '{count} examples',
        'models.demoHint': 'Both rows are synthetic; switches, aliases, and efforts affect only this page.',
        'models.enabled': 'Enabled', 'models.name': 'Model', 'models.alias': 'Alias', 'models.context': 'Context',
        'models.reasoning': 'Reasoning', 'models.input': 'Input', 'models.actions': 'Actions', 'models.default': 'Default',
        'models.demoChat': 'Demo chat model', 'models.demoVision': 'Demo vision model', 'input.text': 'Text', 'input.image': 'Images',
        'action.refresh': 'Reload catalog', 'action.refreshing': 'Refreshing…', 'action.saveModel': 'Save model', 'action.dismiss': 'Dismiss notification',
        'usage.balanceTitle': 'Points balance', 'usage.balanceEmpty': 'No balance has been read. Use the button to preview busy state and feedback.',
        'usage.localTitle': 'Local usage', 'usage.range': 'Range', 'usage.days': 'Last {days} days',
        'usage.requests': 'Requests', 'usage.input': 'Input tokens', 'usage.output': 'Output tokens', 'usage.reasoning': 'Reasoning tokens',
        'usage.empty': 'No usage yet; this is the seat for a per-model table.',
        'action.readBalance': 'Read balance', 'action.readingBalance': 'Reading…',
        'display.balancePosition': 'Balance capsule position', 'display.positionHint': 'Demonstrates the setting only; the shell adds no composer capsule.',
        'display.inside': 'Inside composer', 'display.below': 'Below composer', 'display.showModelId': 'Show model IDs',
        'display.showModelIdHint': 'Hide the model ID below each model name without changing other columns.',
        'feedback.scan': 'Shell preview: no local files were read; a demo account was added.',
        'feedback.code': 'Shell preview: no SMS code was sent.', 'feedback.login': 'Shell preview: no sign-in request was sent.',
        'feedback.qr': 'Shell preview: no real QR code was requested.', 'feedback.browser': 'Shell preview: no external browser was opened.',
        'feedback.refresh': 'Shell preview: no model catalog was requested.', 'feedback.balance': 'Shell preview: no balance was requested.',
        'feedback.modelSaved': 'Shell preview: the model draft was not persisted.', 'feedback.display': 'Display preferences changed for this page only; nothing was persisted.',
        'feedback.accountActive': 'The demo account is now current for this page only.', 'feedback.accountRemoved': 'The demo account was removed.',
        'feedback.accountRenamed': 'The demo account name changed for this page only; nothing was persisted.',
        'error.mobile': 'Enter an 11-digit mobile number before requesting a code.', 'error.code': 'Enter a 6-digit numeric code before signing in.',
        'error.accountName': 'An account name is required.',
        'action.cancel': 'Cancel',
      },
    }

    const css = `
      .mps-page { box-sizing: border-box; width: 100%; max-width: 980px; margin: 0 auto; padding: 24px; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 1.6; }
      .mps-page * { box-sizing: border-box; }
      .mps-page ::selection { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .mps-hero { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 24px; align-items: center; padding: 20px; border: 0.5px solid var(--dsw-alias-settings-card-stroke); border-radius: var(--dsw-radius-panel, 12px); background: var(--dsw-alias-bg-layer-1); box-shadow: var(--dsw-shadow-lv1); }
      .mps-head, .mps-section-head, .mps-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .mps-head { justify-content: space-between; }
      .mps-page h2 { margin: 0; font-size: 20px; line-height: 28px; font-weight: 600; text-wrap: balance; }
      .mps-page h3 { margin: 0; font-size: 14px; font-weight: 600; }
      .mps-page p { margin: 6px 0 0; }
      .mps-muted { color: var(--dsw-alias-label-secondary); font-size: 12px; }
      .mps-status { display: inline-flex; align-items: center; gap: 6px; padding: 2px 8px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 999px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); font-size: 12px; white-space: nowrap; }
      .mps-status::before, .mps-state-dot { content: ''; display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
      .mps-link-map { display: flex; align-items: center; justify-content: flex-end; }
      .mps-link-node { display: grid; justify-items: center; gap: 7px; color: var(--dsw-alias-label-secondary); font-size: 11px; white-space: nowrap; }
      .mps-link-dot { width: 11px; height: 11px; border: 2px solid var(--dsw-alias-border-l3); border-radius: 50%; background: var(--dsw-alias-bg-base); }
      .mps-link-node:first-child .mps-link-dot { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-brand-primary); }
      .mps-link-line { width: 34px; height: 1px; margin-bottom: 21px; background: var(--dsw-alias-border-l3); }
      /* Centred pill tabs: one sliding indicator behind four equal-width buttons. */
      .mps-slide-indicator { position: absolute; top: 4px; bottom: 4px; left: 0; border-radius: 999px; background: var(--dsw-alias-bg-base); box-shadow: var(--dsw-shadow-lv1); pointer-events: none; transition: transform var(--ds-transition-duration-fast) var(--ds-ease-in-out), width var(--ds-transition-duration-fast) var(--ds-ease-in-out), opacity var(--ds-transition-duration-fast) var(--ds-ease-in-out); }
      .mps-tabs-host { position: relative; margin-top: 16px; }
      .mps-page .mps-tabs { position: relative; display: flex; align-items: stretch; gap: 2px; width: 100%; padding: 4px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 999px; background: var(--dsw-alias-bg-layer-2); }
      .mps-page .mps-tabs > button { position: relative; z-index: 1; flex: 1 1 0; min-width: 0; min-height: 32px; padding: 4px 10px; border: 0; border-radius: 999px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 13px; text-align: center; white-space: nowrap; cursor: pointer; transition: color var(--ds-transition-duration-fast) var(--ds-ease-in-out); }
      .mps-page .mps-tabs > button:hover { color: var(--dsw-alias-label-primary); background: transparent; }
      .mps-page .mps-tabs > button:hover, .mps-page .mps-tabs > button:focus-visible { background: transparent; }
      .mps-page .mps-tabs > button[aria-selected='true'] { color: var(--dsw-alias-label-primary); font-weight: 600; }
      .mps-page .mps-tabs > button[aria-selected='true']:hover { background: transparent; }
      .mps-panel[hidden], .mps-panel[data-state='inactive'] { display: none; }
      .mps-section { margin-top: 16px; padding: 18px; border: 0.5px solid var(--dsw-alias-settings-card-stroke); border-radius: var(--dsw-radius-xl, 12px); background: var(--dsw-alias-bg-layer-1); box-shadow: var(--dsw-shadow-lv1); }
      .mps-section-head { justify-content: space-between; }
      .mps-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(160px, 280px); gap: 8px 16px; align-items: center; padding: 12px 0; border-bottom: 0.5px solid var(--dsw-alias-settings-card-stroke); }
      .mps-row:last-child { border-bottom: 0; }
      .mps-row-label { color: var(--dsw-alias-label-primary); }
      .mps-page .mps-row-hint { margin-top: 2px; }
      .mps-field { margin-top: 14px; }
      .mps-field label, .mps-control-label { display: block; margin-bottom: 5px; color: var(--dsw-alias-label-secondary); }
      .mps-input-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }
      .mps-page input, .mps-page select { width: 100%; min-width: 0; min-height: 34px; padding: 6px 10px; border: 0.5px solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-md, 6px); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); caret-color: var(--dsw-alias-brand-primary); font: inherit; }
      .mps-page input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 1; }
      /* Native checkboxes keep their own painting: a custom background paints over the tick. */
      .mps-page input[type='checkbox'] { width: 18px; min-height: 18px; margin: 0; padding: 0; border: 0; background: none; accent-color: var(--dsw-alias-button-primary-fill); }
      .mps-page input[type='checkbox']:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .mps-page button { min-height: 32px; padding: 5px 12px; border: 0.5px solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-md, 6px); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; white-space: nowrap; cursor: pointer; transition: background var(--ds-transition-duration-fast) var(--ds-ease-in-out), border-color var(--ds-transition-duration-fast) var(--ds-ease-in-out), color var(--ds-transition-duration-fast) var(--ds-ease-in-out); }
      .mps-page button:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
      .mps-page button:disabled, .mps-page input:disabled, .mps-page select:disabled { opacity: .55; cursor: default; }
      .mps-page :is(input, select, button, summary):focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .mps-page button.mps-primary { color: var(--dsw-alias-label-primary-inverted); background: var(--dsw-alias-button-primary-fill); border-color: var(--dsw-alias-button-primary-fill); }
      .mps-page button.mps-primary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
      .mps-actions { justify-content: flex-end; margin-top: 16px; }
      .mps-page .mps-feedback { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-items: start; margin-top: 12px; padding: 10px 12px; border: 0.5px solid var(--dsw-alias-settings-card-stroke); border-radius: var(--dsw-radius-md, 6px); background: var(--dsw-alias-bg-layer-1); overflow-wrap: anywhere; }
      .mps-feedback[data-tone='error'] { color: var(--dsw-alias-state-error-primary); }
      .mps-feedback[data-tone='ok'] { color: var(--dsw-alias-state-success-primary); }
      .mps-auth-host { position: relative; margin-top: 14px; }
      .mps-page .mps-auth-tabs { position: relative; display: flex; align-items: stretch; gap: 2px; width: 100%; padding: 4px; border: 0.5px solid var(--dsw-alias-border-l3); border-radius: 999px; background: var(--dsw-alias-bg-layer-2); }
      .mps-page .mps-auth-tabs > button { position: relative; z-index: 1; flex: 1 1 0; min-width: 0; min-height: 30px; padding: 3px 10px; border: 0; border-radius: 999px; background: transparent; color: var(--dsw-alias-label-secondary); text-align: center; }
      .mps-page .mps-auth-tabs > button:hover { background: transparent; }
      .mps-page .mps-auth-tabs > button[aria-checked='true'] { color: var(--dsw-alias-label-primary); font-weight: 600; }
      .mps-toast-viewport { position: static; list-style: none; margin: 0; padding: 0; }
      .mps-toast-close { min-height: 24px; padding: 0 6px; border: 0; background: transparent; color: var(--dsw-alias-label-secondary); font-size: 14px; line-height: 1; }
      .mps-qr { display: grid; place-items: center; width: 180px; height: 180px; margin-top: 14px; padding: 16px; border: 0.5px dashed var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-md, 6px); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary); text-align: center; }
      .mps-tooltip { z-index: 1; max-width: 320px; padding: 8px 10px; border: 0.5px solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-md, 6px); background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary); box-shadow: var(--dsw-shadow-lv2); font-size: 12px; }
      .mps-auth-panel { padding-top: 12px; animation: mps-panel-in var(--ds-transition-duration-fast) var(--ds-ease-in-out); }
      @keyframes mps-panel-in { from { opacity: 0; transform: translateY(4px) } to { opacity: 1; transform: none } }
      /* Account pool management: one card per account with a state badge. */
      .mps-accounts { display: grid; gap: 10px; margin-top: 12px; }
      .mps-account-card { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 10px 12px; align-items: start; padding: 12px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md, 6px); background: var(--dsw-alias-bg-base); }
      .mps-account-card[data-active='true'] { border-color: var(--dsw-alias-brand-primary); }
      .mps-account-avatar { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 600; }
      .mps-account-card[data-active='true'] .mps-account-avatar { background: var(--dsw-alias-button-primary-fill); color: var(--dsw-alias-label-primary-inverted); }
      .mps-account-name { font-size: 13px; overflow-wrap: anywhere; }
      .mps-account-meta { margin-top: 2px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
      .mps-account-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
      .mps-badge { display: inline-flex; align-items: center; gap: 5px; padding: 1px 8px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 999px; color: var(--dsw-alias-label-secondary); font-size: 11px; white-space: nowrap; }
      .mps-badge[data-tone='active'] { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-label-primary); }
      .mps-badge[data-tone='warn'] { color: var(--dsw-alias-state-warn-primary); }
      .mps-account-actions { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
      .mps-account-rename { display: flex; gap: 6px; margin-top: 8px; grid-column: 1 / -1; }
      .mps-account-rename input { min-height: 30px; }
      .mps-account-confirm { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 8px 10px; border: 0.5px solid var(--dsw-alias-state-error-primary); border-radius: var(--dsw-radius-md, 6px); }
      .mps-account-confirm p { margin: 0; flex: 1 1 160px; color: var(--dsw-alias-state-error-primary); font-size: 12px; }
      .mps-page button.mps-danger { color: var(--dsw-alias-state-error-primary); border-color: var(--dsw-alias-state-error-primary); }
      .mps-page button.mps-danger:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
      .mps-accounts-empty { display: grid; justify-items: center; gap: 6px; margin-top: 12px; padding: 20px 16px; border: 0.5px dashed var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-md, 6px); color: var(--dsw-alias-label-secondary); text-align: center; }
      .mps-table-wrap { margin-top: 12px; overflow-x: auto; }
      .mps-page .mps-table-wrap:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .mps-page table { width: max-content; min-width: 100%; border-collapse: collapse; text-align: left; font-size: 12px; }
      .mps-page th { padding: 8px 10px 8px 0; color: var(--dsw-alias-label-secondary); font-weight: 500; white-space: nowrap; }
      .mps-page td { padding: 10px 10px 10px 0; border-top: 0.5px solid var(--dsw-alias-settings-card-stroke); vertical-align: middle; }
      .mps-page :is(th, td):last-child { padding-right: 0; }
      .mps-model-name { font-size: 13px; white-space: nowrap; }
      .mps-input-types { white-space: nowrap; }
      .mps-model-id { color: var(--dsw-alias-label-tertiary); font-family: var(--dsh-font-family-code-default); font-size: 11px; overflow-wrap: anywhere; }
      .mps-alias { min-width: 130px; }
      .mps-reasoning { min-width: 96px; }
      .mps-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: 12px; }
      .mps-stat { padding: 10px 0; border-top: 0.5px solid var(--dsw-alias-settings-card-stroke); }
      .mps-stat strong { display: block; font-size: 18px; font-weight: 600; font-variant-numeric: tabular-nums; }
      .mps-page .mps-toggle { position: relative; width: 38px; min-height: 22px; height: 22px; padding: 0; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); }
      .mps-page .mps-toggle[aria-checked='true'] { background: var(--dsw-alias-button-primary-fill); border-color: var(--dsw-alias-button-primary-fill); }
      .mps-toggle-knob { position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: var(--dsw-alias-bg-base); transition: transform var(--ds-transition-duration-fast) var(--ds-ease-in-out); }
      .mps-toggle[aria-checked='true'] .mps-toggle-knob { transform: translateX(16px); }
      @media (max-width: 620px) {
        .mps-page { padding: 16px; }
        .mps-hero { grid-template-columns: minmax(0, 1fr); gap: 18px; padding: 16px; }
        .mps-link-map { justify-content: flex-start; }
        .mps-head { align-items: flex-start; }
        .mps-section { padding: 14px; }
        .mps-row { grid-template-columns: minmax(0, 1fr); }
        .mps-account-card { grid-template-columns: auto minmax(0, 1fr); }
        .mps-account-actions { grid-column: 1 / -1; justify-content: flex-start; }
        .mps-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .mps-page .mps-tabs > button { padding: 4px 6px; font-size: 13px; }
        .mps-actions { justify-content: flex-start; }
      }
      @media (prefers-reduced-motion: reduce) { .mps-page * { animation: none !important; transition: none !important; } }
    `

    // Reused from the local AStudio connector's generic section glyph; no new SVG path was authored.
    function SectionIcon({ size = 18 } = {}) {
      return h('svg', { width: size, height: size, viewBox: '0 0 36 36', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 18, cy: 18, r: 10, stroke: 'currentColor', strokeWidth: 2.6 }),
        h('path', { d: 'M18 8v20M8 18h20', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' }),
        h('circle', { cx: 18, cy: 18, r: 3, stroke: 'currentColor', strokeWidth: 2.2 }))
    }

    function Section({ title, note, actions, children }) {
      return h('section', { className: 'mps-section' },
        h('div', { className: 'mps-section-head' }, h('h3', null, title), actions ?? null),
        note ? h('p', { className: 'mps-muted' }, note) : null,
        children)
    }

    function Row({ label, hint, children }) {
      return h('div', { className: 'mps-row' },
        h('div', null, h('div', { className: 'mps-row-label' }, label), hint ? h('p', { className: 'mps-muted mps-row-hint' }, hint) : null),
        h('div', null, children))
    }

    function Field({ id, label, children }) {
      return h('div', { className: 'mps-field' }, h('label', { htmlFor: id }, label), children)
    }

    function Toggle({ checked, label, disabled, onChange }) {
      return h(SwitchPrimitive.Root, {
        checked, onCheckedChange: onChange, disabled,
        className: 'mps-toggle', 'aria-label': label, 'aria-checked': checked,
      }, h(SwitchPrimitive.Thumb, { className: 'mps-toggle-knob', 'aria-hidden': true }))
    }

    /**
     * Sign-in method strip: a segmented radio group, not a second tablist.
     * Two tablists in one panel make screen readers announce two tab contexts
     * and leave the outer one without a clear exit, so this seat uses
     * radiogroup semantics with roving focus instead.
     */
    function Segmented({ items, value, onChange }) {
      const refs = react.useRef([])
      const index = Math.max(0, items.findIndex(([id]) => id === value))
      const indicator = useSlidingIndicator(index, items.length)
      const select = next => {
        const wrapped = (next + items.length) % items.length
        onChange(items[wrapped][0])
        refs.current[wrapped]?.focus()
      }
      const keyDown = (event, current) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); select(current + 1) }
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); select(current - 1) }
        else if (event.key === 'Home') { event.preventDefault(); select(0) }
        else if (event.key === 'End') { event.preventDefault(); select(items.length - 1) }
      }
      return h('div', { className: 'mps-auth-host', ref: indicator.hostRef },
        h('div', { className: 'mps-auth-tabs', role: 'radiogroup' },
          indicator.node,
          ...items.map(([id, key], position) => h('button', {
            key: id, ref: node => { refs.current[position] = node }, type: 'button',
            role: 'radio', 'aria-checked': value === id, tabIndex: value === id ? 0 : -1,
            className: 'mps-auth-option',
            onClick: () => onChange(id), onKeyDown: event => keyDown(event, position),
          }, key))))
    }

    function LinkMap({ t }) {
      const items = ['link.account', 'link.gateway', 'link.models']
      return h('div', { className: 'mps-link-map', 'aria-label': t('page.title') },
        ...items.flatMap((key, index) => [
          h('span', { className: 'mps-link-node', key }, h('span', { className: 'mps-link-dot', 'aria-hidden': true }), t(key)),
          ...(index < items.length - 1 ? [h('span', { className: 'mps-link-line', key: 'line-' + index, 'aria-hidden': true })] : []),
        ]))
    }

    /**
     * Sliding pill indicator shared by the main tabs and the sign-in methods.
     *
     * The indicator is one absolutely-positioned element moved with `transform`,
     * so the browser animates it on the compositor instead of repainting four
     * buttons. Geometry comes from the rendered list: equal slots derived from
     * its real width, padding, and gap. Measurement re-runs on resize, and the
     * indicator stays invisible until the first measurement lands.
     *
     * The list itself cannot own this ref: Radix composes props onto its own
     * element and does not forward a `ref` here, so the wrapper measures.
     */
    function useSlidingIndicator(index, count) {
      const host = react.useRef(null)
      const [geometry, setGeometry] = react.useState(null)
      const measure = react.useCallback(() => {
        const node = host.current?.querySelector('[role="tablist"], [role="radiogroup"]')
        if (!node || count === 0) return
        const style = getComputedStyle(node)
        const padding = parseFloat(style.paddingLeft) || 0
        const gap = parseFloat(style.columnGap) || 0
        const slot = (node.clientWidth - padding * 2 - gap * (count - 1)) / count
        setGeometry({ slot, offset: index * (slot + gap) })
      }, [index, count])
      react.useEffect(() => {
        measure()
        if (typeof ResizeObserver !== 'function' || !host.current) return undefined
        const observer = new ResizeObserver(measure)
        observer.observe(host.current)
        return () => observer.disconnect()
      }, [measure])
      return {
        hostRef: host,
        node: h('span', {
          className: 'mps-slide-indicator', 'aria-hidden': true,
          style: geometry
            ? { width: `${geometry.slot}px`, transform: `translateX(${geometry.offset}px)`, opacity: 1 }
            : { width: '0px', opacity: 0 },
        }),
      }
    }

    /**
     * Toggle that animates its selection: the shared indicator slides under the
     * active button while Radix keeps focus and ARIA in charge.
     */
    function SlidingTabs({ listClassName, items, index, label, children }) {
      const indicator = useSlidingIndicator(index, items.length)
      return h('div', { className: 'mps-tabs-host', ref: indicator.hostRef },
        h(TabsPrimitive.List, { className: listClassName, 'aria-label': label },
          indicator.node, ...children))
    }

    function AccountPanel({ t, busy, preview }) {
      const [method, setMethod] = react.useState('sms')
      const [accounts, setAccounts] = react.useState([])
      const [active, setActive] = react.useState('')
      const [renaming, setRenaming] = react.useState('')
      const [renameDraft, setRenameDraft] = react.useState('')
      const [confirmRemove, setConfirmRemove] = react.useState('')
      const [mobile, setMobile] = react.useState('')
      const [code, setCode] = react.useState('')
      const [qrRequested, setQrRequested] = react.useState(false)
      const [error, setError] = react.useState('')
      const disabled = busy !== ''
      const scan = () => {
        setAccounts(before => before.length && before.some(item => item.id === 'demo-local') ? before : [...before, {
          id: 'demo-local', label: t('accounts.demoLabel'), meta: t('accounts.demoMeta'), state: 'review',
        }])
        preview('scan', 'feedback.scan')
      }
      const sendCode = () => {
        if (!validateMobile(mobile)) { setError(t('error.mobile')); return }
        setError('')
        preview('code', 'feedback.code')
      }
      const signIn = () => {
        if (!validateMobile(mobile)) { setError(t('error.mobile')); return }
        if (!validateCode(code)) { setError(t('error.code')); return }
        setError('')
        preview('login', 'feedback.login')
      }
      const selectMethod = next => { setMethod(next); setError('') }
      const makeActive = id => { setActive(id); setConfirmRemove(''); preview('account-active', 'feedback.accountActive') }
      const cancelRename = () => { setRenaming(''); setError('') }
      const beginRename = account => { setRenaming(account.id); setRenameDraft(account.label); setConfirmRemove('') }
      const commitRename = () => {
        const label = renameDraft.trim()
        if (!label) { setError(t('error.accountName')); return }
        setAccounts(before => before.map(item => item.id === renaming ? { ...item, label } : item))
        setRenaming('')
        setError('')
        preview('account-rename', 'feedback.accountRenamed')
      }
      const remove = id => {
        setAccounts(before => before.filter(item => item.id !== id))
        if (active === id) setActive('')
        setConfirmRemove('')
        setRenaming('')
        preview('account-remove', 'feedback.accountRemoved')
      }
      const list = accounts.length === 0
        ? h('div', { className: 'mps-accounts-empty' },
          h('span', null, t('accounts.empty')),
          h('span', { className: 'mps-muted' }, t('accounts.emptyHint')))
        : h('div', { className: 'mps-accounts' },
          ...accounts.map(account => {
            const isActive = account.id === active
            return h('div', {
              className: 'mps-account-card', key: account.id, 'data-active': isActive ? 'true' : 'false',
            },
            h('span', { className: 'mps-account-avatar', 'aria-hidden': true }, account.label.slice(0, 1).toUpperCase()),
            h('div', null,
              h('div', { className: 'mps-account-name' }, account.label),
              h('div', { className: 'mps-account-meta' }, account.meta),
              h('div', { className: 'mps-account-badges' },
                isActive ? h('span', { className: 'mps-badge', 'data-tone': 'active' }, t('accounts.active')) : null,
                h('span', { className: 'mps-badge', 'data-tone': 'warn' }, t('accounts.needsCheck')))),
            h('div', { className: 'mps-account-actions' },
              isActive ? null : h('button', { type: 'button', disabled, onClick: () => makeActive(account.id) }, t('accounts.switch')),
              h('button', { type: 'button', disabled, onClick: () => beginRename(account) }, t('accounts.rename')),
              h('button', {
                type: 'button', className: 'mps-danger', disabled,
                onClick: () => setConfirmRemove(account.id),
              }, t('accounts.remove'))),
            renaming === account.id ? h('div', { className: 'mps-account-rename' },
              h('input', {
                value: renameDraft, disabled, maxLength: 40, autoComplete: 'off', spellCheck: false,
                'aria-label': t('accounts.renameLabel') + ': ' + account.label,
                onChange: event => { setRenameDraft(event.target.value); setError('') },
                onKeyDown: event => {
                  if (event.key === 'Enter') { event.preventDefault(); commitRename() }
                  if (event.key === 'Escape') { event.preventDefault(); cancelRename() }
                },
              }),
              h('button', { type: 'button', className: 'mps-primary', disabled, onClick: commitRename }, t('accounts.renameSave')),
              h('button', { type: 'button', disabled, onClick: cancelRename }, t('action.cancel'))) : null,
            confirmRemove === account.id ? h('div', { className: 'mps-account-confirm' },
              h('p', null, t('accounts.removeConfirm', { label: account.label })),
              h('button', { type: 'button', className: 'mps-danger', disabled, onClick: () => remove(account.id) }, t('accounts.removeConfirmAction')),
              h('button', { type: 'button', disabled, onClick: () => setConfirmRemove('') }, t('action.cancel'))) : null)
          }))
      return h(react.Fragment, null,
        h(Section, {
          title: t('accounts.poolTitle'), note: t('accounts.poolNote'),
          actions: h('button', { type: 'button', className: 'mps-primary', disabled, onClick: scan },
            t(busy === 'scan' ? 'accounts.scanning' : 'accounts.scan')),
        },
        h('p', { className: 'mps-muted' }, t('accounts.count', { count: accounts.length })),
        error ? h('p', { className: 'mps-feedback', role: 'alert' }, error) : null,
        list),

        h(Section, { title: t('accounts.addTitle'), note: t('accounts.addNote') },
          h(Segmented, {
            items: AUTH_TABS.map(([id, key]) => [id, t(key)]), value: method, onChange: selectMethod,
          }),
          h('div', { className: 'mps-auth-panel', id: NS + '-auth-panel-' + method, 'data-method': method, key: method },
            error ? h('p', { className: 'mps-feedback', role: 'alert' }, error) : null,
            method === 'sms' ? h(react.Fragment, null,
              h(Field, { id: NS + '-mobile', label: t('sms.mobile') },
                h('div', { className: 'mps-input-row' },
                  h('input', { id: NS + '-mobile', inputMode: 'tel', autoComplete: 'tel', maxLength: 11, value: mobile, placeholder: t('sms.mobilePlaceholder'), disabled, onChange: event => { setMobile(digitsOnly(event.target.value, 11)); setError('') } }),
                  h('button', { type: 'button', disabled, onClick: sendCode }, t(busy === 'code' ? 'sms.sending' : 'sms.send')))),
              h(Field, { id: NS + '-code', label: t('sms.code') },
                h('div', { className: 'mps-input-row' },
                  h('input', { id: NS + '-code', inputMode: 'numeric', autoComplete: 'one-time-code', maxLength: 6, value: code, placeholder: t('sms.codePlaceholder'), disabled, onChange: event => { setCode(digitsOnly(event.target.value, 6)); setError('') } }),
                  h('button', { type: 'button', className: 'mps-primary', disabled, onClick: signIn }, t(busy === 'login' ? 'sms.submitting' : 'sms.submit')))))
              : method === 'qr' ? h(react.Fragment, null,
                h('p', null, t('qr.title')), h('p', { className: 'mps-muted' }, t('qr.hint')),
                qrRequested ? h('div', { className: 'mps-qr', role: 'img', 'aria-label': t('qr.placeholder') }, t('qr.placeholder')) : null,
                h('div', { className: 'mps-actions' }, h('button', { type: 'button', className: 'mps-primary', disabled, onClick: () => { setQrRequested(true); preview('qr', 'feedback.qr') } }, t(busy === 'qr' ? 'qr.creating' : 'qr.create'))))
                : h(react.Fragment, null,
                  h('p', null, t('browser.title')), h('p', { className: 'mps-muted' }, t('browser.hint')),
                  h('div', { className: 'mps-actions' }, h('button', { type: 'button', className: 'mps-primary', disabled, onClick: () => preview('browser', 'feedback.browser') }, t('browser.open'))))))
      )
    }

    function ModelsPanel({ t, busy, preview, draft, setDraft, showModelId }) {
      const disabled = busy !== ''
      return h(Section, {
        title: t('models.title') + ' · ' + t('models.count', { count: MODELS.length }), note: t('models.demoHint'),
        actions: h('button', { type: 'button', disabled, onClick: () => preview('refresh', 'feedback.refresh') }, t(busy === 'refresh' ? 'action.refreshing' : 'action.refresh')),
      },
      h('div', { className: 'mps-table-wrap', role: 'region', tabIndex: 0, 'aria-label': t('models.title') },
        h('table', null,
          h('thead', null, h('tr', null, ...['enabled', 'name', 'alias', 'context', 'reasoning', 'input', 'actions'].map(key => h('th', { key, scope: 'col' }, t('models.' + key))))),
          h('tbody', null, ...MODELS.map(model => h('tr', { key: model.id },
            h('td', null, h('input', { type: 'checkbox', checked: draft.enabled[model.id], disabled, 'aria-label': t('models.enabled') + ': ' + t(model.nameKey), onChange: event => setDraft(before => ({ ...before, enabled: { ...before.enabled, [model.id]: event.target.checked } })) })),
            h('td', null, h('div', { className: 'mps-model-name' }, t(model.nameKey)), showModelId ? h('div', { className: 'mps-model-id' }, model.id) : null),
            h('td', null, h('input', { className: 'mps-alias', value: draft.aliases[model.id], disabled, autoComplete: 'off', spellCheck: false, 'aria-label': t('models.alias') + ': ' + model.id, onChange: event => setDraft(before => ({ ...before, aliases: { ...before.aliases, [model.id]: event.target.value } })) })),
            h('td', null, model.context),
            h('td', null, h('select', { className: 'mps-reasoning', value: draft.efforts[model.id], disabled, 'aria-label': t('models.reasoning') + ': ' + model.id, onChange: event => setDraft(before => ({ ...before, efforts: { ...before.efforts, [model.id]: event.target.value } })) },
              h('option', { value: '' }, t('models.default')), h('option', { value: 'low' }, 'Low'), h('option', { value: 'high' }, 'High'))),
            h('td', { className: 'mps-input-types' }, model.input.map(input => t('input.' + input)).join(' · ')),
            h('td', null, h('button', { type: 'button', disabled, onClick: () => preview('model:' + model.id, 'feedback.modelSaved') }, t('action.saveModel')))))))))
    }

    function UsagePanel({ t, busy, preview, days, setDays }) {
      const disabled = busy !== ''
      return h(react.Fragment, null,
        h(Section, { title: t('usage.balanceTitle'), actions: h('button', { type: 'button', disabled, onClick: () => preview('balance', 'feedback.balance') }, t(busy === 'balance' ? 'action.readingBalance' : 'action.readBalance')) },
          h('p', { className: 'mps-muted' }, t('usage.balanceEmpty'))),
        h(Section, {
          title: t('usage.localTitle'),
          actions: h('label', { className: 'mps-muted' }, t('usage.range') + ' ', h('select', { value: days, disabled, 'aria-label': t('usage.range'), onChange: event => setDays(Number(event.target.value)) }, ...[7, 30, 90].map(value => h('option', { key: value, value }, t('usage.days', { days: value }))))),
        },
        h('div', { className: 'mps-stats' }, ...['requests', 'input', 'output', 'reasoning'].map(key => h('div', { className: 'mps-stat', key }, h('span', { className: 'mps-muted' }, t('usage.' + key)), h('strong', null, '0')))),
        h('p', { className: 'mps-muted' }, t('usage.empty'))))
    }

    function DisplayPanel({ t, busy, display, updateDisplay }) {
      return h(Section, { title: t('tab.display') },
        h(Row, { label: t('display.balancePosition'), hint: t('display.positionHint') },
          h('select', { value: display.balancePosition, disabled: busy !== '', 'aria-label': t('display.balancePosition'), onChange: event => updateDisplay({ balancePosition: event.target.value }) },
            h('option', { value: 'inside' }, t('display.inside')), h('option', { value: 'below' }, t('display.below')))),
        h(Row, { label: t('display.showModelId'), hint: t('display.showModelIdHint') },
          h(Toggle, { checked: display.showModelId, label: t('display.showModelId'), disabled: busy !== '', onChange: value => updateDisplay({ showModelId: value }) })))
    }

    function PreviewStatus({ t }) {
      return h(TooltipPrimitive.Provider, { delayDuration: 300 },
        h(TooltipPrimitive.Root, null,
          h(TooltipPrimitive.Trigger, { asChild: true },
            h('span', { className: 'mps-status', tabIndex: 0 }, t('status.shell'))),
          h(TooltipPrimitive.Content, { className: 'mps-tooltip', sideOffset: 8, align: 'end' }, t('page.description'))))
    }

    /**
     * Preview feedback in a Radix Toast.
     *
     * The toast is controlled: it opens when a preview finishes and closes on
     * Radix's own timer or the close button, after which the next preview
     * re-opens it. `announcerContainer` keeps the live-region announcement
     * inside this page instead of `document.body`, which DSH never lets a slot
     * append to.
     */
    function PreviewToast({ feedback, t, container, onDismiss }) {
      const [open, setOpen] = react.useState(false)
      react.useEffect(() => { if (feedback) setOpen(true) }, [feedback])
      if (!feedback || !container) return null
      return h(ToastPrimitive.Provider, { duration: 4000, label: t('page.title'), announcerContainer: container },
        h(ToastPrimitive.Viewport, { className: 'mps-toast-viewport' },
          h(ToastPrimitive.Root, {
            className: 'mps-feedback', 'data-tone': feedback.tone, open,
            onOpenChange: next => { setOpen(next); if (!next) onDismiss?.() },
          },
          h(ToastPrimitive.Description, null, t('tab.' + feedback.source) + ' · ' + t(feedback.key)),
          h(ToastPrimitive.Close, { className: 'mps-toast-close', 'aria-label': t('action.dismiss') }, '×'))))
    }

    function SettingsPage({ t }) {
      const [tab, setTab] = react.useState('accounts')
      const [draft, setDraft] = react.useState(() => cloneDraft(DEFAULT_MODEL_DRAFT))
      const [display, setDisplay] = react.useState({ balancePosition: 'below', showModelId: true })
      const [days, setDays] = react.useState(30)
      const [busy, setBusy] = react.useState('')
      const [feedback, setFeedback] = react.useState(null)
      const timer = react.useRef(null)
      const [pageNode, setPageNode] = react.useState(null)
      const disabled = busy !== ''
      react.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
      const preview = (action, key) => {
        if (timer.current) clearTimeout(timer.current)
        setBusy(action)
        setFeedback(null)
        timer.current = setTimeout(() => {
          timer.current = null
          setBusy('')
          setFeedback({ tone: 'ok', key, source: tab })
        }, 450)
      }
      const updateDisplay = changes => { setDisplay(before => ({ ...before, ...changes })); preview('display', 'feedback.display') }
      const panel = (name, child) => h(TabsPrimitive.Content, {
        value: name, forceMount: true, className: 'mps-panel',
        id: NS + '-panel-' + name, 'aria-labelledby': NS + '-tab-' + name,
      }, child)
      return h('section', { className: 'mps-page', ref: setPageNode, 'aria-label': t('page.title'), 'aria-busy': disabled },
        h('style', null, css),
        h('div', { className: 'mps-hero' },
          h('div', null,
            h('div', { className: 'mps-head' }, h('h2', null, t('page.title')), h(PreviewStatus, { t })),
            h('p', { className: 'mps-muted' }, t('page.description'))),
          h(LinkMap, { t })),
        h(PreviewToast, { feedback, t, container: pageNode, onDismiss: () => setFeedback(null) }),
        h(TabsPrimitive.Root, { value: tab, onValueChange: setTab, className: 'mps-tabs-root' },
          h(SlidingTabs, {
            listClassName: 'mps-tabs',
            items: TABS, index: Math.max(0, TABS.findIndex(([id]) => id === tab)),
            label: t('page.title'),
          },
          ...TABS.map(([id, key]) => h(TabsPrimitive.Trigger, {
            key: id, value: id, id: NS + '-tab-' + id, className: 'mps-tab',
          }, t(key)))),
          panel('accounts', h(AccountPanel, { t, busy, preview })),
          panel('models', h(ModelsPanel, { t, busy, preview, draft, setDraft, showModelId: display.showModelId })),
          panel('usage', h(UsagePanel, { t, busy, preview, days, setDays })),
          panel('display', h(DisplayPanel, { t, busy, display, updateDisplay }))),
      )
    }

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, dictionaries))
      const t = ctx.locale.bind(NS)
      ctx.slots.inject('settings.section', () => {
        const stops = [ctx.slots.register({ name: 'settings.section', id: NS, order: 33, label: () => t('section.label'), locale: NS, inject: () => ({ t }) }, SettingsPage)]
        try {
          stops.push(ctx.slots.inject('settings.section.icon', () => ctx.slots.register({ name: 'settings.section.icon', id: NS, locale: NS }, SectionIcon)))
        } catch { /* The page remains available without its icon. */ }
        return () => { for (const stop of stops.reverse()) if (typeof stop === 'function') stop() }
      })
    }

const name = NS + '-client'

export { apply, inject, name }
