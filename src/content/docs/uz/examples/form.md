---
title: "Misol: ro'yxatdan o'tish formasi"
description: Brauzerda jonli tekshiruv, serverda sxema validatsiyasi, maydon xatolari va qulay forma.
---

## Server

```js title="src/api/signup.js"
import { v, validateJson, HttpError } from '@axelon/server'

const Signup = v.object({
  name: v.string().trim().min(2, 'Ism kamida 2 harf').max(80),
  email: v.string().trim().email('Email noto‘g‘ri').max(254),
  password: v.string().min(8, 'Parol kamida 8 belgi').max(128).refine(p => /\d/.test(p), 'Kamida bitta raqam'),
  terms: v.boolean().refine(x => x === true, 'Shartlarni qabul qiling'),
})

const taken = new Set(['ada@example.com'])

export async function POST(ctx) {
  const body = await validateJson(ctx, Signup)
  if (taken.has(body.email.toLowerCase())) throw new HttpError(409, 'Bu email band')
  ctx.status(201)
  return { ok: true, name: body.name }
}
```

## Sahifa

```axl title="src/routes/signup/page.axl"
<script>
import { state, computed } from '@axelon/core'

const form = state({ name: '', email: '', password: '', terms: false })
const errors = state({})
const touched = state({})
const sending = state(false)
const done = state('')

const strength = computed(() => {
  const p = form.value.password
  return [p.length >= 8, /\d/.test(p), /[A-Z]/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length
})

function set(field, value) { form.value = { ...form.value, [field]: value } }
function touch(field) { touched.value = { ...touched.value, [field]: true } }
function setName(e) { set('name', e.currentTarget.value) }
function setEmail(e) { set('email', e.currentTarget.value) }
function setPassword(e) { set('password', e.currentTarget.value) }
function setTerms(e) { set('terms', e.currentTarget.checked) }

async function submit() {
  sending.value = true
  errors.value = {}
  try {
    const res = await fetch('/api/signup', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form.value) })
    const body = await res.json()
    if (res.status === 422) { errors.value = Object.fromEntries(body.error.details.issues.map(i => [i.path, i.message])); return }
    if (!res.ok) { errors.value = { form: body.error.message }; return }
    done.value = body.name
  } catch {
    errors.value = { form: 'Tarmoq xatosi. Qayta urinib ko‘ring.' }
  } finally {
    sending.value = false
  }
}
</script>

<config>
{ "title": "Ro'yxatdan o'tish" }
</config>

<template>
  <if condition="done.value">
    <p role="status" class="ok">Xush kelibsiz, {{ done.value }}!</p>
    <else>
      <form class="card" on:submit.prevent="submit" novalidate>
        <h1>Ro'yxatdan o'tish</h1>

        <label for="f-name">Ism</label>
        <input id="f-name" :value="form.value.name" on:input="setName" on:blur="touch('name')" autocomplete="name" :aria-invalid="!!errors.value.name" aria-describedby="e-name" />
        <small id="e-name" class="err">{{ errors.value.name ?? '' }}</small>

        <label for="f-email">Email</label>
        <input id="f-email" type="email" :value="form.value.email" on:input="setEmail" on:blur="touch('email')" autocomplete="email" :aria-invalid="!!errors.value.email" aria-describedby="e-email" />
        <small id="e-email" class="err">{{ errors.value.email ?? '' }}</small>

        <label for="f-pass">Parol</label>
        <input id="f-pass" type="password" :value="form.value.password" on:input="setPassword" autocomplete="new-password" aria-describedby="e-pass" />
        <meter min="0" max="4" :value="strength.value" aria-label="Parol kuchi"></meter>
        <small id="e-pass" class="err">{{ errors.value.password ?? '' }}</small>

        <label class="check"><input type="checkbox" :checked="form.value.terms" on:change="setTerms" /> Shartlarni qabul qilaman</label>
        <small class="err">{{ errors.value.terms ?? '' }}</small>

        <if condition="errors.value.form"><p role="alert" class="err">{{ errors.value.form }}</p></if>
        <button :disabled="sending.value">{{ sending.value ? 'Yuborilmoqda…' : 'Hisob yaratish' }}</button>
      </form>
    </else>
  </if>
</template>

<style scoped>
.card { display: grid; gap: .35rem; max-width: 26rem; margin: 3rem auto; padding: 2rem; border-radius: 20px; background: rgba(255, 255, 255, .04); border: 1px solid rgba(255, 255, 255, .08); backdrop-filter: blur(16px); }
.err { color: #ff5a50; min-height: 1.1em; }
meter { width: 100%; }
button { margin-top: .75rem; padding: .8rem; border: 0; border-radius: 12px; background: #ff2d20; color: #fff; font-weight: 600; box-shadow: 0 10px 30px rgba(255, 45, 32, .35); }
button:disabled { opacity: .6; }
</style>
```

Maydonlar bitta `form` obyektida — bu holda `bind:value` o'rniga `:value` + `on:input` ishlatiladi, chunki `bind:` faqat to'g'ridan-to'g'ri `state` qiymatiga bog'lanadi.
