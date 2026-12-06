---
title: "Darslik: birinchi ilova"
description: Qadam-baqadam to'liq ilova — sahifa, komponent, API, validatsiya, ma'lumotlar bazasi va production build.
---

Bu darslikda **"Eslatmalar"** ilovasini yozamiz: eslatma qo'shish, ro'yxatni ko'rish va o'chirish. Yo'l-yo'lakay Axelon'ning asosiy tushunchalarini ko'rib chiqamiz: sahifa, `load()`, reaktiv holat, komponent, hodisa, API marshrut, validatsiya va baza.

Taxminiy vaqt: **20–30 daqiqa**. Kerak bo'ladi: Node.js 22.13+ va VS Code.

::: steps
### Loyiha yarating

Fullstack loyiha, TypeScript va SQLite bilan:

```bash
npm create axelon@latest notes -- --yes --lang ts --web fullstack --db sqlite --features api
cd notes
npm run dev
```

`http://localhost:3000` ochiladi. Loyihada tayyor `src/server/db.ts` (SQLite) va `src/api/notes.ts` (API) bor — ulardan foydalanamiz.

### Bazaga o'chirish funksiyasini qo'shing

`src/server/db.ts` faylida `notes` obyektiga `remove` qo'shing:

```ts title="src/server/db.ts" {9-11}
export const notes = {
  async list(): Promise<Note[]> {
    return db.prepare('SELECT id, text, created_at AS createdAt FROM notes ORDER BY id DESC LIMIT 100').all() as Note[]
  },
  async add(text: string): Promise<number> {
    return Number(db.prepare('INSERT INTO notes (text) VALUES (?)').run(text).lastInsertRowid)
  },
  // yangi:
  async remove(id: number): Promise<void> {
    db.prepare('DELETE FROM notes WHERE id = ?').run(id)
  },
}
```

`?` belgisi — parametr. Qiymat SQL matniga qo'shib yozilmaydi, shuning uchun SQL injection bo'lmaydi.

### API'ni to'ldiring

`src/api/notes.ts` — `/api/notes` manzili. Har bir eksport qilingan funksiya HTTP metodiga mos keladi:

```ts title="src/api/notes.ts"
import { v, validateJson, validateQuery, type Context } from '@axelon/server'
import { notes } from '../server/db.js'

const NewNote = v.object({
  text: v.string().trim().min(1, "Matn bo'sh bo'lmasin").max(500, 'Eng ko\'pi 500 belgi'),
})
const ById = v.object({ id: v.number().coerce().int().min(1) })

// GET /api/notes
export async function GET() {
  return { notes: await notes.list() }
}

// POST /api/notes  { "text": "..." }
export async function POST(ctx: Context) {
  const input = await validateJson(ctx, NewNote)
  return { id: await notes.add(input.text) }
}

// DELETE /api/notes?id=3
export async function DELETE(ctx: Context) {
  const { id } = validateQuery(ctx, ById)
  await notes.remove(id)
  return { ok: true }
}
```

Funksiya qaytargan obyekt avtomatik JSON bo'ladi. Ma'lumot sxemaga mos kelmasa, `validateJson` **422** holat kodi va xato matni bilan javob qaytaradi — handler'gacha yetib bormaydi.

### Eslatma komponentini yozing

Bitta eslatmani ko'rsatadigan komponent. U `note` prop'ini oladi va o'chirish bosilganda `remove` hodisasini chiqaradi:

```axl title="src/routes/notes/NoteItem.axl"
<script lang="ts">
import type { Note } from '../../server/db.js'

const props = defineProps<{ note: Note }>()
const emit = defineEmits<{ remove: [number] }>()

function onRemove() {
  emit('remove', props.note.id)
}
</script>

<template>
  <li class="note">
    <p>{{ props.note.text }}</p>
    <time :datetime="props.note.createdAt">{{ props.note.createdAt.slice(0, 10) }}</time>
    <button type="button" on:click="onRemove" aria-label="O'chirish">×</button>
  </li>
</template>

<style scoped>
.note { display: flex; gap: 12px; align-items: center; padding: 12px 0; border-bottom: 1px solid #8883; }
.note p { flex: 1; }
time { font-size: 13px; opacity: 0.6; }
button { width: 28px; height: 28px; border-radius: 6px; }
</style>
```

`page.axl` yonidagi boshqa `.axl` fayl sahifa emas — shu sahifaning shaxsiy komponenti. `<style scoped>` stillari faqat shu komponentga ta'sir qiladi.

### Sahifani yozing

`src/routes/notes/page.axl` fayli `/notes` manzili bo'ladi:

