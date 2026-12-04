/**
 * Pure values and validation shared by the Client components and the offline
 * tests. Nothing here touches React, the DOM, or DSH services, so a test can
 * require it directly without a renderer.
 */

const TABS = [['accounts', 'tab.accounts'], ['models', 'tab.models'], ['usage', 'tab.usage'], ['display', 'tab.display']]

const AUTH_TABS = [['sms', 'accounts.sms'], ['qr', 'accounts.qr'], ['browser', 'accounts.browser']]

const MODELS = [
  { id: 'demo-chat', nameKey: 'models.demoChat', context: '128,000', input: ['text'] },
  { id: 'demo-vision', nameKey: 'models.demoVision', context: '64,000', input: ['text', 'image'] },
]

const DEFAULT_MODEL_DRAFT = {
  aliases: { 'demo-chat': '', 'demo-vision': '' },
  enabled: { 'demo-chat': true, 'demo-vision': true },
  efforts: { 'demo-chat': '', 'demo-vision': '' },
}

/** Demo mobile number: 11 digits, the shape a mainland number takes. */
const validateMobile = value => /^\d{11}$/.test(String(value ?? ''))

/** Demo short code: exactly 6 digits. */
const validateCode = value => /^\d{6}$/.test(String(value ?? ''))

/** Keep digits only, bounded to a length, so paste never breaks the field. */
const digitsOnly = (value, maxLength) => String(value ?? '').replace(/\D/g, '').slice(0, maxLength)

/** Independent copy of the draft, so a page never mutates the shared default. */
const cloneDraft = draft => ({
  aliases: { ...draft.aliases },
  enabled: { ...draft.enabled },
  efforts: { ...draft.efforts },
})

export { AUTH_TABS, DEFAULT_MODEL_DRAFT, MODELS, TABS, cloneDraft, digitsOnly, validateCode, validateMobile }
