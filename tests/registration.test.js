import test from 'node:test'
import assert from 'node:assert/strict'
import { emptyRegistration, validateRegistration, registerProfile, readUsers } from '../src/auth/registration.js'
const valid = { fullName: 'Pembaca Buku', email: 'reader@example.com', username: 'reader', password: 'password123', confirmPassword: 'password123' }
const memoryStorage = () => { const map = new Map(); return { getItem: key => map.get(key) ?? null, setItem: (key, value) => map.set(key, value) } }
test('all empty fields rejected', () => assert.equal(Object.keys(validateRegistration(emptyRegistration)).length, 5))
test('valid input accepted', () => assert.deepEqual(validateRegistration(valid), {}))
test('invalid email rejected', () => assert.ok(validateRegistration({ ...valid, email: 'invalid' }).email))
test('invalid username rejected', () => assert.ok(validateRegistration({ ...valid, username: 'a b' }).username))
test('short password rejected', () => assert.ok(validateRegistration({ ...valid, password: '123' }).password))
test('password mismatch rejected', () => assert.ok(validateRegistration({ ...valid, confirmPassword: 'different' }).confirmPassword))
test('profile stored without password', () => { const storage = memoryStorage(); const result = registerProfile(valid, storage); assert.deepEqual(readUsers(storage), [result.profile]); assert.equal(result.profile.password, undefined); assert.equal(result.profile.confirmPassword, undefined) })
test('duplicate email and username rejected case-insensitively', () => { const storage = memoryStorage(); registerProfile(valid, storage); const result = registerProfile({ ...valid, email: 'READER@example.com', username: 'READER' }, storage); assert.ok(result.errors.email); assert.ok(result.errors.username); assert.equal(readUsers(storage).length, 1) })
test('invalid submission does not save profile', () => { const storage = memoryStorage(); registerProfile(emptyRegistration, storage); assert.deepEqual(readUsers(storage), []) })
