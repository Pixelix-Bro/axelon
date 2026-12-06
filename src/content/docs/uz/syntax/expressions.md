---
title: Ifodalar
description: Template ichida qaysi JavaScript ifodalari ruxsat etilgan, qaysilari taqiqlangan va nima uchun.
---

Template'dagi har bir dinamik joy — `{{ }}`, `:atribut="…"`, `condition="…"`, `each="…"` — bitta **JavaScript ifodasi**. Ifoda — qiymat qaytaradigan kod bo'lagi. Buyruqlar (`if`, `for`, `let`, `=`) `<script>` da yoziladi.

## Ruxsat etilgan

| Turi | Misol |
|---|---|
| `<script>` dagi nomlar | `count.value`, `user.name`, `format(date)` |
| Tsikl va slot o'zgaruvchilari | `item.title`, `i + 1` |
| Literallar | `'matn'`, `42`, `true`, `null`, `[1, 2]`, `{ a: 1 }` |
| Template literal | `` `${first} ${last}` `` |
| Xususiyatga murojaat | `user.address.city`, `list[0]`, `map['key']` |
| Optional chaining | `user?.address?.city`, `list?.[0]` |
| Funksiya chaqiruvi | `format(price)`, `items.filter(isDone).length` |
| Unar operatorlar | `!ok`, `-x`, `+str`, `~n` |
| Binar va mantiqiy | `a + b`, `a === b`, `a && b`, `a ?? 'yo\'q'`, `a % 2` |
| Shartli (ternary) | `ok ? 'Ha' : 'Yo\'q'` |
| Spread | `[...a, ...b]`, `{ ...defaults, ...opts }` |
| `typeof` | `typeof value === 'string'` |
| TypeScript | `x as string`, `user!.name`, `cfg satisfies Config` |

Global obyektlardan faqat shular ishlatiladi:

`Math`, `JSON`, `Number`, `String`, `Boolean`, `Array`, `Object`, `Date`, `Intl`, `parseInt`, `parseFloat`, `isNaN`, `isFinite`, `encodeURIComponent`, `decodeURIComponent`, `encodeURI`, `decodeURI`, `BigInt`, `Symbol`, `RegExp`, `Map`, `Set`, `undefined`, `NaN`, `Infinity`.

```axl
<script>
import { state } from '@axelon/core'
const price = state(1999.5)
const tags = state(['yangi', 'chegirma'])
const user = state({ name: 'Ada', address: null })
</script>

<template>
  <p>{{ Math.round(price.value) }} so'm</p>
  <p>{{ tags.value.join(', ') }}</p>
  <p>{{ user.value.address?.city ?? 'Shahar ko\'rsatilmagan' }}</p>
  <p>{{ JSON.stringify({ n: tags.value.length }) }}</p>
</template>
```

## Taqiqlangan

| Taqiqlangan | Nima uchun | O'rniga |
|---|---|---|
| Qiymat berish: `x = 1`, `x += 1` | Template faqat ko'rsatadi, o'zgartirmaydi | `<script>` dagi funksiya: `on:click="inc"` |
| `++` / `--` | Qiymat berish | Funksiya |
| Vergulli ketma-ketlik: `(a, b)` | Tushunarsiz kod | Ikki alohida ifoda |
| `await` | Template sinxron | [`resource()`](/docs/reactivity/resource) + [`<await>`](/docs/syntax/await) |
| `new` | Har renderda yangi obyekt | `<script>` da yarating |
| `this` | Komponentda `this` yo'q | O'zgaruvchi nomi |
| `delete` | O'zgartirish | Funksiya |
| Funksiya / arrow: `() => x` | Har renderda yangi funksiya | `<script>` da e'lon qiling |
| `class` | — | `<script>` da |
| Tagged template: `` sql`…` `` | — | Funksiya chaqiruvi |
| `import()` | — | `<script>` dagi `import` |

Bularning hammasi kompilyatsiya xatosi **`AXL2101`** beradi — xato fayl, qator va ustun bilan ko'rsatiladi.

::: tip Obyektni script'da yarating
`new` taqiqlangan, shuning uchun formatlovchi kabi obyektlar `<script>` da **bir marta** yaratiladi, template'da esa faqat chaqiriladi:
:::

```axl
<script>
import { state } from '@axelon/core'
const price = state(1999.5)
const money = new Intl.NumberFormat('en-US')
</script>

<template>
  <p>{{ money.format(price.value) }} so'm</p>
</template>
```

## Noma'lum nomlar

Template'da ishlatilgan har bir nom `<script>` da e'lon qilingan yoki import qilingan bo'lishi kerak. Aks holda — **`AXL2102`**:

```axl bad
<template>
  <p>{{ totl }}</p>  <!-- AXL2102: "totl" topilmadi -->
</template>
```

Bu yozuv xatolarini brauzerga yetmasdan, kompilyatsiya paytida ushlaydi.

## Nega bunday qattiq?

1. **Xavfsizlik**: ifodalar TypeScript parser'i bilan tahlil qilinadi va faqat ruxsat etilgan tugun turlari o'tkaziladi. `eval` va `new Function` hech qayerda ishlatilmaydi.
2. **O'qish osonligi**: mantiq `<script>` da, template'da faqat ko'rinish.
3. **Tezlik**: ifodalar oldindan kompilyatsiya qilinadi va reaktiv bog'lanishlar aniq bo'ladi.

## Hodisa ifodalari

`on:` ichidagi qiymat — alohida qoida: funksiya nomi yoki bitta chaqiruv. Batafsil: [Hodisalar](/docs/syntax/events).
