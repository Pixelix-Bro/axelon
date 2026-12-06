---
title: "Misol: boshqaruv paneli"
description: Layout bilan panel — KPI kartalari, SVG ustunli grafik, saralanadigan jadval va davr filtri.
---

## Layout

```axl title="src/routes/dashboard/_layout.axl"
<script>
const props = defineProps({ data: undefined, params: undefined })
</script>

<template>
  <div class="dash">
    <aside>
      <strong class="brand">Axelon</strong>
      <nav>
        <a href="/dashboard">Umumiy</a>
        <a href="/dashboard/orders">Buyurtmalar</a>
        <a href="/dashboard/settings">Sozlamalar</a>
      </nav>
    </aside>
    <div class="content"><slot /></div>
  </div>
</template>

<style scoped>
.dash { display: grid; grid-template-columns: 15rem 1fr; min-height: 100vh; }
aside { padding: 1.5rem; border-right: 1px solid rgba(255, 255, 255, .06); background: rgba(255, 255, 255, .02); backdrop-filter: blur(12px); }
nav { display: grid; gap: .25rem; margin-top: 2rem; }
nav a { padding: .55rem .8rem; border-radius: 10px; text-decoration: none; color: inherit; }
nav a:hover { background: rgba(255, 45, 32, .1); }
.content { padding: 2rem; }
@media (max-width: 800px) { .dash { grid-template-columns: 1fr; } aside { border-right: 0; } }
</style>
```

## Sahifa

```axl title="src/routes/dashboard/page.axl"
<script>
import { state, computed } from '@axelon/core'

export function load({ query }) {
  const days = query.get('days') === '30' ? 30 : 7
  // haqiqiy loyihada — bazadan (src/server/db.js)
  const sales = Array.from({ length: days }, (_, i) => ({ day: i + 1, total: Math.round(400 + 300 * Math.sin(i / 2) + i * 25) }))
  const orders = Array.from({ length: 8 }, (_, i) => ({ id: 1040 + i, customer: ['Ali', 'Madina', 'Jasur', 'Nodira'][i % 4], sum: 120000 + i * 37000, status: i % 3 === 0 ? 'Yangi' : 'Yetkazildi' }))
  return { title: 'Panel', days, sales, orders }
}

const props = defineProps({ data: undefined })
const sortBy = state('id')

const total = computed(() => props.data.sales.reduce((s, d) => s + d.total, 0))
const best = computed(() => Math.max(...props.data.sales.map(d => d.total)))
const sorted = computed(() => [...props.data.orders].sort((a, b) => (sortBy.value === 'sum' ? b.sum - a.sum : a.id - b.id)))
const money = n => n.toLocaleString('en-US').replace(/,/g, ' ') + " so'm"
const barHeight = d => Math.round((d.total / best.value) * 120)

function sort(by) { sortBy.value = by }
</script>

<template>
  <header class="top">
    <h1>Umumiy ko'rinish</h1>
    <nav class="range">
      <a href="/dashboard" class:on="props.data.days === 7">7 kun</a>
      <a href="/dashboard?days=30" class:on="props.data.days === 30">30 kun</a>
    </nav>
  </header>

  <section class="kpis">
    <article><small>Savdo</small><strong>{{ total.value.toLocaleString('en-US') }}</strong></article>
    <article><small>Eng yaxshi kun</small><strong>{{ best.value }}</strong></article>
    <article><small>Buyurtmalar</small><strong>{{ props.data.orders.length }}</strong></article>
  </section>

  <figure class="chart">
    <svg :viewBox="`0 0 ${props.data.sales.length * 20} 130`" role="img" :aria-label="`${props.data.days} kunlik savdo grafigi`">
      <for each="d, i in props.data.sales" key="d.day">
        <rect :x="i * 20 + 3" :y="125 - barHeight(d)" width="14" :height="barHeight(d)" rx="3" class="bar" class:top="d.total === best.value">
          <title>{{ d.day }}-kun: {{ d.total }}</title>
        </rect>
      </for>
    </svg>
    <figcaption>Kunlik savdo</figcaption>
  </figure>

  <table>
    <thead>
      <tr>
        <th><button on:click="sort('id')" :aria-pressed="sortBy.value === 'id'">№</button></th>
        <th>Mijoz</th>
        <th><button on:click="sort('sum')" :aria-pressed="sortBy.value === 'sum'">Summa</button></th>
        <th>Holat</th>
      </tr>
    </thead>
    <tbody>
      <for each="o in sorted.value" key="o.id">
        <tr><td>#{{ o.id }}</td><td>{{ o.customer }}</td><td>{{ money(o.sum) }}</td><td><span class="pill" class:new="o.status === 'Yangi'">{{ o.status }}</span></td></tr>
      </for>
    </tbody>
  </table>
</template>

<style scoped>
.top { display: flex; justify-content: space-between; align-items: center; }
.range a { padding: .4rem .9rem; border-radius: 999px; text-decoration: none; color: inherit; }
.range a.on { background: #ff2d20; color: #fff; }
.kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: 1rem; margin: 1.5rem 0; }
.kpis article { padding: 1.25rem; border-radius: 18px; background: rgba(255, 255, 255, .04); border: 1px solid rgba(255, 255, 255, .08); backdrop-filter: blur(14px); }
.kpis strong { display: block; font-size: 1.8rem; margin-top: .25rem; }
.chart { margin: 0 0 2rem; padding: 1rem; border-radius: 18px; background: rgba(255, 255, 255, .03); }
.chart svg { width: 100%; height: 180px; }
.bar { fill: rgba(255, 45, 32, .45); }
.bar.top { fill: #ff2d20; filter: drop-shadow(0 0 6px rgba(255, 45, 32, .7)); }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: .7rem; border-bottom: 1px solid rgba(255, 255, 255, .06); }
th button { background: none; border: 0; color: inherit; font: inherit; cursor: pointer; }
.pill { padding: .15rem .6rem; border-radius: 999px; background: rgba(255, 255, 255, .08); font-size: .8rem; }
.pill.new { background: rgba(255, 45, 32, .18); color: #ff7a70; }
</style>
```

**Nimani ko'rsatadi:** davr filtri — oddiy havola (`?days=30`), ma'lumot `load()` da; `computed` hisoblari va saralash brauzerda; SVG grafik `<for>` bilan to'g'ridan-to'g'ri template'da — kutubxonasiz, server render bilan birga keladi.
