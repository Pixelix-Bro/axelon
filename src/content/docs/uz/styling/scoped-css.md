---
title: Scoped CSS
description: <style scoped> — stillarni faqat shu komponentga bog'lash, :global(), keyframes, media va nesting qoidalari.
---

`<style scoped>` ichidagi CSS **faqat shu komponent elementlariga** ta'sir qiladi. Boshqa komponentdagi `.title` bilan to'qnashmaydi.

```axl
<template>
  <article class="card">
    <h2 class="title">Sarlavha</h2>
    <p>Matn</p>
  </article>
</template>

<style scoped>
.card { padding: 1.5rem; border-radius: 16px; background: rgba(255, 255, 255, .04); }
.title { margin: 0 0 .5rem; color: #ff2d20; }
p { opacity: .8; }
</style>
```

## Qanday ishlaydi

Kompilyator komponentga noyob `data-…` atributi beradi va har bir selektorning oxirgi qismiga qo'shadi:

```css
.card[data-a1b2] { padding: 1.5rem; }
p[data-a1b2] { opacity: .8; }
```

Runtime xarajati yo'q — hammasi build vaqtida.

## scoped siz

`scoped` yozilmasa, `<style>` **global**: butun saytga ta'sir qiladi. Bu ataylab — ba'zan kerak, lekin odatda `scoped` ishlating.

## :global()

Scoped blok ichida bitta selektorni global qilish:

```axl
<template>
  <div class="prose"><slot /></div>
</template>

<style scoped>
.prose :global(h2) { margin-top: 2rem; }
.prose :global(a) { color: #ff5a50; }
</style>
```

Slot orqali kelgan yoki `unsafe:html` bilan qo‘yilgan kontentni stillash uchun kerak.

## Avtomatik ishlaydiganlar

| Qoida | Natija |
|---|---|
| `@media`, `@supports`, `@container`, `@layer` | Ichidagi qoidalar ham scoped |
| CSS nesting (`.a { &:hover {} }`) | Ichki qoidalar ham scoped — bolalarga sizmaydi |
| `@keyframes spin` | Nomi lokal bo'ladi; `animation: spin 1s` avtomatik moslanadi |
| `@font-face`, `@property` | O'zgarishsiz (global) |

```axl
<template>
  <span class="dot"></span>
</template>

<style scoped>
.dot { width: 12px; height: 12px; border-radius: 50%; background: #ff2d20; animation: pulse 1.2s ease-in-out infinite; }
@keyframes pulse { 50% { transform: scale(1.4); opacity: .5; } }
@media (prefers-reduced-motion: reduce) { .dot { animation: none; } }
</style>
```

## Bola komponentni stillash

Scoped stil bola komponent **ichiga** kirmaydi — faqat uning ildiz elementiga `class` bersangiz, u class birlashadi ([atributlar](/docs/components/attrs)):

```axl
<script>
import Button from './Button.axl'
</script>

<template>
  <Button class="wide">Yuborish</Button>
</template>

<style scoped>
.wide { width: 100%; }
</style>
```

Agar `.wide` ishlamasa — `:global(.wide)` yoki bola komponentga prop qo'shing.

## Preprotsessor

`<style lang="scss" scoped>` — [Tailwind va SCSS](/docs/styling/tailwind-scss).
