---
title: Brauzerlar
description: Qaysi brauzerlar qo'llab-quvvatlanadi, build maqsadi, JavaScript'siz ishlash va nima sinalgan.
---

Production build quyidagi brauzerlarga mo'ljallangan (esbuild `target`):

| Brauzer | Minimal versiya |
|---|---|
| Chrome / Edge / Opera / Samsung Internet | 111+ |
| Firefox | 111+ |
| Safari (macOS, iOS) | 16.4+ |

Bu — 2023-yildan beri chiqqan barcha zamonaviy brauzerlar (ES2022 sintaksisi, ES modullar).

## JavaScript'siz

SSR va SSG sahifalar to'liq HTML: matn, havolalar, rasmlar, formalar (`method="post"`) JavaScript o'chirilgan bo'lsa ham ishlaydi. JS yuklangach sahifa jonlanadi.

## Nima haqiqatan sinalgan

| | |
|---|---|
| Chromium (Playwright, headless) | Barcha 99 ta E2E test: hydration, navigatsiya, orollar, formalar, video |
| Firefox, Safari | **Avtomatik testlarda yo'q** |
| Haqiqiy telefonlar | Sinalmagan |

Qo'llab-quvvatlash maqsadi va haqiqiy sinov o'rtasidagi farq ataylab ochiq yozilgan. Muhim loyihada o'z brauzerlaringizda Playwright testlarini ishga tushiring ([Testlash](/docs/reference/testing)).

## Ixtiyoriy imkoniyatlar

| Imkoniyat | Yo'q bo'lsa |
|---|---|
| `IntersectionObserver` (lazy video, prefetch) | Oddiy yuklash |
| AVIF / WebP | WebP yoki asl format |
| View Transitions, PiP, to'liq ekran | Tugmalar ko'rsatilmaydi |
| WebGL2 (video rang ko'rinishi) | Rangsiz oldindan ko'rish |
