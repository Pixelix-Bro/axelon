---
title: JavaScript va TypeScript
description: Loyiha tilini tanlash, .axl ichida TypeScript, defineProps turlari, tekshirish va JS'da JSDoc.
---

Axelon ikkala tilda ham to'liq ishlaydi. Til loyiha yaratilganda tanlanadi (`--lang js|ts`) va loyiha **bir xil** bo'ladi: TS loyihada `.js` manba yo'q, JS loyihada `.d.ts` yo'q.

| | JavaScript | TypeScript |
|---|---|---|
| Komponent | `<script>` | `<script lang="ts">` |
| Server fayllari | `.js` | `.ts` (esbuild bilan, alohida `tsc` shart emas) |
| Config | `axelon.config.mjs` | `axelon.config.ts` |
| Tekshirish | `jsconfig.json` + JSDoc (ixtiyoriy) | `tsconfig.json`, `tsc --noEmit` |

Bu sayt — JavaScript'da.

## Props: JS

```axl
<script>
const props = defineProps({ title: 'Sarlavha', count: 0, user: undefined })
</script>

<template>
  <h2>{{ props.title }} ({{ props.count }})</h2>
</template>
```

Prop nomlari defaults obyektidan olinadi; defaultsiz prop — `undefined`.

## Props: TypeScript

```axl
<script lang="ts">
interface User { id: number; name: string }

const props = defineProps<{ title: string; count?: number; user?: User }>({ count: 0 })
const emit = defineEmits()
function select(): void { if (props.user) emit('select', props.user.id) }
</script>

<template>
  <h2 on:click="select">{{ props.title }} — {{ props.user?.name ?? 'mehmon' }}</h2>
</template>
```

Template ifodalari ham tur bo'yicha tekshiriladi (VS Code'da yozish paytida).

## JS'da turlar (JSDoc)

```js title="src/server/db.js"
/** @typedef {{ id: number, text: string, createdAt: string }} Note */

/** @returns {Promise<Note[]>} */
export async function listNotes() {
  return []
}
```

## Server kodi turlari

```ts title="src/api/notes.ts"
import type { Context } from '@axelon/server'

export async function GET(ctx: Context) {
  return { path: ctx.path }
}
```

## Tekshirish

```bash
npx tsc --noEmit        # TS loyiha
npx axelon build        # ikkala tilda: .axl kompilyatsiya xatolari
```

Generatsiya qilingan TS loyihalari avtomatik testda `strict` rejimda `tsc` dan xatosiz o'tadi.
