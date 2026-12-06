---
title: O'zgarishlar tarixi
description: Axelon versiyalari va muhim o'zgarishlar. Joriy versiya — 0.1.0 (experimental).
---

Axelon hozir **0.1.0, experimental**. 1.0 gacha API o'zgarishi mumkin; har bir buzuvchi o'zgarish shu yerda va ADR'da yoziladi. Har bir imkoniyatning joriy holati (sinalgan / qisman / sinalmagan) — repo'dagi `docs/STATE.md`.

## 0.1.0 — 2026-12-06

### Qo'shildi
- `navigate(url, { replace })` — koddan sahifaga o'tish (brauzer router'i orqali, sahifa qayta yuklanmaydi).
- `load()` ichidagi `ctx.redirect()` endi sayt ichidagi navigatsiyada ham ishlaydi (`{ redirect }` javobi).
- `render: 'ssg'` sahifalar `load()` / `entries()` bilan ham `axelon build` da bir marta tayyorlanadi; `axelon start` ularni fayl sifatida beradi va build SEO tekshiruvi ularni ham qamraydi (avval bunday sahifalar har so'rovda render qilinardi).
- 120 sahifali hujjatlar sayti (uz) — barcha kod misollari build vaqtida kompilyatordan o'tkaziladi.

### Tuzatildi
- `load()` da `ctx.redirect()` dan keyin server logga `ERR_HTTP_HEADERS_SENT` yozardi.
- Dependency checker (`npm run check:deps`) `@axelon/` prefiksini noto'g'ri kesardi — endi fixture testlari bilan.
- `release.mjs` `@axelon/pulse` va `@axelon/video` ni nashr ro'yxatiga kiritmasdi — tartib endi manifestlardan hisoblanadi.
- Generatsiya qilingan Dockerfile: fayllar `node` foydalanuvchisiga tegishli, SQLite papkasi yoziladigan, `.env*` image'ga kirmaydi.
- Ichki 404 sahifa va devtools brend qizil rangga o'tkazildi; paketlardagi takroriy `keywords` olib tashlandi; `engines.node >= 22`.
- `create-axelon --help` barcha parametrlarni ko'rsatadi (`--style axelon`, `--type mobile|desktop|multi`, `video`).
- PULSE: oqim backpressure'i uchun aniq tur.
- Hujjat markdown'i: qalin matn ichidagi `kod`, ikki backtick'li kod va kod bloklaridagi bo'sh qatorlar to'g'ri chiziladi.

### Avvalgi iteratsiyalar
Reaktivlik, kompilyator, SSR va hydration, orollar, fayl marshrutlash, server va xavfsizlik, PULSE, Video Engine, desktop va mobil generatsiya — `docs/STATE.md` dagi jadvallarda.
