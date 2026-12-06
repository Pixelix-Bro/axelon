---
title: "Misol: vazifalar ro'yxati"
description: Qo'shish, belgilash, tahrirlash, filtrlash va localStorage'da saqlash — kalitli ro'yxat bilan.
---

```axl title="src/routes/todo/page.axl"
<script>
import { state, computed, watch, onMount } from '@axelon/core'

const todos = state([])
const draft = state('')
const filter = state('all')

const visible = computed(() =>
  filter.value === 'active' ? todos.value.filter(t => !t.done)
  : filter.value === 'done' ? todos.value.filter(t => t.done)
  : todos.value)
const left = computed(() => todos.value.filter(t => !t.done).length)

onMount(() => {
  try { todos.value = JSON.parse(localStorage.getItem('todos') ?? '[]') } catch { todos.value = [] }
  watch(() => todos.value, v => { try { localStorage.setItem('todos', JSON.stringify(v)) } catch { /* to'lgan */ } })
})

function add() {
  const title = draft.value.trim()
  if (title === '') return
  todos.value = [...todos.value, { id: crypto.randomUUID(), title, done: false }]
  draft.value = ''
}
function toggle(id) { todos.value = todos.value.map(t => (t.id === id ? { ...t, done: !t.done } : t)) }
function remove(id) { todos.value = todos.value.filter(t => t.id !== id) }
function show(name) { filter.value = name }
function clearDone() { todos.value = todos.value.filter(t => !t.done) }
</script>

<config>
{ "title": "Vazifalar" }
</config>

<template>
  <section class="todo">
    <h1>Vazifalar</h1>
    <form on:submit.prevent="add">
      <input bind:value="draft.value" placeholder="Nima qilish kerak?" aria-label="Yangi vazifa" maxlength="200" />
      <button>Qo'shish</button>
    </form>

    <ul>
      <for each="t in visible.value" key="t.id">
        <li class:done="t.done">
          <label>
            <input type="checkbox" :checked="t.done" on:change="toggle(t.id)" />
            <span>{{ t.title }}</span>
          </label>
          <button class="x" on:click="remove(t.id)" :aria-label="`${t.title} — o'chirish`">×</button>
        </li>
        <empty><li class="empty">Hech narsa yo'q 🎉</li></empty>
      </for>
    </ul>

    <footer>
      <span>{{ left.value }} ta qoldi</span>
      <nav>
        <button class:active="filter.value === 'all'" on:click="show('all')">Hammasi</button>
        <button class:active="filter.value === 'active'" on:click="show('active')">Faol</button>
        <button class:active="filter.value === 'done'" on:click="show('done')">Bajarilgan</button>
      </nav>
      <button on:click="clearDone">Bajarilganlarni tozalash</button>
    </footer>
  </section>
</template>

<style scoped>
.todo { max-width: 36rem; margin: 3rem auto; }
form { display: flex; gap: .5rem; }
input:not([type]) { flex: 1; }
li { display: flex; justify-content: space-between; align-items: center; padding: .6rem 0; border-bottom: 1px solid rgba(255, 255, 255, .06); }
li.done span { text-decoration: line-through; opacity: .5; }
.active { color: #ff2d20; }
footer { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between; margin-top: 1rem; font-size: .9rem; }
</style>
```

**Nimani ko'rsatadi:** massivni har doim yangisi bilan almashtirish (`map`, `filter`, spread), `key="t.id"` — elementlar o'chirilganda yoki filtrlanganda DOM tugunlari to'g'ri qayta ishlatiladi, `localStorage` faqat `onMount` da (serverda yo'q).
