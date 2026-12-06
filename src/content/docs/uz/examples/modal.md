---
title: "Misol: modal oyna"
description: Native <dialog> asosidagi qayta ishlatiladigan modal — ref, slot, fokus, Esc va fon bosilganda yopish.
---

Native `<dialog>` + `showModal()` fokusni oyna ichida ushlab turadi, Esc bilan yopiladi va orqa fonni bloklaydi — buni qo'lda yozish shart emas.

```axl title="src/components/Modal.axl"
<script>
import { ref, watch, onMount } from '@axelon/core'

const props = defineProps({ open: false, title: '' })
const emit = defineEmits()
const dialog = ref()

onMount(() => {
  watch(() => props.open, open => {
    const el = dialog.value
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, { immediate: true })
})

function onClose() { emit('close') }
function onBackdrop(event) { if (event.target === dialog.value) emit('close') }
</script>

<template>
  <dialog ref="dialog" class="modal" on:close="onClose" on:click="onBackdrop" aria-labelledby="modal-title">
    <div class="panel">
      <header>
        <h2 id="modal-title">{{ props.title }}</h2>
        <button class="x" on:click="onClose" aria-label="Yopish">×</button>
      </header>
      <slot />
      <footer><slot name="actions" /></footer>
    </div>
  </dialog>
</template>

<style scoped>
.modal { padding: 0; border: 0; background: transparent; color: inherit; }
.modal::backdrop { background: rgba(0, 0, 0, .55); backdrop-filter: blur(6px); }
.panel { min-width: min(28rem, 90vw); padding: 1.5rem; border-radius: 20px; background: rgba(24, 24, 27, .85);
  border: 1px solid rgba(255, 255, 255, .1); box-shadow: 0 30px 80px rgba(0, 0, 0, .5), 0 0 40px rgba(255, 45, 32, .15); }
header { display: flex; justify-content: space-between; align-items: center; }
footer { display: flex; gap: .5rem; justify-content: flex-end; margin-top: 1.25rem; }
.x { background: none; border: 0; color: inherit; font-size: 1.5rem; cursor: pointer; }
</style>
```

## Ishlatish

```axl title="src/routes/modal/page.axl"
<script>
import { state } from '@axelon/core'
import Modal from '../../components/Modal.axl'

const open = state(false)
const deleted = state(false)
function show() { open.value = true }
function hide() { open.value = false }
function confirm() { deleted.value = true; open.value = false }
</script>

<template>
  <button on:click="show">Hisobni o'chirish</button>
  <if condition="deleted.value"><p role="status">O'chirildi.</p></if>

  <Modal :open="open.value" title="Ishonchingiz komilmi?" on:close="hide">
    <p>Bu amalni bekor qilib bo'lmaydi.</p>
    <fill slot="actions">
      <button on:click="hide">Bekor qilish</button>
      <button class="danger" on:click="confirm">O'chirish</button>
    </fill>
  </Modal>
</template>

<style scoped>
.danger { background: #ff2d20; color: #fff; border: 0; border-radius: 10px; padding: .5rem 1rem; }
</style>
```

**Nimani ko'rsatadi:** `ref` bilan DOM elementiga murojaat, prop'ni `watch` bilan kuzatib native API chaqirish, nomli slot (`<fill slot="actions">`), hodisa bilan ota holatini o'zgartirish. Oyna yopilgach fokus avtomatik ochgan tugmaga qaytadi (brauzerning o'zi).
