---
title: Kontekst (provide / inject)
description: Ma'lumotni props'siz ko'p qavatli komponentlarga uzatish — createToken, provide, inject va reaktiv kontekst.
---

Ba'zan bir qiymat (mavzu, joriy foydalanuvchi, forma holati) chuqur joylashgan ko'p komponentga kerak bo'ladi. Uni har qavatda props bilan uzatish noqulay — buning uchun **kontekst**.

```js title="src/lib/theme.js"
import { createToken } from '@axelon/core'
export const THEME = createToken('theme')
```

```axl title="src/routes/_layout.axl"
<script>
import { state, provide } from '@axelon/core'
import { THEME } from '../lib/theme.js'
const theme = state('dark')
provide(THEME, theme)
function toggle() { theme.value = theme.value === 'dark' ? 'light' : 'dark' }
</script>

<template>
  <button on:click="toggle">Mavzu: {{ theme.value }}</button>
  <slot />
</template>
```

```axl title="src/components/ThemedCard.axl"
<script>
import { inject } from '@axelon/core'
import { THEME } from '../lib/theme.js'
const theme = inject(THEME)
</script>

<template>
  <div class="card" :class="'card-' + theme.value"><slot /></div>
</template>
```

| Funksiya | Ma'nosi |
|---|---|
| `createToken('nom')` | Kontekst kaliti — alohida faylda e'lon qiling va import qiling |
| `provide(token, qiymat)` | Shu komponent va uning **barcha ichki** komponentlari uchun qiymat beradi |
| `inject(token)` | Eng yaqin otadagi qiymatni oladi; topilmasa xato **`AXR0501`** |
| `inject(token, zaxira)` | Topilmasa zaxira qiymat qaytaradi |

## Reaktiv kontekst

`provide` ga `state` ni (`.value` siz) bering — ichki komponentlar `theme.value` ni o'qiydi va o'zgarishlarni ko'radi. `provide(THEME, theme.value)` yozilsa, faqat o'sha paytdagi qiymat uzatiladi.

## Qoidalar

- `provide` va `inject` faqat komponentning `<script>` ida (setup paytida) chaqiriladi. Keyin chaqirilsa — **`AXR0601`**.
- Kalit sifatida satr (`'theme'`) ham ishlaydi, lekin `createToken` nomlar to'qnashuvidan himoya qiladi.
- Ichki komponent bir xil token bilan yangi qiymat `provide` qilsa, o'zidan pastdagilar uchun uni almashtiradi.

## Qachon kontekst, qachon global holat

| Vaziyat | Tavsiya |
|---|---|
| Daraxtning bir qismiga tegishli (forma, jadval, modal) | Kontekst |
| Butun ilova uchun bitta qiymat (savat, bildirishnomalar) | [Global holat](/docs/reactivity/stores) |
| Faqat ota → bola | [Props](/docs/components/props) |

::: warning Serverda modul darajasidagi holat
Modul darajasida yaratilgan `state` serverda **barcha foydalanuvchilar uchun umumiy** bo'ladi. Foydalanuvchiga tegishli ma'lumotni (joriy foydalanuvchi, savat) kontekst orqali uzating — kontekst har bir so'rov uchun alohida yaratiladi.
:::
