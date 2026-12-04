import test from 'node:test'
import assert from 'node:assert/strict'
import { AUTH_TABS, DEFAULT_MODEL_DRAFT, MODELS, TABS, digitsOnly, validateCode, validateMobile } from '../src/logic.js'

test('main tabs keep the account-first order and translated keys', () => {
  assert.deepEqual(TABS.map(([id]) => id), ['accounts', 'models', 'usage', 'display'])
  for (const [, key] of TABS) assert.match(key, /^tab\./)
})

test('sign-in methods are exactly the three non-secret flows', () => {
  assert.deepEqual(AUTH_TABS.map(([id]) => id), ['sms', 'qr', 'browser'])
  assert.equal(AUTH_TABS.some(([id]) => /key|token|password/i.test(id)), false)
})

test('mobile validation accepts only 11 digits', () => {
  assert.equal(validateMobile('13800000000'), true)
  assert.equal(validateMobile('138'), false)
  assert.equal(validateMobile('138000000000'), false)
  assert.equal(validateMobile('1380000000a'), false)
  assert.equal(validateMobile(''), false)
  assert.equal(validateMobile(undefined), false)
  // The field always hands over a string; coercion keeps a pasted number usable.
  assert.equal(validateMobile(13800000000), true)
})

test('code validation accepts only 6 digits', () => {
  assert.equal(validateCode('123456'), true)
  assert.equal(validateCode('12345'), false)
  assert.equal(validateCode('1234567'), false)
  assert.equal(validateCode('12345a'), false)
  assert.equal(validateCode(''), false)
})

test('digit sanitising strips paste noise and bounds the length', () => {
  assert.equal(digitsOnly(' 138 0000 0000 ', 11), '13800000000')
  assert.equal(digitsOnly('13800000000999', 11), '13800000000')
  assert.equal(digitsOnly('12-34 56', 6), '123456')
  assert.equal(digitsOnly('abc', 6), '')
  assert.equal(digitsOnly(undefined, 6), '')
})

test('the model draft covers every demo model without hidden extras', () => {
  const ids = MODELS.map(model => model.id)
  assert.deepEqual(Object.keys(DEFAULT_MODEL_DRAFT.enabled).sort(), [...ids].sort())
  assert.deepEqual(Object.keys(DEFAULT_MODEL_DRAFT.aliases).sort(), [...ids].sort())
  assert.deepEqual(Object.keys(DEFAULT_MODEL_DRAFT.efforts).sort(), [...ids].sort())
  assert.equal(ids.length, 2, 'the shell shows two synthetic rows')
  for (const model of MODELS) assert.match(model.nameKey, /^models\./)
})
