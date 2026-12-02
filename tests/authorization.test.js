import test from 'node:test'
import assert from 'node:assert/strict'
import { authenticate, accessDecision, readSession, saveSession, clearSession } from '../src/auth/authorization.js'
const storage = () => { const m = new Map(); return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)} }
test('guest redirected to login',()=>assert.equal(accessDecision(null,['admin']),'login'))
test('user denied admin routes',()=>assert.equal(accessDecision({role:'user'},['admin']),'denied'))
test('admin allowed',()=>assert.equal(accessDecision({role:'admin'},['admin']),'allow'))
test('both roles allowed profile',()=>{for(const role of ['admin','user'])assert.equal(accessDecision({role}),'allow')})
test('admin credentials checked',()=>{assert.equal(authenticate('admin','Admin123!',storage()).role,'admin');assert.equal(authenticate('admin','bad',storage()),null)})
test('user credentials checked',()=>assert.equal(authenticate('user','User123!',storage()).role,'user'))
test('session saved and cleared',()=>{const s=storage();const u=authenticate('admin','Admin123!',s);saveSession(s,u);assert.deepEqual(readSession(s),u);clearSession(s);assert.equal(readSession(s),null)})
test('unknown role rejected',()=>{const s=storage();saveSession(s,{username:'x',role:'other'});assert.equal(readSession(s),null)})
