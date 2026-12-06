---
title: Global CSS
description: src/styles/app.css, styles konfiguratsiyasi, shriftlar, CSS o'zgaruvchilari va reset.
---

Butun saytga tegishli stillar (shriftlar, ranglar, reset, tipografiya) bitta global faylda turadi.

## Avtomatik fayl

`src/styles/app.css` (yoki `app.scss` / `app.sass`) bo'lsa, u har bir sahifaga avtomatik ulanadi. Hech qanday import kerak emas.

```css title="src/styles/app.css"
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter.woff2") format("woff2");
  font-display: swap;
  font-weight: 100 900;
}

:root {
  --bg: #0a0a0b;
  --fg: #f4f4f5;
  --muted: #a1a1aa;
  --accent: #ff2d20;
  --radius: 14px;
}

*, *::before, *::after { box-sizing: border-box; }
html { color-scheme: dark; }
body { margin: 0; background: var(--bg); color: var(--fg); font: 16px/1.6 "Inter", system-ui, sans-serif; }
a { color: var(--accent); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
```

## Bir nechta fayl

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  styles: ['src/styles/reset.css', 'src/styles/app.css', 'src/styles/print.css'],
})
```

`styles` berilsa, avtomatik qidiruv o'chadi — faqat ro'yxatdagilar ulanadi, shu tartibda.

## Production'da

- Barcha global CSS bitta faylga birlashtiriladi va kichraytiriladi.
- Fayl nomida hash bo'ladi va bir yilga keshlanadi.
- `<link rel="stylesheet">` `<head>` da — sahifa stilsiz "miltillamaydi".
- `103 Early Hints` bilan brauzer CSS'ni `load()` tugashidan oldin yuklay boshlaydi.

## Komponent CSS'i bilan munosabati

| | Global | `<style scoped>` |
|---|---|---|
| Qayerda | `src/styles/` | `.axl` fayl ichida |
| Ta'siri | Butun sayt | Faqat shu komponent |
| Nimaga | Shriftlar, tokenlar, reset, tipografiya | Komponent ko'rinishi |

Komponentlarda global o'zgaruvchilardan foydalaning: `color: var(--accent)` — mavzu bir joydan boshqariladi ([Mavzular](/docs/styling/theming)).

## CSP bilan

Inline `style="…"` atributlari qat'iy CSP'da bloklanishi mumkin. Dinamik qiymatlar uchun klass yoki CSS o'zgaruvchisini `class:` / `:class` bilan almashtiring ([CSP](/docs/server/csp)).
