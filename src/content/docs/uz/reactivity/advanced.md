---
title: Ilg'or reaktivlik
description: batch, untracked, tick, flushEffects, createScope va reaktivlik qanday ishlashi haqida.
---

## batch — bir nechta o'zgarishni birlashtirish

Ketma-ket bir nechta `state` o'zgarsa, ularga bog'liq hisob va effektlar **bir marta** ishlashi uchun:

```js
import { state, computed, batch } from '@axelon/core'
const first = state('Ada')
const last = state('Lovelace')
const full = computed(() => `${first.value} ${last.value}`)
batch(() => {
  first.value = 'Grace'
  last.value = 'Hopper'
}) // full bir marta qayta hisoblanadi
```

Hodisa handler'lari ichidagi o'zgarishlar baribir bitta yangilanishga yig'iladi — `batch` asosan tashqi callback'lar (WebSocket, taymer) uchun foydali.

## untracked — bog'lanishsiz o'qish

```js
import { state, effect, untracked } from '@axelon/core'
const a = state(1)
const b = state(2)
effect(() => {
  console.log(a.value + untracked(() => b.value)) // faqat a kuzatiladi
})
```

Bitta qiymat uchun qisqasi — `b.peek()`.

## tick — DOM yangilanishini kutish

Holat o'zgargandan keyin yangi DOM'ga murojaat kerak bo'lsa:

```axl
<script>
import { state, ref, tick } from '@axelon/core'
const editing = state(false)
const input = ref()
async function edit() {
  editing.value = true
  await tick()
  input.value?.focus()
}
</script>

<template>
  <if condition="editing.value"><input ref="input" /><else><button on:click="edit">Tahrirlash</button></else></if>
</template>
```

`flushEffects()` — navbatdagi effektlarni darhol bajaradi (asosan testlarda).

## createScope — komponentsiz egalik

Komponentdan tashqarida yaratilgan effektlarni birga to'xtatish uchun:

```js
import { state, effect, createScope } from '@axelon/core'
const n = state(0)
const scope = createScope()
scope.run(() => {
  effect(() => console.log('n =', n.value))
})
scope.dispose() // ichidagi barcha effektlar to'xtaydi
```

## Ichki ishlash

1. `state.value` o'qilganda, ayni paytda ishlayotgan kuzatuvchi (template bog'lanishi, `computed`, `effect`) shu holatga obuna bo'ladi.
2. `state.value` yozilganda, faqat obunachilar "eskirgan" deb belgilanadi.
3. `computed` qayta o'qilgandagina hisoblanadi (dangasa), effektlar esa navbatga qo'yiladi va bir marta bajariladi.
4. Template'dagi har bir `{{ }}`, `:attr`, `class:` alohida kuzatuvchi — shuning uchun yangilanish nuqtaviy.

Natija: virtual DOM, diff va butun komponentni qayta chizish yo'q.

## Xatolar

| Kod | Sabab |
|---|---|
| `AXR0601` | `provide`, `onCleanup` va hook'lar setup'dan tashqarida chaqirilgan |
| `AXR0501` | `inject` qiymat topmadi |

Hamma kodlar: [Xato kodlari](/docs/reference/errors).
