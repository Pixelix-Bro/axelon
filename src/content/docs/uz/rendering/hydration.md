---
title: Hydration
description: Server HTML'ini brauzerda qayta ishlatish, nomuvofiqlik sabablari va ularni tuzatish.
---

![](/docs-img/hydration.svg "Server HTML → brauzer mavjud DOM'ni qabul qiladi va hodisalarni ulaydi")

**Hydration** — serverda chizilgan HTML'ni brauzerda tashlab yubormasdan, **o'sha DOM elementlarini qabul qilib** hodisalar va reaktivlikni ulash. Natija: foydalanuvchi sahifani darhol ko'radi, keyin u interaktiv bo'ladi, hech narsa "miltillamaydi".

## Qanday ishlaydi

1. Server HTML'ni va `load()` ma'lumotini sahifaga yozadi.
2. Brauzer komponentni xuddi serverdagidek ishga tushiradi.
3. Har bir element, matn va atribut mavjud DOM bilan solishtiriladi va qayta yaratilmaydi.
4. `onMount` hook'lari ishlaydi.

Server tomonidan yuklangan kalitli [`resource`](/docs/reactivity/resource) lar qayta so'ralmaydi.

## Nomuvofiqlik (mismatch)

Agar brauzer boshqacha natija chizsa (masalan, serverda `10:00`, brauzerda `10:01`), Axelon ogohlantiradi va **xavfsiz yo'l** tutadi: shu sahifani brauzerda noldan chizadi. Sahifa ishlaydi, lekin hydration foydasi yo'qoladi.

```text
AXR0901 Hydration mismatch in …: expected text "10:01", server HTML has … Falling back to a full client render.
```

## Odatiy sabablar va yechimlar

| Sabab | Yechim |
|---|---|
| `new Date()`, `Math.random()` template'da | Qiymatni `load()` da hisoblab bering yoki `onMount` da o'rnating |
| `window`, `localStorage` ga qarab turli HTML | Boshlang'ich qiymat bir xil bo'lsin, brauzer qiymatini `onMount` da qo'ying |
| Vaqt zonasi / til bo'yicha formatlash | Zonani aniq bering: `toLocaleString('uz', { timeZone: 'Asia/Tashkent' })` |
| Noto'g'ri HTML (`<p>` ichida `<div>`) | Brauzer HTML'ni o'zgartiradi — to'g'ri tuzilma yozing |
| Brauzer kengaytmalari DOM'ni o'zgartiradi | Odatda zararsiz; inkognitoda tekshiring |

```axl
<script>
import { state, onMount } from '@axelon/core'
const now = state('')
onMount(() => {
  now.value = new Date().toLocaleTimeString('uz')
  const id = setInterval(() => { now.value = new Date().toLocaleTimeString('uz') }, 1000)
  return () => clearInterval(id)
})
</script>

<template>
  <time>{{ now.value || '—' }}</time>
</template>
```

## Tekshirish

Development rejimida pastki burchakdagi **Axelon** tugmasi hydration natijasini ko'rsatadi: `adopted` (DOM qabul qilindi) yoki `fallback`. Konsolda ham `AXR0901` chiqadi.

## Hydration'dan voz kechish

Interaktivlik kerak bo'lmagan sahifalar uchun `{ "client": false }` — JS umuman yuborilmaydi. Faqat bir nechta komponent kerak bo'lsa — [Orollar](/docs/rendering/islands).
