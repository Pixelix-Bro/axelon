---
title: Matn chiqarish {{ }}
description: Ifoda qiymatini matn sifatida chiqarish, avtomatik escape, null va undefined, raqam va obyektlar.
---

`{{ ifoda }}` — ifoda qiymatini matn sifatida chiqaradi:

```axl
<script>
import { state } from '@axelon/core'
const name = state('Ada')
const price = 12500
const items = ['olma', 'nok']
</script>

<template>
  <p>Ism: {{ name.value }}</p>
  <p>Narx: {{ price.toLocaleString('en-US') }} so'm</p>
  <p>Mevalar soni: {{ items.length }}</p>
  <p>{{ name.value.length > 2 ? 'Uzun ism' : 'Qisqa ism' }}</p>
</template>
```

## Qaysi qiymat qanday chiqadi

| Qiymat | Natija |
|---|---|
| `'matn'` | `matn` |
| `42`, `3.14` | `42`, `3.14` |
| `true` / `false` | `true` / `false` |
| `null` / `undefined` | hech narsa (bo'sh) |
| `[1, 2]` | `1,2` (`String()` kabi) |
| `{ a: 1 }` | `[object Object]` va dev rejimda `AXR0101` ogohlantirishi — obyektning o'zini emas, maydonini chiqaring |

## Avtomatik escape (xavfsizlik)

`{{ }}` ichidagi qiymat **har doim matn** bo'lib chiqadi — HTML sifatida o'qilmaydi:

```axl
<script>
const comment = '<img src=x onerror="alert(1)">'
</script>

<template>
  <p>{{ comment }}</p>
</template>
```

Brauzerda aynan `<img src=x onerror="alert(1)">` degan **matn** ko'rinadi, rasm ham, skript ham ishlamaydi. Foydalanuvchi kiritgan har qanday ma'lumotni xavfsiz chiqarish shu.

::: note HTML kerak bo'lsa
Ishonchli HTML'ni (masalan, o'zingiz serverda tayyorlagan Markdown natijasini) chiqarish uchun [`unsafe:html`](/docs/syntax/raw-html) ishlatiladi. U ataylab "unsafe" deb nomlangan.
:::

## Reaktivlik

`{{ }}` ichida `state` yoki `computed` o'qilsa, qiymat o'zgarganda **faqat shu matn tuguni** yangilanadi:

```axl
<script>
import { state, onMount, onDestroy } from '@axelon/core'
const seconds = state(0)
let timer
onMount(() => { timer = setInterval(() => { seconds.value += 1 }, 1000) })
onDestroy(() => clearInterval(timer))
</script>

<template>
  <h1>Sahifa</h1>
  <p>O'tgan vaqt: {{ seconds.value }} s</p>
</template>
```

Har soniyada butun komponent emas, faqat bitta matn tuguni o'zgaradi. Taymer `onMount` ichida ishga tushiriladi: u faqat brauzerda ishlaydi, serverda esa render paytida keraksiz taymer qolib ketmaydi.

::: warning .value ni unutmang
`state()` — bu "quti". Ichidagi qiymat `.value` orqali olinadi: `{{ count.value }}`. `{{ count }}` yozilsa, qiymat emas, quti chiqadi.
:::

## Bir nechta ifoda bitta matnda

Matn va ifodalarni aralashtirish mumkin:

```axl
<script>
const user = { first: 'Ada', last: 'Lovelace', age: 36 }
</script>

<template>
  <p>{{ user.first }} {{ user.last }} — {{ user.age }} yosh</p>
  <p>{{ `${user.first} ${user.last}` }}</p>
</template>
```

## Atributlarda

`{{ }}` faqat matn ichida ishlaydi. Atribut qiymati uchun `:` ishlatiladi:

```axl
<script>
const id = 7
</script>

<template>
  <!-- to'g'ri -->
  <a :href="'/users/' + id">Profil</a>
  <a :href="`/users/${id}`">Profil</a>
</template>
```

`href="/users/{{ id }}"` ko'rinishi ishlamaydi — atributdagi `{{ }}` oddiy matn bo'lib qoladi. Batafsil: [Atributlar](/docs/syntax/attributes).

## Ifoda qoidalari

`{{ }}` ichida faqat **ifoda** yoziladi — qiymat qaytaradigan kod. `if`, `for`, `const`, qiymat berish (`=`) va funksiya e'lon qilish mumkin emas. To'liq ro'yxat: [Ifodalar](/docs/syntax/expressions).
