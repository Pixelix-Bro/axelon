---
title: Sintaksis shpargalkasi
description: Bitta sahifada Axelon template va script sintaksisining hammasi — tez ko'z yugurtirish uchun.
---

![](/docs-img/component-anatomy.svg "`.axl` fayli: script, template, style va config")

## Template

| Maqsad | Yozuv |
|---|---|
| Matn (escape qilinadi) | `{{ ifoda }}` |
| Dinamik atribut / prop | `:title="ifoda"` |
| Qisqartma | `:title` ≡ `:title="title"` |
| Statik atribut | `title="matn"` |
| Boolean atribut | `disabled` · `:disabled="busy.value"` |
| Bitta class | `class:active="ok.value"` · `class:active` |
| Class'lar | `:class="['a', ok && 'b']"` · `:class="{ a: true }"` |
| Bitta style | `style:color="c.value"` · `style:--x="v"` |
| Style'lar | `:style="{ width: w + 'px' }"` |
| Hodisa | `on:click="save"` · `on:click="remove(id, $event)"` |
| Modifikatorlar | `.prevent .stop .once .capture .passive .self` |
| Tugmalar | `.enter .esc .space .tab .up .down .left .right .delete` · `.ctrl .shift .alt .meta` |
| Ikki tomonlama | `bind:value="x.value"` · `bind:checked="ok.value"` |
| DOM havola | `ref="input"` |
| Shart | `<if condition="a">…<else-if condition="b">…</else-if><else>…</else></if>` |
| Ro'yxat | `<for each="x, i in list" key="x.id">…<empty>…</empty></for>` |
| Kalitsiz ro'yxat | `<for each="x in list" unkeyed>` |
| Asinxron | `<await resource="r"><pending/><then let:v/><catch let:e/></await>` |
| Slot | `<slot />` · `<slot name="head">zaxira</slot>` · `<slot name="row" :item="row" />` |
| Slot to'ldirish | `<fill slot="head">…</fill>` · `<fill slot="row" let:r>{{ r.item }}</fill>` |
| Xom HTML | `<div unsafe:html="html"></div>` |
| Komponent | `<UserCard :user />` (import qilingan PascalCase) |
| Ichki komponentlar | `<Image>` · `<Video>` · `<VideoPlayer>` · `<VideoStudio>` |
| Izoh | `<!-- … -->` |

## Script

| Maqsad | Yozuv |
|---|---|
| Holat | `const n = state(0)` → `n.value` |
| Hisoblangan | `const d = computed(() => n.value * 2)` |
| Effekt | `effect(() => console.log(n.value))` |
| Kuzatish | `watch(() => n.value, (v, old) => …)` |
| Asinxron | `resource(({ signal, key }) => fetch(…), { key: () => id.value })` |
| DOM havola | `const el = ref()` |
| Props | `const props = defineProps({ title: '', size: 18 })` |
| Hodisa chiqarish | `const emit = defineEmits(); emit('change', v)` |
| Hayot sikli | `onInit` · `onMount` · `onUpdate` · `onDestroy` · `onError` |
| Kontekst | `provide(TOKEN, v)` · `inject(TOKEN, zaxira)` · `createToken('nom')` |
| Head / SEO | `useHead({ title, description, image })` |
| Noyob id | `useId('prefiks')` |
| Platforma | `usePlatform()` → `'server' \| 'web' \| 'desktop' \| 'native'` |
| Til | `useLocale()` · `t(messages, locale, 'kalit')` |
| Keyingi kadr | `await tick()` |

## Sahifa faylida (faqat serverda)

| Eksport | Vazifasi |
|---|---|
| `export async function load({ params, query, url, signal, ctx })` | Sahifa ma'lumoti → `props.data` |
| `export function entries()` | SSG va sitemap uchun parametrlar ro'yxati |

## Template'da taqiqlangan

Qiymat berish (`=`, `+=`, `++`), `await`, `new`, `this`, `delete`, arrow funksiyalar, `class`, tagged template va `import()` — hammasi **`AXL2101`**. Noma'lum nom — **`AXL2102`**. Batafsil: [Ifodalar](/docs/syntax/expressions).
