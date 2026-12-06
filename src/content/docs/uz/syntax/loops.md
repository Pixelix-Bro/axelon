---
title: Ro'yxatlar <for>
description: <for> bilan ro'yxatlarni chiqarish, key nima uchun majburiy, indeks, <empty>, unkeyed va ichma-ich tsikllar.
---

## Asosiy yozuv

```axl
<script>
import { state } from '@axelon/core'
const fruits = state([
  { id: 1, name: 'Olma' },
  { id: 2, name: 'Nok' },
  { id: 3, name: 'Uzum' },
])
</script>

<template>
  <ul>
    <for each="fruit in fruits.value" key="fruit.id">
      <li>{{ fruit.name }}</li>
    </for>
  </ul>
</template>
```

| Atribut | Ma'nosi |
|---|---|
| `each="element in ro'yxat"` | Element nomi va massiv ifodasi |
| `each="element, i in ro'yxat"` | Ikkinchi nom — indeks (0 dan) |
| `key="…"` | Har bir element uchun **barqaror, noyob** qiymat |
| `unkeyed` | Key'siz rejim (faqat statik ro'yxatlar uchun) |

## key nima uchun kerak

Ro'yxat o'zgarganda Axelon qaysi DOM element qaysi ma'lumotga tegishli ekanini `key` orqali aniqlaydi:

- element o'chirilsa — faqat uning `<li>` si olib tashlanadi;
- tartib o'zgarsa — elementlar **ko'chiriladi**, qayta yaratilmaydi (input'dagi matn, fokus va animatsiya saqlanadi);
- yangi element qo'shilsa — faqat bitta yangi tugun yaratiladi.

::: danger key'siz yozilsa
`key` ham, `unkeyed` ham yozilmasa — kompilyatsiya xatosi `AXL3101`. Indeksni (`key="i"`) key qilish tavsiya etilmaydi: element o'chirilganda keyingi elementlarning DOM'i noto'g'ri ma'lumotga bog'lanib qoladi.
:::

Yaxshi key: bazadagi `id`, `slug`, `email` — o'zgarmaydigan va takrorlanmaydigan qiymat.

## Indeks

```axl
<script>
const top = ['Ada', 'Alan', 'Grace']
</script>

<template>
  <ol>
    <for each="name, i in top" key="name">
      <li>{{ i + 1 }}. {{ name }}</li>
    </for>
  </ol>
</template>
```

## Bo'sh ro'yxat — `<empty>`

```axl
<script>
import { state } from '@axelon/core'
const todos = state([])
</script>

<template>
  <ul>
    <for each="t in todos.value" key="t.id">
      <li>{{ t.title }}</li>
      <empty><li class="muted">Hali vazifa yo'q</li></empty>
    </for>
  </ul>
</template>
```

`<empty>` `<for>` ichida yoziladi va faqat massiv bo'sh bo'lganda ko'rinadi.

## Ro'yxatni o'zgartirish

`state` ichidagi massivni **yangi massiv** bilan almashtiring — reaktivlik shu qiymat almashuvini kuzatadi:

```axl
<script>
import { state } from '@axelon/core'
const list = state([{ id: 1, text: 'Birinchi' }])
let next = 2
function add() { list.value = [...list.value, { id: next++, text: `Element ${next - 1}` }] }
function remove(id) { list.value = list.value.filter(x => x.id !== id) }
function reverse() { list.value = [...list.value].reverse() }
</script>

<template>
  <button on:click="add">Qo'shish</button>
  <button on:click="reverse">Teskari</button>
  <ul>
    <for each="x in list.value" key="x.id">
      <li>{{ x.text }} <button on:click="remove(x.id)">×</button></li>
    </for>
  </ul>
</template>
```

| Amal | Yozuv |
|---|---|
| Oxiriga qo'shish | `list.value = [...list.value, item]` |
| Boshiga qo'shish | `list.value = [item, ...list.value]` |
| O'chirish | `list.value = list.value.filter(x => x.id !== id)` |
| Bittasini yangilash | `list.value = list.value.map(x => x.id === id ? { ...x, done: true } : x)` |
| Saralash | `list.value = [...list.value].sort((a, b) => a.n - b.n)` |

::: tip Bir xil key — joyida yangilanadi
Element bir xil `key` bilan yangi obyektga almashtirilsa, mavjud DOM yangi qiymatlar bilan **joyida** yangilanadi — qayta yaratilmaydi.
:::

## Filtrlangan va saralangan ro'yxat

Hisoblanadigan ro'yxat uchun [`computed`](/docs/reactivity/computed) ishlating — natija kesh qilinadi:

```axl
<script>
import { state, computed } from '@axelon/core'
const query = state('')
const users = state([{ id: 1, name: 'Ada' }, { id: 2, name: 'Alan' }, { id: 3, name: 'Grace' }])
const shown = computed(() => users.value.filter(u => u.name.toLowerCase().includes(query.value.toLowerCase())))
</script>

<template>
  <input bind:value="query.value" placeholder="Qidirish" />
  <ul>
    <for each="u in shown.value" key="u.id">
      <li>{{ u.name }}</li>
      <empty><li>Topilmadi</li></empty>
    </for>
  </ul>
</template>
```

## Ichma-ich tsikllar

```axl
<script>
const groups = [
  { id: 'f', title: 'Mevalar', items: [{ id: 1, name: 'Olma' }, { id: 2, name: 'Nok' }] },
  { id: 'v', title: 'Sabzavotlar', items: [{ id: 3, name: 'Sabzi' }] },
]
</script>

<template>
  <for each="g in groups" key="g.id">
    <h3>{{ g.title }}</h3>
    <ul>
      <for each="item in g.items" key="item.id"><li>{{ item.name }}</li></for>
    </ul>
  </for>
</template>
```

## unkeyed

Hech qachon o'zgarmaydigan oddiy ro'yxat uchun key yozmaslik mumkin — lekin buni ochiq aytish kerak:

```axl
<script>
const days = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya']
</script>

<template>
  <for each="d in days" unkeyed><span>{{ d }}</span></for>
</template>
```

## Raqamlar oralig'i

`<for>` massiv bilan ishlaydi. 1 dan 5 gacha raqamlar uchun massivni ifodada yarating:

```axl bad
<template>
  <for each="n in [1, 2, 3, 4, 5]" key="n"><span>{{ n }}</span></for>
  <for each="n in Array.from({ length: 10 }, (_, i) => i + 1)" key="n"><span>{{ n }}</span></for>
</template>
```

::: warning
Ikkinchi qatordagi arrow funksiya template'da **taqiqlangan** (`AXL2101`). Bunday massivni `<script>` da tayyorlang: `const range = Array.from({ length: 10 }, (_, i) => i + 1)`.
:::
