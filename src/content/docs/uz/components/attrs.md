---
title: Atributlarni uzatish
description: Prop bo'lmagan atributlar root elementga qanday o'tadi, class va style birlashuvi va inheritAttrs.
---

Komponentga prop sifatida e'lon qilinmagan atribut berilsa, u komponentning **asosiy (root) elementiga** o'tadi:

```axl title="src/components/Field.axl"
<script>
const props = defineProps({ label: '' })
</script>

<template>
  <label class="field">
    <span>{{ props.label }}</span>
    <input class="input" />
  </label>
</template>
```

```axl
<script>
import Field from '../components/Field.axl'
</script>

<template>
  <Field label="Email" id="email-field" class="wide" data-test="email" aria-describedby="hint" />
</template>
```

Natija: `<label class="field wide" id="email-field" data-test="email" aria-describedby="hint">`. `label` esa prop bo'lgani uchun atribut sifatida chiqmaydi.

| Atribut | Root'ga qanday o'tadi |
|---|---|
| `class` | Komponentning o'z class'lariga **qo'shiladi** |
| `style` | Birlashtiriladi |
| `id`, `aria-*`, `data-*`, `title` … | Qo'shiladi (komponentda bo'lsa, tashqaridagisi ustun) |
| e'lon qilingan prop | O'tmaydi — `props` ga tushadi |

## inheritAttrs: false

Root element emas, boshqa element kerak bo'lsa (masalan, `input` ga `placeholder`), avtomatik uzatishni o'chiring va atributlarni o'zingiz qo'ying:

```axl title="src/components/TextInput.axl"
<script>
const props = defineProps({ label: '', placeholder: '', type: 'text', value: '' })
const emit = defineEmits()
function onInput(e) { emit('update:value', e.target.value) }
</script>

<template>
  <label class="field">
    <span>{{ props.label }}</span>
    <input :type="props.type" :placeholder="props.placeholder" :value="props.value" on:input="onInput" />
  </label>
</template>

<config>
{ "inheritAttrs": false }
</config>
```

## Nima uchun default qiymat muhim

Axelon qaysi atribut prop ekanini `defineProps({ … })` dagi kalitlardan biladi. Default qiymati bo'lmagan prop'ni ham ro'yxatga qo'shing: `defineProps({ user: undefined })`. Aks holda `user` prop sifatida emas, atribut sifatida qabul qilinishi mumkin. TypeScript'da `defineProps<{ … }>()` tipidagi barcha nomlar hisobga olinadi.

## Hodisalar

`on:click` kabi DOM hodisalari komponent tegida yozilsa, ular **komponent hodisalari** deb tushuniladi (`emit('click')`). Root elementdagi bosishni tutish uchun komponent o'zi `emit` qilishi kerak — bu komponentning ochiq API'sini aniq qiladi.
