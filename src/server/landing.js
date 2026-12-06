// Code shown on the home page, highlighted at build time. The counter in the "Natija" panel is the same component,
// running for real on the page.
import { highlight } from './highlight.js'

const PAGE = `<script>
import { state, computed } from '@axelon/core'

const count = state(0)
const step = state(1)
const doubled = computed(() => count.value * 2)

function add() {
  count.value += Number(step.value)
}
</script>

<template>
  <div class="card">
    <h3>Hisoblagich</h3>
    <p class="big">{{ count.value }}</p>
    <p>Ikki barobari: {{ doubled.value }}</p>
    <button on:click="add">+{{ step.value }}</button>
    <select bind:value="step.value">
      <for each="n in [1, 5, 10]" key="n">
        <option :value="n">{{ n }} qadam</option>
      </for>
    </select>
    <if condition="count.value >= 20">
      <span class="tag">20 dan oshdi!</span>
    </if>
  </div>
</template>

<style scoped>
.card { padding: 24px; border-radius: 14px; }
</style>`

const API = `import { v, validateJson } from '@axelon/server'
import { db } from '../server/db.js'

const NewTodo = v.object({
  title: v.string().trim().min(1).max(200),
  done: v.boolean().default(false),
})

// GET /api/todos
export async function GET() {
  return { todos: await db.todos.list() }
}

// POST /api/todos — noto'g'ri ma'lumot avtomatik 422 qaytaradi
export async function POST(ctx) {
  const todo = await validateJson(ctx, NewTodo)
  return { id: await db.todos.add(todo) }
}`

const LOAD = `<script>
import { HttpError } from '@axelon/server'
import { posts } from '../../../server/db.js'

// faqat serverda ishlaydi — brauzerga yuborilmaydi
export async function load({ params }) {
  const post = await posts.find(params.slug)
  if (!post) throw new HttpError(404, 'Maqola topilmadi')
  return { title: post.title, post }
}

const props = defineProps()
</script>

<template>
  <article>
    <h1>{{ props.data.post.title }}</h1>
    <p>{{ props.data.post.summary }}</p>
  </article>
</template>`

const CONFIG = `import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  title: 'Mening ilovam',
  siteUrl: 'https://example.com',
  render: 'ssr',
  routes: { '/blog/*': { render: 'ssg' } },
  i18n: { locales: ['uz', 'en'], defaultLocale: 'uz' },
})`

const SYNTAX = `<template>
  <if condition="user.value">
    <p>Salom, {{ user.value.name }}!</p>
    <else-if condition="loading.value"><p>Yuklanmoqda…</p></else-if>
    <else><a href="/login">Kirish</a></else>
  </if>

  <for each="item, i in items.value" key="item.id">
    <li class:done="item.done">{{ i + 1 }}. {{ item.title }}</li>
    <empty><li>Ro'yxat bo'sh</li></empty>
  </for>

  <input bind:value="query.value" on:keydown.enter="search" />
</template>`

const PULSE = `import { pulse } from '@axelon/pulse'

const api = pulse.create({
  baseURL: '/api',
  timeout: 10_000,
  retry: 3,          // backoff + Retry-After
})

const { data } = await api.get('/users', { query: { page: 2 } })`

export function landingCode() {
  return {
    tabs: [
      { name: 'src/routes/page.axl', lang: 'axl', html: highlight(PAGE, 'axl') },
      { name: 'src/api/todos.js', lang: 'js', html: highlight(API, 'js') },
      { name: 'axelon.config.mjs', lang: 'js', html: highlight(CONFIG, 'js') },
    ],
    syntax: highlight(SYNTAX, 'axl'),
    load: highlight(LOAD, 'axl'),
    pulse: highlight(PULSE, 'js'),
  }
}
