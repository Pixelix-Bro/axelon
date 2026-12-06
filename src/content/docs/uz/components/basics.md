---
title: Komponent asoslari
description: Komponent yaratish, import qilish, ishlatish, fayl joylashuvi va nomlash qoidalari.
---

Komponent — qayta ishlatiladigan interfeys bo'lagi: tugma, karta, forma, modal oyna. Axelon'da har bir komponent — bitta `.axl` fayl.

## Birinchi komponent

```axl title="src/components/Badge.axl"
<script>
const props = defineProps({ tone: 'neutral', label: '' })
</script>

<template>
  <span class="badge" :class="'badge-' + props.tone">{{ props.label }}</span>
</template>

<style scoped>
.badge { display: inline-flex; padding: 2px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; }
.badge-neutral { background: #27272a; color: #e4e4e7; }
.badge-danger { background: rgba(255, 59, 48, 0.15); color: #ff6b61; }
</style>
```

Ishlatish — import qiling va PascalCase teg sifatida yozing:

```axl title="src/routes/page.axl"
<script>
import Badge from '../components/Badge.axl'
</script>

<template>
  <h1>Buyurtmalar <Badge label="Yangi" tone="danger" /></h1>
</template>
```

## Har bir nusxa mustaqil

`<script>` ichidagi kod (importlardan tashqari) **har bir nusxa uchun alohida** bajariladi. Bitta komponent sahifada uch marta ishlatilsa, uchta mustaqil holat bo'ladi:

```axl title="src/components/Counter.axl"
<script>
import { state } from '@axelon/core'
const count = state(0)
function inc() { count.value += 1 }
</script>

<template>
  <button on:click="inc">{{ count.value }}</button>
</template>
```

```axl
<script>
import Counter from '../components/Counter.axl'
</script>

<template>
  <Counter /> <Counter /> <Counter />
</template>
```

Har bir tugma o'z sonini sanaydi. Umumiy holat kerak bo'lsa — [Global holat](/docs/reactivity/stores).

## Fayllar qayerda turadi

| Joy | Nima uchun |
|---|---|
| `src/components/` | Butun ilova bo'ylab ishlatiladigan komponentlar |
| `src/components/ui/` | Tugma, input, modal kabi asosiy bloklar |
| `src/routes/blog/PostCard.axl` | Faqat shu sahifaga tegishli komponent (sahifa bo'lmaydi) |

## Nomlash

- Fayl va teg nomi **PascalCase**: `UserCard.axl` → `<UserCard />`.
- Kamida ikki so'z yaxshi: `AppHeader`, `TodoItem` — HTML teglari bilan adashmaydi.
- Kichik harfdagi teg (`<card>`) har doim HTML element deb tushuniladi.
- Import qilinmagan PascalCase teg — xato **`AXL2104`** (ichki `<Image>`, `<Video>` bundan mustasno).

## Komponent nimalardan iborat

| Qism | Sahifa |
|---|---|
| Kiruvchi ma'lumot | [Props](/docs/components/props) |
| Chiquvchi hodisalar | [Hodisalar](/docs/components/events) |
| Ichiga kontent qo'yish | [Slotlar](/docs/components/slots) |
| Yaratilish va o'chish | [Hayot sikli](/docs/components/lifecycle) |
| Chuqur uzatish | [Kontekst](/docs/components/context) |
| Ortiqcha atributlar | [Atributlar](/docs/components/attrs) |

## Rekursiv komponent

Komponent o'zini import qilib, daraxt chizishi mumkin:

```axl title="src/components/TreeNode.axl"
<script>
import TreeNode from './TreeNode.axl'
const props = defineProps({ node: undefined })
</script>

<template>
  <li>
    {{ props.node.name }}
    <if condition="props.node.children?.length">
      <ul><for each="c in props.node.children" key="c.id"><TreeNode :node="c" /></for></ul>
    </if>
  </li>
</template>
```
