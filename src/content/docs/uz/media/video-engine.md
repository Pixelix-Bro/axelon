---
title: Video Engine
description: @axelon/video — FFmpeg bilan qayta ishlash, HLS, <VideoPlayer> va <VideoStudio>, rang sozlash, HTTP API va xavfsizlik.
---

`@axelon/video` — server tomonda FFmpeg bilan video qayta ishlash, brauzerda o'z pleyeri va muharriri (studio). Rang sozlamalari oldindan ko'rishda ham, eksportda ham **bir xil** natija beradi.

```bash
npm i @axelon/video        # create-axelon: --features video
```

Serverda FFmpeg va FFprobe o'rnatilgan bo'lishi kerak (`ffmpeg -version`).

## Ulash

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'
import { videoEngine } from '@axelon/video/server'

export default defineConfig({
  plugins: [
    videoEngine({
      // o'qish hammaga; yuklash, qayta ishlash, o'chirish — faqat adminlarga
      authorize: (ctx, action) => action === 'read' || ctx.cookie('role') === 'admin',
    }),
  ],
})
```

## Komponentlar (import shart emas)

```axl
<template>
  <VideoPlayer src="/hls/master.m3u8" poster="/poster.jpg" title="1-dars" thumbnails="/thumbs/thumbnails.vtt" />
  <VideoStudio src="/videos/intro.mp4" />
</template>
```

| Komponent | Nima qiladi |
|---|---|
| `<VideoPlayer>` | O'z boshqaruvlari: vaqt chizig'ida kichik rasmlar, kadrma-kadr, tezlik 0.25–3×, sifat, subtitrlar, PiP, to'liq ekran, statistika |
| `<VideoStudio>` | Yuklash (bo'laklab, uzilsa davom etadi), metadata, rang (12 sozlama, 10 preset), kesish, format tanlash, eksport va progress |

JavaScript'siz ham ishlaydi: serverda poster va brauzerning oddiy boshqaruvlari chiziladi, hydration'dan keyin o'z UI'si bilan almashtiriladi (mismatch yo'q).

### Pleyer klaviaturasi

Space/K — o'ynatish · ←/→ 5 s · J/L 10 s · ↑/↓ ovoz · M — ovozsiz · F — to'liq ekran · P — PiP · C — subtitr · `,` / `.` — kadr · `<` / `>` — tezlik · 0–9 — sakrash.

## Rang: oldindan ko'rish = eksport

Barcha sozlamalar 33³ o'lchamli LUT'ga aylantiriladi. Brauzer uni WebGL2'da qo'llaydi, FFmpeg esa xuddi shu LUT'ni `lut3d` bilan. Testlarda o'rtacha farq: WebGL ↔ LUT **0.23/255**, FFmpeg eksport ↔ LUT **1.2/255** (H.264 siqish bilan birga).

Sozlamalar: ekspozitsiya, yorqinlik, kontrast, yorug' va soya joylar, gamma, harorat, tus, to'yinganlik, vibrance, hue, keskinlik. Presetlar: Original, Natural, Vivid, Cinematic, Warm, Cool, Vintage, B&W, Dramatic, HDR-style.

## Formatlar

Kirish (fayl baytlari bo'yicha aniqlanadi): MP4, MOV, WebM, MKV, AVI, FLV, MPEG, TS, 3GP, M4V, OGV, WMV.

| Chiqish | Video | Audio |
|---|---|---|
| MP4 | H.264, H.265, AV1, VP9 | AAC, MP3, Opus, FLAC |
| WebM | VP9, VP8, AV1 | Opus, Vorbis |
| MOV | H.264, H.265, ProRes | AAC, PCM, MP3 |
| HLS | H.264, H.265 (fMP4, adaptiv zinapoya) | AAC |
| GIF | palitrali | — |

Faqat shu serverdagi FFmpeg kodlay oladigan kombinatsiyalar taklif qilinadi (`GET /__axelon/video/capabilities`). Presetlar: Fast, Balanced, High Quality, Maximum Quality, Web, Mobile, Streaming (HLS).

## HTTP API

`/__axelon/video` ostida: `POST /uploads` → `PUT /uploads/:id?offset=N` (bo'laklar) → `POST /uploads/:id/complete` · `GET /media/:id` · `POST /media/:id/export` · `GET /jobs/:id/events` (SSE progress) · `DELETE /jobs/:id` (bekor qilish). Brauzerdan: `VideoApi` (`@axelon/video/client`).

## Xavfsizlik

- FFmpeg argumentlar massivi bilan ishga tushadi, **shell yo'q**; har bir parametr ro'yxat yoki diapazon bo'yicha tekshiriladi.
- Yuklangan fayl mazmuni (magic bytes) va FFprobe bilan tekshiriladi; nom va MIME e'tiborga olinmaydi.
- O'lcham, davomiylik, kadr o'lchami, umumiy disk, vazifa vaqti cheklangan.
- Production'da yuklash/qayta ishlash/o'chirish `authorize()` talab qiladi.
- Xato yoki bekor qilingan vazifa chala fayllarni o'chiradi.

## Halol cheklovlar

- WebGPU, WebCodecs, AI upscaling yo'q. Kattalashtirish (720p → 1080p) Lanczos bilan — yangi detal yaratmaydi.
- Eksportda faqat birinchi audio yo'l.
- Vercel funksiyalarida FFmpeg yo'q: pleyer ishlaydi, qayta ishlash — yo'q.
- Headless Chromium va FFmpeg 6.1 da sinalgan; Safari, Firefox va telefonlarda sinalmagan.
