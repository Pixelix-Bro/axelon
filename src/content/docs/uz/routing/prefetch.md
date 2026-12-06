---
title: Oldindan yuklash
description: Havolaga sichqoncha olib borilganda yoki u ekranda ko'ringanda keyingi sahifa ma'lumotini oldindan yuklash.
---

Foydalanuvchi havolani bosishidan oldin Axelon keyingi sahifaning kodini va `load()` ma'lumotini yuklab qo'yadi. Natijada bosish deyarli darhol ochiladi.

| Qachon | Qanday |
|---|---|
| Sichqoncha havola ustiga kelganda, fokus yoki teginishda | Darhol |
| Havola ekranda ko'rinsa (200px oldindan) | Brauzer bo'sh paytida |

Hech narsa sozlash shart emas — bu odatiy xatti-harakat.

## Qoidalar

- Oldindan yuklangan ma'lumot **15 soniya** yangi hisoblanadi; undan keyin bosilsa, qayta so'raladi.
- Bir vaqtda 50 tadan ortiq yozuv saqlanmaydi.
- Brauzerda "Trafikni tejash" (`Save-Data`) yoqilgan bo'lsa, ekrandagi havolalar avtomatik yuklanmaydi — faqat sichqoncha/teginishda.
- Boshqa domen, `target="_blank"` va `download` havolalari yuklanmaydi.

## O'chirish

Og'ir yoki yon ta'sirli sahifalar uchun (masalan, har ochilishda hisoblagich oshadigan):

```axl
<template>
  <a href="/reports/heavy" data-no-prefetch>Katta hisobot</a>
</template>
```

::: warning load() yon ta'sirsiz bo'lsin
Oldindan yuklash `load()` ni foydalanuvchi bosmasdan ham chaqirishi mumkin. Shuning uchun `load()` da faqat **o'qing**: yozish, xat yuborish, hisoblagichni oshirish — [API marshrutlari](/docs/data/api-routes) va POST so'rovlar ishi.
:::

## Statik eksportda

[Statik eksport](/docs/rendering/static-export) qilingan saytda ma'lumot JSON fayllar sifatida (`/__axelon/data/<sahifa>.json`) yoziladi va xuddi shunday oldindan yuklanadi.
