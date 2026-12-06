---
title: Slotlar
description: Komponent ichiga kontent qo'yish — standart slot, nomli slotlar, zaxira kontent va ma'lumot uzatadigan slotlar.
---

Slot — komponentdagi "teshik": ota komponent uni o'z kontenti bilan to'ldiradi. Karta, modal oyna, layout va jadval kabi "qobiq" komponentlar uchun.

## Standart slot

```axl title="src/components/Card.axl"
<template>
  <section class="card">
    <slot />
  </section>
</template>

<style scoped>
.card { padding: 20px; border-radius: 16px; border: 1px solid #27272a; }
</style>
```

```axl
<script>
import Card from '../components/Card.axl'
</script>

<template>
  <Card>
    <h3>Sarlavha</h3>
    <p>Bu matn Card ichidagi &lt;slot /&gt; o'rniga tushadi.</p>
  </Card>
</template>
```

## Zaxira kontent

Ota hech narsa bermasa, `<slot>` ichidagi kontent ko'rinadi:

```axl
<template>
  <button class="btn"><slot>Saqlash</slot></button>
</template>
```

`<Btn />` → "Saqlash", `<Btn>Yuborish</Btn>` → "Yuborish".

## Nomli slotlar

Bir nechta joy kerak bo'lsa, slotlarga nom bering va `<fill slot="…">` bilan to'ldiring:

```axl title="src/components/Modal.axl"
<script>
const props = defineProps({ open: false })
const emit = defineEmits()
function close() { emit('close') }
</script>

<template>
  <if condition="props.open">
    <div class="backdrop" on:click.self="close">
      <div class="modal" role="dialog" aria-modal="true">
        <header><slot name="title">Diqqat</slot></header>
        <div class="body"><slot /></div>
        <footer><slot name="actions"><button on:click="close">Yopish</button></slot></footer>
      </div>
    </div>
  </if>
</template>
```

```axl
<script>
import { state } from '@axelon/core'
import Modal from '../components/Modal.axl'
const open = state(true)
function close() { open.value = false }
function remove() { open.value = false }
</script>

<template>
  <Modal :open="open.value" on:close="close">
    <fill slot="title">Faylni o'chirish</fill>
    <p>Bu amalni ortga qaytarib bo'lmaydi.</p>
    <fill slot="actions">
      <button on:click="close">Bekor qilish</button>
      <button class="danger" on:click="remove">O'chirish</button>
    </fill>
  </Modal>
</template>
```

`<fill>` dan tashqaridagi kontent standart (nomsiz) slotga tushadi.

## Ma'lumot uzatadigan slot

Komponent slotga qiymat bera oladi — ota esa uni `let:` bilan oladi. Jadval va ro'yxat komponentlari uchun ideal:

```axl title="src/components/DataList.axl"
<script>
const props = defineProps({ items: [] })
</script>

<template>
  <ul class="list">
    <for each="item, i in props.items" key="item.id">
      <li><slot name="row" :item="item" :index="i">{{ item.id }}</slot></li>
    </for>
  </ul>
</template>
```

```axl
<script>
import DataList from '../components/DataList.axl'
const users = [{ id: 1, name: 'Ada', role: 'admin' }, { id: 2, name: 'Alan', role: 'user' }]
</script>

<template>
  <DataList :items="users">
    <fill slot="row" let:r>
      <strong>{{ r.index + 1 }}. {{ r.item.name }}</strong> — {{ r.item.role }}
    </fill>
  </DataList>
</template>
```

`let:r` — slotga berilgan barcha atributlar obyekti: `r.item`, `r.index`. Bu qiymatlar reaktiv.

## Qoidalar

| Qoida | |
|---|---|
| `<slot>` faqat komponentning o'z template'ida | ota uni ko'rmaydi |
| `<fill>` faqat komponent tegining bevosita ichida | `<Modal><fill slot="…">` |
| Bitta nom — bitta `<fill>` | takrorlansa xato |
| Slot kontenti **ota** komponentning holatini ko'radi | bolaning o'zgaruvchilari faqat `let:` orqali |
