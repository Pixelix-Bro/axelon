---
title: Layoutlar
description: _layout.axl — sahifalarni o'rab turadigan umumiy qism, ichma-ich layoutlar, props va holatning saqlanishi.
---

![](/docs-img/layouts.svg "Layoutlar ichma-ich: tashqi layout → ichki layout → sahifa")

Layout — bir papkadagi barcha sahifalarni o'rab turadigan komponent: sarlavha, menyu, footer. Sahifa uning `<slot />` iga tushadi.

```axl title="src/routes/_layout.axl"
<script>
import SiteHeader from '../components/SiteHeader.axl'
</script>

<template>
  <SiteHeader />
  <main id="content"><slot /></main>
  <footer>© 2026 Axelon</footer>
</template>

<style scoped>
main { max-width: 72rem; margin: 0 auto; padding: 2rem 1rem; }
</style>
```

## Ichma-ich layoutlar

Har bir papka o'z layout'iga ega bo'lishi mumkin. Ular tashqaridan ichkariga qarab o'raladi:

```text
src/routes/
├─ _layout.axl              ← butun sayt
├─ page.axl
└─ dashboard/
   ├─ _layout.axl           ← sidebar (faqat /dashboard/...)
   ├─ page.axl              → /dashboard
   └─ settings/page.axl     → /dashboard/settings
```

`/dashboard/settings` = `_layout` → `dashboard/_layout` → `settings/page`.

```axl title="src/routes/dashboard/_layout.axl"
<template>
  <div class="dash">
    <nav class="side">
      <a href="/dashboard">Umumiy</a>
      <a href="/dashboard/settings">Sozlamalar</a>
    </nav>
    <section><slot /></section>
  </div>
</template>

<style scoped>
.dash { display: grid; grid-template-columns: 14rem 1fr; gap: 2rem; }
</style>
```

## Layout props

Layout ham `data` va `params` ni oladi — sahifadagi `load()` natijasi bilan bir xil. Masalan, ildiz layout `params.lang` bo'yicha menyu tilini tanlaydi.

```axl
<script>
const props = defineProps({ data: undefined, params: undefined })
</script>

<template>
  <header>Til: {{ props.params?.lang || 'uz' }}</header>
  <slot />
</template>
```

## Qoidalar

| | |
|---|---|
| Fayl nomi | `_layout.axl` yoki `layout.axl` — bitta papkada faqat bittasi (`AXRT0103`) |
| `<slot />` | Majburiy — aks holda sahifa ko'rinmaydi |
| 404 sahifa | Ildiz layout ichida chiqadi |
| `load()` | Layout'da yo'q — ma'lumot sahifa `load()` idan keladi |
| Guruhlar | `(nom)/_layout.axl` — URL'ni o'zgartirmasdan bir nechta sahifaga layout ([Guruhlar](/docs/routing/groups)) |

Sahifalar orasida o'tilganda brauzer router'i sahifani qayta quradi; layoutdagi saqlanishi kerak bo'lgan holatni (masalan, sidebar ochiq/yopiq) [global store](/docs/reactivity/stores) da saqlang.
