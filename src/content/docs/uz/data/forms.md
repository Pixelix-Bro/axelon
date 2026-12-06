---
title: Formalar
description: JavaScript'siz ham ishlaydigan forma, brauzerda yuborish, maydon xatolari, yuborilmoqda holati va qulaylik.
---

Eng ishonchli forma — **avval HTML** sifatida ishlaydigan, keyin JavaScript bilan yaxshilanadigan forma.

## 1-qadam: HTML forma + API

```js title="src/api/contact.js"
import { v, validateForm } from '@axelon/server'

const Contact = v.object({
  name: v.string().trim().min(2, 'Ismingizni yozing'),
  email: v.string().trim().email('Email noto‘g‘ri'),
  message: v.string().trim().min(10, 'Xabar juda qisqa').max(2000),
})

export async function POST(ctx) {
  const data = await validateForm(ctx, Contact)
  console.log('Yangi xabar:', data.email)
  if (ctx.query.get('js') === '1') return { ok: true }
  ctx.redirect('/contact/thanks', 303)
}
```

```axl title="src/routes/contact/page.axl"
<template>
  <form method="post" action="/api/contact">
    <label>Ism <input name="name" required minlength="2" autocomplete="name" /></label>
    <label>Email <input name="email" type="email" required autocomplete="email" /></label>
    <label>Xabar <textarea name="message" required minlength="10"></textarea></label>
    <button>Yuborish</button>
  </form>
</template>
```

JavaScript yuklanmagan bo'lsa ham forma ishlaydi: brauzer POST yuboradi, server **303** bilan "rahmat" sahifasiga yo'naltiradi (sahifani yangilash formani qayta yubormaydi).

## 2-qadam: brauzerda yaxshilash

```axl title="src/routes/contact/page.axl"
<script>
import { state } from '@axelon/core'
const errors = state({})
const sending = state(false)
const sent = state(false)

async function submit(event) {
  const form = event.currentTarget
  sending.value = true
  errors.value = {}
  try {
    const res = await fetch('/api/contact?js=1', { method: 'POST', body: new URLSearchParams(new FormData(form)) })
    if (res.status === 422) {
      const { error } = await res.json()
      errors.value = Object.fromEntries(error.details.issues.map(i => [i.path, i.message]))
      return
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    sent.value = true
    form.reset()
  } catch {
    errors.value = { form: 'Yuborib bo‘lmadi. Qayta urinib ko‘ring.' }
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <if condition="sent.value">
    <p role="status">Rahmat! Xabaringiz yuborildi.</p>
    <else>
      <form method="post" action="/api/contact" on:submit.prevent="submit" novalidate>
        <label>Ism
          <input name="name" required :aria-invalid="!!errors.value.name" aria-describedby="e-name" />
        </label>
        <small id="e-name" class="err">{{ errors.value.name ?? '' }}</small>

        <label>Email
          <input name="email" type="email" required :aria-invalid="!!errors.value.email" aria-describedby="e-email" />
        </label>
        <small id="e-email" class="err">{{ errors.value.email ?? '' }}</small>

        <label>Xabar
          <textarea name="message" required :aria-invalid="!!errors.value.message" aria-describedby="e-msg"></textarea>
        </label>
        <small id="e-msg" class="err">{{ errors.value.message ?? '' }}</small>

        <if condition="errors.value.form"><p role="alert">{{ errors.value.form }}</p></if>
        <button :disabled="sending.value">{{ sending.value ? 'Yuborilmoqda…' : 'Yuborish' }}</button>
      </form>
    </else>
  </if>
</template>

<style scoped>
.err { color: #ff5a50; min-height: 1.2em; display: block; }
</style>
```

## Nazorat qilinadigan yoki oddiy

| Usul | Qachon |
|---|---|
| `FormData(form)` (yuqoridagidek) | Oddiy formalar — kam kod |
| `bind:value` har bir maydonda | Jonli tekshiruv, maydonlar bir-biriga bog'liq, oldindan ko'rish |

## Qoidalar

- Validatsiya **serverda** majburiy; brauzerdagi `required`, `minlength` — faqat qulaylik.
- Har bir `input` ga `<label>`. Xato — `aria-invalid` + `aria-describedby`.
- Yuborilayotganda tugmani o'chiring — ikki marta yuborilmasin.
- To'lov kabi muhim amallar uchun serverda [idempotentlik](/docs/data/pulse-advanced) kaliti.
