---
title: Tezlik
description: Axelon nima uchun tez, o'lchangan raqamlar, nima hali o'lchanmagan va o'z ilovangizni tezlashtirish ro'yxati.
---

## Arxitektura

| Qaror | Natija |
|---|---|
| Virtual DOM yo'q | Template bir marta tugunlar yaratadi; yangilanish faqat bog'langan tugun/atributga tegadi |
| Dangasa `computed` | Qiymat o'zgarmasa, tarqalish to'xtaydi |
| Kalitli ro'yxatlar | Faqat eng uzun o'suvchi ketma-ketlikdan tashqaridagi tugunlar ko'chiriladi (O(n log n)) |
| Effektlar mikrotask'da yig'iladi | Bir nechta yozuv — bitta yangilanish |
| SSR'da DOM va effektlar yo'q | Server faqat satr yig'adi |
| Hydration DOM'ni qayta ishlatadi | Tugunlar qayta yaratilmaydi |
| Orollar | Statik sahifa JS yubormaydi |

## O'lchangan (Axelon o'ziga nisbatan)

`node --expose-gc bench/run.mjs`: 5 qizdirish, 30 takror, mediana. Muhit: Node 22, 2 vCPU bulut VM.

| Benchmark | Mediana |
|---|---:|
| 10k state+computed+effect yaratish va tozalash | 63.9 ms |
| 1 manba → 1000 computed → 1 effect, 100 yozuv | 39.0 ms |
| 1000 computed zanjiri, 100 yozuv | 32.0 ms |
| 1000 holatga 1000 batched yozuv | 0.36 ms |
| ~1k belgili komponentni kompilyatsiya | 1.22 ms |
| 1000 qatorli kalitli jadvalni SSR | 3.96 ms |

Axelon CSS: 162 klassli sahifa — to'liq build ~1.6 ms (Tailwind v4 ~12.9 ms), CSS 4.5 KB (20.4 KB).

**Boshqa frameworklar bilan taqqoslash yo'q** — teng sharoitda o'lchanmagan, shuning uchun da'vo qilinmaydi.

## Hali o'lchanmagan

Hydration vaqti, client bundle hajmi bo'yicha jadval, uzoq SSR yuklamasida xotira, parallel so'rovlarda p95/p99. Bular qo'shilmaguncha ular haqida raqam aytilmaydi.

## O'z ilovangiz uchun ro'yxat

| | |
|---|---|
| Asosiy rasm | `<Image priority>`, `width`/`height` |
| Mustaqil so'rovlar | `Promise.all` / `parallel()` — ketma-ket emas |
| Statik sahifalar | `render: 'ssg'` |
| Interaktivlik kam | `client: false` + orollar |
| Og'ir hisob | `computed` (kesh) |
| Takroriy server ishi | [`@axelon/cache`](/docs/data/caching) |
| Uzun ro'yxat | Sahifalash yoki cheksiz skroll |
| Shriftlar | `font-display: swap`, birinchi ekran shriftini preload |
| Tekshirish | DevTools → Network → `Server-Timing`, Axelon devtools paneli, Lighthouse |
