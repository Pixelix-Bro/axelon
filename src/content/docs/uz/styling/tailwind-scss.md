---
title: Tailwind va SCSS
description: Haqiqiy Tailwind CSS v4 yoki Sass bilan ishlash — o'rnatish, konfiguratsiya va komponentlarda SCSS.
---

Ichki [Axelon CSS](/docs/styling/axl-css) yetmasa (masalan, Tailwind plaginlari kerak), haqiqiy Tailwind'ni ulash mumkin. SCSS ham qo'llab-quvvatlanadi.

## Tailwind CSS v4

```bash
npm i -D tailwindcss
```

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  tailwind: true,
  styles: ['src/styles/app.css'],
})
```

```css title="src/styles/app.css"
@import "tailwindcss";

@theme {
  --color-brand: #ff2d20;
}
```

`.axl` fayllardagi klasslar avtomatik topiladi. `tailwind: true` bo'lib, paket o'rnatilmagan bo'lsa — aniq xato va o'rnatish buyrug'i chiqadi.

## SCSS / Sass

```bash
npm i -D sass
```

Komponentda:

```axl
<template>
  <p class="hi">Salom</p>
</template>

<style lang="scss" scoped>
$brand: #ff2d20;
.hi {
  color: $brand;
  &:hover { opacity: .8; }
}
</style>
```

Global fayl uchun `src/styles/app.scss` yarating — avtomatik topiladi (yoki `styles: ['src/styles/app.scss']`).

| | |
|---|---|
| `lang="scss"` | SCSS sintaksisi |
| `lang="sass"` | Chekinishli Sass sintaksisi |
| `sass` o'rnatilmagan | `AXL4001` xatosi va `npm i -D sass` maslahati |

Scoped qoidalar SCSS kompilyatsiyasidan **keyin** qo'llanadi — natija oddiy `<style scoped>` bilan bir xil.

## Qaysi birini tanlash

| Vaziyat | Tavsiya |
|---|---|
| Yangi loyiha, utility klasslar | Axelon CSS — o'rnatish shart emas, tezroq |
| Tailwind plaginlari, mavjud konfiguratsiya | Tailwind |
| Katta SCSS kod bazasi, mixin'lar | SCSS |
| Oddiy komponent stillari | `<style scoped>` + CSS o'zgaruvchilari |
