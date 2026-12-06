---
title: class va style
description: class va style bog'lash — matn, massiv, obyekt, class:nom va style:xususiyat direktivalari.
---

## class:nom — bitta class'ni yoqish/o'chirish

```axl
<script>
import { state } from '@axelon/core'
const active = state(true)
const done = state(false)
</script>

<template>
  <li class="item" class:active="active.value" class:done="done.value">Vazifa</li>
</template>
```

Natija: `class="item active"`. Ifoda rost bo'lsa class qo'shiladi, yolg'on bo'lsa olib tashlanadi. Statik `class="…"` bilan birga ishlaydi.

Class nomi va o'zgaruvchi nomi bir xil bo'lsa — qisqartma:

```axl
<script>
const selected = true
</script>

<template>
  <div class="card" class:selected>…</div>
  <!-- xuddi shu: class:selected="selected" -->
</template>
```

Class nomida `-` bo'lishi mumkin: `class:is-open="open.value"`.

## :class — matn, massiv yoki obyekt

```axl
<script>
import { state } from '@axelon/core'
const size = state('lg')
const error = state(true)
</script>

<template>
  <!-- matn -->
  <button :class="'btn btn-' + size.value">A</button>
  <!-- massiv: false/null/undefined e'tiborsiz qoldiriladi -->
  <button :class="['btn', error.value && 'btn-danger']">B</button>
  <!-- obyekt: kalit — class, qiymat — rost/yolg'on -->
  <button :class="{ btn: true, 'btn-danger': error.value, disabled: false }">C</button>
</template>
```

| Yozuv | Natija |
|---|---|
| `:class="'a b'"` | `a b` |
| `:class="['a', false, 'b']"` | `a b` |
| `:class="{ a: true, b: false }"` | `a` |

## style:xususiyat — bitta CSS xususiyati

```axl
<script>
import { state } from '@axelon/core'
const color = state('#7c3aed')
const width = state(240)
</script>

<template>
  <div style:color="color.value" style:width="width.value + 'px'">Matn</div>
  <div style:--accent="color.value">CSS o'zgaruvchisi</div>
</template>
```

- Qiymat `null`, `undefined` yoki `false` bo'lsa, xususiyat olib tashlanadi.
- CSS o'zgaruvchilari (`--nom`) ham ishlaydi.
- Birlikni (`px`, `%`, `rem`) o'zingiz qo'shasiz.

## :style — matn yoki obyekt

```axl
<script>
const pos = { x: 20, y: 40 }
</script>

<template>
  <div :style="{ transform: `translate(${pos.x}px, ${pos.y}px)`, opacity: 0.9 }">Ko'chadi</div>
  <div :style="'color: red; font-weight: 700'">Qizil</div>
</template>
```

Obyekt kalitlari CSS nomlari (`'font-size'`) yoki camelCase (`fontSize`) bo'lishi mumkin.

::: note Xavfli qiymatlar
`url(javascript:…)`, `expression(…)` kabi xavfli CSS qiymatlari serverda ham, brauzerda ham tashlab yuboriladi. Foydalanuvchi kiritgan matnni to'g'ridan-to'g'ri `:style` ga bermang.
:::

## Qaysi birini tanlash kerak

| Vaziyat | Tavsiya |
|---|---|
| Bitta class shartga qarab | `class:active="…"` |
| Bir nechta class shartga qarab | `:class="{ … }"` |
| Class nomi hisoblanadi (`'btn-' + size`) | `:class="…"` |
| Bitta CSS qiymat (o'lcham, rang) | `style:width="…"` |
| Ko'p CSS qiymatlar | `:style="{ … }"` |
| Doimiy ko'rinish | Oddiy `class="…"` + CSS fayl |

Axelon CSS yoki Tailwind bilan oddiy `class="p-4 md:flex"` yozish odatiy usul. Batafsil: [Axelon CSS](/docs/styling/axl-css).
