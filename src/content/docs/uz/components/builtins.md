---
title: Ichki komponentlar
description: Import qilinmasdan ishlaydigan <Image>, <Video>, <VideoPlayer> va <VideoStudio> komponentlari — qisqacha ma'lumotnoma.
---

Bu to'rtta komponent framework'ning o'zida bor: import shart emas, VS Code avtomatik to'ldirishni ko'rsatadi.

## `<Image>`

```axl
<template>
  <Image src="/photos/team.jpg" alt="Jamoa surati" width="1200" height="800" sizes="(max-width: 768px) 100vw, 50vw" />
  <Image src="/hero.jpg" alt="" width="1920" height="1080" priority />
</template>
```

| Prop | Ma'nosi |
|---|---|
| `src` | `public/` dagi fayl (optimizatsiya qilinadi) yoki URL |
| `alt` | Matnli tavsif — **majburiy** (bezak rasm uchun `alt=""`) |
| `width`, `height` | Asl o'lcham (px) — sahifa "sakramasligi" uchun |
| `sizes` | Moslashuvchan o'lchamlar, masalan `(max-width: 768px) 100vw, 50vw` |
| `priority` | Birinchi ekrandagi asosiy rasm: oldindan yuklanadi |
| `quality` | 1–100 (default 75) |
| `fill` + `fit` | Ota blokni to'ldirish, `cover` yoki `contain` |
| `unoptimized` | Faylni o'zgartirmasdan berish |

Batafsil: [Rasmlar](/docs/media/image).

## `<Video>`

```axl
<template>
  <Video src="/videos/intro.mp4" poster="/videos/intro.jpg" width="1280" height="720" />
  <Video src="/loop.mp4" autoplay loop muted :controls="false" aspect="16/9" title="Mahsulot animatsiyasi" />
</template>
```

| Prop | Ma'nosi |
|---|---|
| `src`, `poster` | Video va oldindan ko'rish rasmi |
| `width`, `height`, `aspect` | O'lchamlar yoki nisbat (`16/9`) |
| `autoplay` | Ovozsiz, faqat ekranda ko'rinib turganda o'ynaydi |
| `loop`, `muted`, `controls` | Odatiy video sozlamalari (`controls` default `true`) |
| `lazy` | Ekranga yaqinlashguncha yuklamaslik (default `true`) |
| `preload` | `none` · `metadata` · `auto` |
| `captions` | WebVTT subtitr fayli |
| `title` | Ekran o'quvchilar uchun nom |

Batafsil: [Video](/docs/media/video).

## `<VideoPlayer>` va `<VideoStudio>`

`@axelon/video` paketi o'rnatilganda ishlaydi: HLS, sifat tanlash, subtitrlar, kadrma-kadr ko'rish, rang sozlamalari va brauzerdagi video muharriri.

```axl
<template>
  <VideoPlayer src="/media/course/master.m3u8" poster="/media/course/poster.jpg" title="1-dars" />
  <VideoStudio src="/videos/raw.mp4" />
</template>
```

Batafsil: [Video Engine](/docs/media/video-engine).
