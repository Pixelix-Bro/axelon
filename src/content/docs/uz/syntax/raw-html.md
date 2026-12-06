---
title: Xom HTML unsafe:html
description: Ishonchli HTML'ni chiqarish, nima uchun "unsafe" deb nomlangan va foydalanuvchi matnini qanday xavfsiz qilish kerak.
---

`{{ }}` har doim matnni escape qiladi. Agar HTML'ni HTML sifatida chiqarish kerak bo'lsa — masalan, serverda Markdown'dan tayyorlangan maqola — `unsafe:html` ishlatiladi:

```axl
<script>
const props = defineProps({ data: undefined })
</script>

<template>
  <article class="prose" unsafe:html="props.data.html"></article>
</template>
```

Qoidalar:

- Element **bo'sh** bo'lishi kerak — `unsafe:html` bor elementga bola elementlar yozib bo'lmaydi.
- Qiymat — ifoda (string). U o'zgarsa, elementning ichi butunlay almashtiriladi.
- Ichidagi HTML reaktiv emas: undagi `{{ }}` yoki `on:` ishlamaydi — bu oddiy HTML.

::: danger Nima uchun "unsafe"
Foydalanuvchi kiritgan matnni to'g'ridan-to'g'ri `unsafe:html` ga bersangiz, `<img onerror=…>` kabi kod sahifangizda ishga tushishi mumkin (XSS). Nom ataylab qo'rqituvchi: kod ko'rib chiqishda darhol ko'zga tashlanadi.
:::

## Xavfsiz foydalanish

| Manba | Xavfsizmi |
|---|---|
| O'zingiz yozgan Markdown, build paytida HTML'ga aylantirilgan | Ha |
| Bazadagi, admin yozgan va serverda sanitizatsiya qilingan HTML | Ha (sanitizatsiyadan keyin) |
| Izohlar, profil matni — har qanday foydalanuvchi matni | **Yo'q** — `{{ }}` ishlating |
| Tashqi API'dan kelgan HTML | Faqat sanitizatsiyadan keyin |

Foydalanuvchi matnida faqat qator tashlash kerak bo'lsa, HTML'siz yechim bor:

```axl
<script>
const comment = 'Birinchi qator\nIkkinchi qator'
</script>

<template>
  <p class="pre-line">{{ comment }}</p>
</template>

<style scoped>
.pre-line { white-space: pre-line; }
</style>
```

## CSP bilan

Axelon sahifalari qat'iy CSP bilan yuboriladi. `unsafe:html` ichidagi `<script>` teglari va `onclick` kabi atributlar **brauzer tomonidan bajarilmaydi**. Bu qo'shimcha himoya qatlami, lekin sanitizatsiyaning o'rnini bosmaydi.

## Bu saytda

Siz o'qiyotgan hujjatlar aynan shunday ishlaydi: Markdown fayllari serverda HTML'ga aylantiriladi va `unsafe:html` bilan chiqariladi. Manba — repozitoriyadagi fayllar, foydalanuvchi matni emas.
