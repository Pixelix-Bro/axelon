---
title: Sahifalar va fayl marshrutlari
description: src/routes papkasidagi fayllar URL'ga qanday aylanadi — papka rejimi, fayl rejimi, xususiy fayllar va tartib.
---

![](/docs-img/routing-tree.svg "Papkalar daraxti = URL daraxti")

Axelon'da marshrutlar konfiguratsiyada yozilmaydi — **`src/routes` papkasining tuzilishi** marshrutlar ro'yxatining o'zi.

## Papka rejimi (tavsiya etiladi)

Har bir URL uchun papka va uning ichida `page.axl`:

| Fayl | URL |
|---|---|
| `src/routes/page.axl` | `/` |
| `src/routes/about/page.axl` | `/about` |
| `src/routes/blog/page.axl` | `/blog` |
| `src/routes/blog/[slug]/page.axl` | `/blog/salom-dunyo` |
| `src/routes/docs/[...path]/page.axl` | `/docs/a/b/c` |

Papka rejimida **faqat `page.axl`** sahifa hisoblanadi. Uning yonidagi boshqa `.axl` fayllar — shu sahifaning xususiy komponentlari, URL bo'lmaydi:

```text
src/routes/blog/
├─ page.axl         → /blog
├─ PostCard.axl     → URL emas, faqat import uchun
└─ [slug]/page.axl  → /blog/:slug
```

## Fayl rejimi

Agar loyihada birorta ham `page.axl` bo'lmasa, har bir `.axl` fayl sahifa bo'ladi: `index.axl` → `/`, `about.axl` → `/about`, `[id].axl` → `/:id`. Kichik saytlar uchun qulay. Ikkala rejimni aralashtirmang.

## Maxsus nomlar

| Nom | Ma'nosi |
|---|---|
| `_layout.axl` yoki `layout.axl` | Papka uchun [layout](/docs/routing/layouts) |
| `_404.axl` yoki `not-found.axl` | [Topilmadi sahifasi](/docs/routing/errors) |
| `(nom)/` | URL'ni o'zgartirmaydigan [guruh](/docs/routing/groups) |
| `_` bilan boshlanuvchi fayl | Xususiy — sahifa emas |
| `[param]`, `[[param]]`, `[...param]` | [Dinamik segmentlar](/docs/routing/dynamic) |

## Sahifa nima oladi

Har bir sahifa va layout ikkita prop oladi:

```axl
<script>
const props = defineProps({ data: undefined, params: undefined })
</script>

<template>
  <h1>{{ props.data?.title }}</h1>
  <p>Parametrlar: {{ JSON.stringify(props.params) }}</p>
</template>
```

| Prop | Qayerdan |
|---|---|
| `data` | Shu sahifadagi [`load()`](/docs/data/load) natijasi (bo'lmasa `null`) |
| `params` | URL'dagi dinamik qismlar: `{ slug: 'salom-dunyo' }` |

## Tartib qoidasi

Bir URL bir nechta marshrutga mos kelsa, aniqroq marshrut yutadi — segmentma-segment: **statik > `[param]` > `[[ixtiyoriy]]` > `[...hammasi]`**. `/blog/new` uchun `blog/new/page.axl` har doim `blog/[slug]/page.axl` dan ustun.

Aynan bir xil URL'larga mos keladigan ikkita marshrut — build xatosi `AXRT0101`. Bitta papkada ikkita layout — `AXRT0103`.

## Oxiridagi slash

`/about/` → `/about` ga 301 yo'naltiriladi (so'rov parametrlari saqlanadi). Har bir sahifaning bitta kanonik manzili bo'ladi — SEO uchun muhim.