```axl title="src/routes/notes/page.axl"
<script lang="ts">
import { state, computed } from '@axelon/core'
import { notes, type Note } from '../../server/db.js'
import NoteItem from './NoteItem.axl'

// serverda ishlaydi: sahifa HTML'i tayyorlanishidan oldin
export async function load() {
  return { title: 'Eslatmalar', notes: await notes.list() }
}

const props = defineProps<{ data: { notes: Note[] } }>()

const list = state<Note[]>(props.data.notes)
const text = state('')
const error = state('')
const busy = state(false)
const count = computed(() => list.value.length)

async function add() {
  busy.value = true
  error.value = ''
  try {
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: text.value }),
    })
    const body = await res.json()
    if (!res.ok) {
      error.value = body.error?.details?.issues?.[0]?.message ?? body.error?.message ?? 'Xatolik'
      return
    }
    list.value = [{ id: body.id, text: text.value.trim(), createdAt: new Date().toISOString() }, ...list.value]
    text.value = ''
  } finally {
    busy.value = false
  }
}

async function remove(id: number) {
  const res = await fetch(`/api/notes?id=${id}`, { method: 'DELETE' })
  if (res.ok) list.value = list.value.filter(n => n.id !== id)
}
</script>

<template>
  <section class="page">
    <h1>Eslatmalar ({{ count.value }})</h1>
    <form on:submit.prevent="add">
      <input bind:value="text.value" placeholder="Yangi eslatma…" maxlength="500" aria-label="Eslatma matni" />
      <button type="submit" :disabled="busy.value || text.value.trim() === ''">Qo'shish</button>
    </form>
    <if condition="error.value"><p class="error" role="alert">{{ error.value }}</p></if>
    <ul>
      <for each="note in list.value" key="note.id">
        <NoteItem :note="note" on:remove="remove" />
        <empty><li>Hali eslatma yo'q.</li></empty>
      </for>
    </ul>
  </section>
</template>

<style scoped>
.page { max-width: 640px; margin: 0 auto; padding: 48px 20px; }
form { display: flex; gap: 8px; margin: 20px 0; }
input { flex: 1; padding: 10px 12px; border-radius: 8px; border: 1px solid #8885; background: transparent; color: inherit; }
.error { color: #f87171; }
</style>
```

Bu yerda nimalar bo'ldi:

- `load()` serverda bazadan o'qiydi. U va `../../server/db.js` importi brauzer to'plamiga **kirmaydi**.
- `props.data` — `load()` qaytargan obyekt. `title` maydoni sahifa sarlavhasiga avtomatik qo'yiladi.
- `state()` — reaktiv qiymat. `list.value` o'zgarsa, faqat ro'yxat qayta chiziladi.
- `computed()` — boshqa holatdan hisoblanadigan qiymat. U kesh qilinadi.
- `bind:value` — input bilan holat ikki tomonlama bog'lanadi.
- `on:submit.prevent` — forma yuborilganda sahifa qayta yuklanmaydi (`preventDefault`).
- `<for … key="note.id">` — ro'yxat, `<empty>` esa ro'yxat bo'sh bo'lganda ko'rinadi.
- `on:remove="remove"` — komponent chiqargan hodisa, `remove(id)` chaqiriladi.

::: warning Sana va hydration
Sanani `toLocaleString()` bilan formatlamadik. Server va brauzer turli vaqt zonasida bo'lishi mumkin. Unda ikkala HTML farq qiladi va dev rejimda **hydration mismatch** ogohlantirishi chiqadi. Shu sababli bu yerda sanani ikkala tomonda bir xil chiqadigan `slice(0, 10)` bilan ko'rsatdik.
:::

### Menyuga havola qo'shing

`src/routes/_layout.axl` har bir sahifani o'rab turadi: `<slot />` o'rniga sahifa qo'yiladi. Unga menyu qo'shing:

```axl title="src/routes/_layout.axl" {2-5}
<template>
  <nav class="flex justify-center gap-4 pt-4">
    <a href="/">Bosh sahifa</a>
    <a href="/notes">Eslatmalar</a>
  </nav>
  <main class="min-h-screen"><slot /></main>
</template>
```

Oddiy `<a href>` yetarli. Havola ustiga sichqoncha kelganda sahifa ma'lumoti oldindan yuklanadi (prefetch). Bosilganda sahifa to'liq qayta yuklanmaydi — faqat kontent almashadi.

### Sinab ko'ring

- `/notes` sahifasini oching, eslatma qo'shing va o'chiring.
- Bo'sh matn yuborib ko'ring: tugma o'chiq. Brauzer konsolidan `fetch('/api/notes', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"text":""}' })` yuborsangiz — **422**.
- Sahifani yangilang: eslatmalar bazada saqlangan, server ularni tayyor HTML ichida yuboradi.
- Sahifa kodini ko'ring (`Ctrl+U`): ro'yxat HTML ichida bor. Bu SEO uchun muhim.

### Production build

```bash
npm run build
npm start
```

`build` `.axl` fayllarni server va brauzer uchun alohida kompilyatsiya qiladi, CSS'ni yig'adi va SEO auditini o'tkazadi. Joylashtirish variantlari: [Vercel](/docs/deploy/vercel), [Docker](/docs/deploy/docker).
:::

## Nimalarni o'rgandik

| Tushuncha | Qayerda batafsil |
|---|---|
| Sahifalar va papka = URL | [Sahifalar va marshrutlar](/docs/routing/pages) |
| `load()` | [Ma'lumot yuklash](/docs/data/load) |
| `state`, `computed` | [Reaktiv holat](/docs/reactivity/state) |
| `{{ }}`, `bind:`, `on:`, `<for>`, `<if>` | [Axelon sintaksisi](/docs/syntax/anatomy) |
| Props va hodisalar | [Props](/docs/components/props), [Hodisalar](/docs/components/events) |
| API va validatsiya | [API marshrutlar](/docs/data/api-routes), [Validatsiya](/docs/data/validation) |

::: tip Keyingi qadam
Login qo'shmoqchimisiz? Loyihani `--features api,auth` bilan yarating yoki [Autentifikatsiya](/docs/server/auth) sahifasini o'qing.
:::
