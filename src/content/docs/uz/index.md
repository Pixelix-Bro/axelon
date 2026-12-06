---
title: Kirish
description: Axelon nima, u qanday muammolarni hal qiladi va hujjatlarni qayerdan boshlab o'qish kerak.
---

**Axelon** (paketlar `@axelon/*`, buyruq `axelon`) — web ilovalar yaratish uchun to'liq framework. Unda o'zining komponent formati (`.axl`), reaktivlik tizimi, kompilyatori, server rendering'i, router'i, keshi, HTTP serveri va CLI'si bor. Bularning hammasi bitta loyihada birga ishlaydi va birga sinovdan o'tgan.

```axl title="src/routes/page.axl"
<script lang="ts">
import { state } from '@axelon/core'

const count = state(0)
function add() {
  count.value += 1
}
</script>

<template>
  <h1>Salom, Axelon!</h1>
  <button on:click="add">{{ count.value }} marta bosildi</button>
</template>
```

Bu fayl `/` manzilidagi sahifa bo'ladi. Server uni tayyor HTML qilib yuboradi, brauzer esa shu HTML'ni "jonlantiradi": tugma bosilganda faqat raqam yangilanadi, sahifaning qolgan qismi qayta chizilmaydi.

## Axelon nimalardan iborat

| Qism | Nima qiladi |
|---|---|
| `.axl` komponentlar | HTML'ga o'xshash template, oddiy JavaScript/TypeScript `<script>`, scoped `<style>` |
| Reaktivlik | `state`, `computed`, `effect`, `resource` — virtual DOM'siz, nozik yangilanishlar |
| Routing | Fayl asosida: papka — bu URL. Dinamik qismlar, layout'lar, guruhlar |
| Rendering | SSR, SSG, CSR va ularning aralashmasi; haqiqiy hydration; JavaScript'siz sahifalar |
| Server | API marshrutlari, middleware, sessiyalar, validatsiya, WebSocket, fon vazifalari |
| Xavfsizlik | Escape, CSP, CSRF, rate limit, parol xeshlash — sukut bo'yicha yoqilgan |
| Media | `<Image>` va `<Video>` ichida bor; Video Engine (FFmpeg) alohida paket |
| Platformalar | Web, Android va iOS (Capacitor), Windows, macOS va Linux (Tauri yoki Electron) |

## Kimlar uchun

- Bitta tilda (JavaScript yoki TypeScript) ham frontend, ham backend yozmoqchi bo'lganlar uchun.
- SEO muhim bo'lgan saytlar uchun: sahifa serverda to'liq HTML bo'lib tayyorlanadi.
- Xavfsizlikni har safar qo'lda sozlashni istamaganlar uchun: himoyalar sukut bo'yicha yoqilgan.

::: warning Holati: 0.1.0, experimental
Axelon hali erta bosqichda. Bu hujjatlarda yozilgan har bir imkoniyat avtomatik testlar bilan tekshirilgan. Hali qilinmagan narsalar ham ochiq yozilgan — masalan, Safari va Firefox'da avtomatik sinov hali yo'q.
:::

## Qayerdan boshlash kerak

::: cards
- [O'rnatish](/docs/installation) Yangi loyiha yaratish va ishga tushirish — 2 daqiqa.
- [Darslik](/docs/tutorial) Qadam-baqadam to'liq ilova: sahifalar, API, baza, deploy.
- [Axelon sintaksisi](/docs/syntax/anatomy) `.axl` faylining har bir qismi, eng kichik detalgacha.
- [Misollar](/docs/examples) Hisoblagich, todo, forma, login, qidiruv, modal oyna va boshqalar.
:::

## Hujjat qanday tuzilgan

1. **Boshlash** — o'rnatish, loyiha tuzilishi va darslik.
2. **Axelon sintaksisi** — template'ning har bir qoidasi alohida sahifada.
3. **Komponentlar** va **Reaktivlik** — ilovaning "miya" qismi.
4. **Routing**, **Ma'lumotlar** va **Rendering** — sahifalar, `load()`, API va render rejimlari.
5. **Server** — middleware, autentifikatsiya, baza, WebSocket, fon vazifalari.
6. **Deploy va platformalar** — Vercel, Docker, statik hosting, desktop va mobil.
7. **Ma'lumotnoma** — CLI, konfiguratsiya, API va xato kodlari ro'yxati.

::: tip Qidiruv
Istalgan sahifada <kbd>Ctrl</kbd> + <kbd>K</kbd> (macOS'da <kbd>⌘</kbd> + <kbd>K</kbd>) yoki <kbd>/</kbd> tugmasini bosing — hamma sahifa va sarlavhalar bo'yicha qidiradi.
:::
