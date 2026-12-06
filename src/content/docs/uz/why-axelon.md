---
title: Nega Axelon?
description: Axelon qanday muammolarni hal qiladi, asosiy g'oyalari, kimga mos va kimga hozircha mos emas.
---

Axelon — web, server va (keyinroq) ilovalar uchun **bitta** framework: `.axl` komponentlar, nozik reaktivlik, server render, fayl marshrutlash va xavfsiz backend bitta paketlar oilasida.

## Asosiy g'oyalar

| G'oya | Amalda |
|---|---|
| **Kompilyator birinchi** | `.axl` fayl build vaqtida aniq JS'ga aylanadi; xatolar fayl, qator va ustun bilan, yozish paytida |
| **Virtual DOM yo'q** | Holat o'zgarsa, faqat unga bog'langan matn yoki atribut yangilanadi |
| **HTML birinchi** | Har bir sahifa serverda to'liq HTML; JS keyin jonlantiradi — SEO va tezlik standart |
| **Xavfsizlik standart** | CSRF, rate limit, CSP, Host tekshiruvi, xavfsiz cookie'lar — yoqish shart emas |
| **Bitta loyiha — frontend + backend** | `src/routes` sahifalar, `src/api` endpoint'lar, `src/server` server kodi — bitta `npm run dev` |
| **Halollik** | Har bir imkoniyat test bilan; sinalmagan narsalar ochiq yozilgan (`docs/STATE.md`) |

## Bir qarashda

```axl
<script>
import { state, computed } from '@axelon/core'

export async function load() {
  return { title: 'Do‘kon', products: [{ id: 1, name: 'Vaza', price: 120000 }, { id: 2, name: 'Piyola', price: 45000 }] }
}

const props = defineProps({ data: undefined })
const cart = state([])
const total = computed(() => cart.value.reduce((s, p) => s + p.price, 0))
function add(p) { cart.value = [...cart.value, p] }
</script>

<template>
  <h1>Do'kon</h1>
  <for each="p in props.data.products" key="p.id">
    <button on:click="add(p)">{{ p.name }} — {{ p.price }}</button>
  </for>
  <p>Savat: {{ cart.value.length }} ta, {{ total.value }} so'm</p>
</template>
```

Bitta fayl: server ma'lumoti (`load`), reaktiv holat, hisoblangan qiymat, hodisa — va bularning hammasi serverda HTML bo'lib chiziladi.

## Kimga mos

- Kontent saytlari, bloglar, hujjatlar (SSG, SEO, tezlik).
- Biznes ilovalari: panel, CRM, ichki tizimlar (SSR, auth, baza, formalar).
- Kichik jamoalar: frontend va backend bitta tilda, bitta repo'da.
- O'zbek tilida o'rganuvchilar — hujjatlar avval o'zbekcha yozilgan.

## Kimga hozircha mos emas

- **Barqaror API kerak bo'lgan katta production loyiha**: Axelon 0.1.0, experimental — 1.0 gacha API o'zgarishi mumkin.
- Katta tayyor ekotizim (minglab plagin va UI kutubxona) kerak bo'lsa — React/Vue ekotizimi hozircha ancha katta.
- Native mobil/desktop renderer kerak bo'lsa — hozircha faqat WebView qobiqlari (Tauri, Electron, Capacitor).

## Keyingi qadam

[O'rnatish](/docs/installation) → [Darslik](/docs/tutorial) → [Sintaksis](/docs/syntax/anatomy).
