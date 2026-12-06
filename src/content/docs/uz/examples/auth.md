---
title: "Misol: kirish va himoyalangan sahifa"
description: Login sahifasi, sessiya, faqat kirganlar uchun sahifa, chiqish va ?next= bilan qaytish.
---

Server qismi (`src/server/middleware.js`, `src/server/auth.js`, `src/api/auth/*.js`) — [Autentifikatsiya](/docs/server/auth) sahifasidagi kod. Bu yerda UI.

## Login sahifasi

```axl title="src/routes/login/page.axl"
<script>
import { state, navigate } from '@axelon/core'

export function load({ query }) {
  const next = query.get('next') ?? '/account'
  // faqat shu sayt ichidagi yo'l (ochiq yo'naltirishdan himoya)
  return { title: 'Kirish', next: next.startsWith('/') && !next.startsWith('//') ? next : '/account' }
}

const props = defineProps({ data: undefined })
const email = state('')
const password = state('')
const error = state('')
const busy = state(false)

async function login() {
  busy.value = true
  error.value = ''
  try {
    const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: email.value, password: password.value }) })
    if (!res.ok) { error.value = (await res.json()).error.message; return }
    await navigate(props.data.next, { replace: true })
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="card" on:submit.prevent="login">
    <h1>Kirish</h1>
    <label>Email <input type="email" bind:value="email.value" autocomplete="username" required /></label>
    <label>Parol <input type="password" bind:value="password.value" autocomplete="current-password" required /></label>
    <if condition="error.value"><p role="alert">{{ error.value }}</p></if>
    <button :disabled="busy.value">Kirish</button>
  </form>
</template>
```

## Himoyalangan sahifa

```axl title="src/routes/account/page.axl"
<script>
import { navigate } from '@axelon/core'
import { currentUser } from '../../server/auth.js'

export async function load({ ctx, url }) {
  const user = await currentUser(ctx)
  if (user === null) {
    ctx.redirect('/login?next=' + encodeURIComponent(url.pathname))
    return null
  }
  return { title: 'Hisobim', user }
}

const props = defineProps({ data: undefined })

async function logout() {
  await fetch('/api/auth/logout', { method: 'POST' })
  await navigate('/login', { replace: true })
}
</script>

<template>
  <h1>Hisobim</h1>
  <p>Siz {{ props.data.user.email }} sifatida kirdingiz.</p>
  <button on:click="logout">Chiqish</button>
</template>
```

**Oqim:** `/account` → kirilmagan → 302 `/login?next=/account` → kirish → `navigate('/account', { replace: true })` (orqaga bosilsa login sahifasiga qaytmaydi). Sayt ichidagi havoladan kelinganda yo'naltirish sahifani qayta yuklamaydi.
