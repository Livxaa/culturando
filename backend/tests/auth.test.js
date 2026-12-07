import assert from 'node:assert/strict'
import { test } from 'node:test'
import { validateLogin, validateRegister } from '../src/validators/schemas.js'

test('validateRegister deve rejeitar email sem @', () => {
  assert.throws(
    () => validateRegister({ name: 'User', email: 'invalido', password: '123', state: 'SP' }),
    (err) => err.code === 'VALIDATION_ERROR'
  )
})

test('validateRegister deve aceitar apenas perfis de comprador ou organizador', () => {
  assert.doesNotThrow(() => validateRegister({
    name: 'User',
    email: 'user@example.com',
    password: '123456',
    state: 'SP',
    role: 'organizer',
  }))
  assert.throws(
    () => validateRegister({ name: 'User', email: 'user@example.com', password: '123456', state: 'SP', role: 'admin' }),
    (err) => err.code === 'VALIDATION_ERROR' && Boolean(err.fields.role)
  )
})

test('validateLogin deve exigir email e senha', () => {
  assert.throws(
    () => validateLogin({ email: '' }),
    (err) => err.code === 'VALIDATION_ERROR'
  )
})
