---
title: Video <Video>
description: Ichki <Video> komponenti — lazy yuklash, faqat ko'rinayotganda autoplay, Range so'rovlari, poster va subtitrlar.
---

`<Video>` — import qilinmaydigan ichki komponent: oddiy `<video>` ustiga tejamkor yuklash va to'g'ri sozlamalar.

```axl
<template>
  <Video src="/videos/intro.mp4" poster="/videos/intro.jpg" width="1280" height="720" title="Axelon bilan tanishuv" />
</template>
```

## Fon video (bu sayt bosh sahifasidagi kabi)

```axl
<template>
  <Video src="/hero/axelon-f1-1080.mp4" poster="/hero/poster.jpg" autoplay loop muted :controls="false" aspect="16/9" title="Axelon F1 mashinasi" />
</template>
```

| Xatti-harakat | |
|---|---|
| `autoplay` | Faqat video **ekranda ko'rinib turganda** o'ynaydi; skroll qilinsa pauza. Doim ovozsiz |
| `lazy` (default) | Ekranga yaqinlashguncha hech narsa yuklanmaydi |
| Range so'rovlari | Server `206 Partial Content` bilan bo'laklab beradi — o'rtasiga sakrash darhol |
| `prefers-reduced-motion` | Foydalanuvchi animatsiyani o'chirgan bo'lsa, `autoplay` video o'ynamaydi |

## Props

| Prop | Default | |
|---|---|---|
| `src`, `poster` | — | Video va oldindan ko'rish rasmi |
| `width`, `height` / `aspect` | — | O'lcham yoki nisbat (`16/9`) |
| `autoplay`, `loop`, `muted` | `false` | |
| `controls` | `true` | |
| `lazy` | `true` | |
| `preload` | `metadata` | `none` · `metadata` · `auto` |
| `captions` | — | WebVTT fayl (`.vtt`) |
| `title` | — | Ekran o'quvchilar uchun |

## Tayyorlash maslahatlari

| | |
|---|---|
| Format | MP4 (H.264 + AAC) — hamma joyda ishlaydi |
| Fon video | 5–10 soniya, ovozsiz, 720p va 1080p ikki versiya, `faststart` |
| Hajm | Fon video uchun 2–4 MB dan oshmasin |

```bash
ffmpeg -i input.mov -an -vf scale=-2:1080 -c:v libx264 -crf 23 -preset slow -movflags +faststart hero-1080.mp4
```

HLS, sifat tanlash, kadrma-kadr ko'rish va brauzerdagi muharrir kerak bo'lsa — [Video Engine](/docs/media/video-engine).
