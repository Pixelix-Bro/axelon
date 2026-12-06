---
title: Xavfsizlik
description: Axelon'ning standart himoyalari — XSS, CSRF, rate limit, Host tekshiruvi, sarlavhalar, limitlar — va sizning mas'uliyatingiz.
---

![](/docs-img/security-layers.svg "Himoya qatlamlari: brauzer → sarlavhalar va Host → CSRF va rate limit → validatsiya → kod")

Axelon'da xavfsiz xatti-harakat **standart**: hech narsani yoqish shart emas, aksincha, o'chirish uchun ataylab yozish kerak.

## Avtomatik himoyalar

| Xavf | Himoya |
|---|---|
| XSS (matn, atribut) | Har bir kontekst uchun ekranlash; brauzerda faqat `textContent` / atributlar |
| XSS (URL) | `javascript:`, `vbscript:`, rasm bo'lmagan `data:` bloklanadi |
| Inline handler | `onclick="…"` — kompilyatsiya xatosi; template'da `<script>` — `AXL1105` |
| Template ichida kod | Ifodalar ro'yxat bo'yicha tekshiriladi, `eval`/`new Function` yo'q |
| CSRF | Har bir POST/PUT/PATCH/DELETE uchun Origin / Sec-Fetch-Site tekshiruvi |
| Brute force | `/api` va sahifa ma'lumoti uchun IP bo'yicha 300 so'rov/daqiqa |
| DNS rebinding | Host sarlavhasi ro'yxati: localhost, IP, `siteUrl`, `allowedHosts` |
| Open redirect | `ctx.redirect` faqat shu sayt ichida |
| Katta so'rov / DoS | JSON 1 MB, sarlavhalar 15 s, so'rov 30 s, maks 100 sarlavha |
| Prototype pollution | `__proto__` JSON tahlilida tashlanadi |
| Path traversal | Statik fayllar: yo'l normallashtiriladi, nuqtali fayllar rad etiladi |
| Server kodi brauzerga | `load`, `src/server`, `src/api`, server paketlari bundle'ga kirmaydi |
| Xato tafsilotlari | Production'da 5xx — umumiy xabar + `x-request-id` |
| Clickjacking va boshqalar | `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `COOP`, `CORP`, HSTS (HTTPS'da) |
| Holat payload'i | Funksiya/sikl rad etiladi, `<`, `>`, `&`, U+2028 ekranlanadi |

Har bir band test bilan tasdiqlangan; to'liq jadval va dalillar — repo'dagi `docs/SECURITY.md`.

## Sozlash

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  siteUrl: 'https://kulol.uz',
  allowedHosts: ['.kulol.uz'],              // subdomenlar
  trustProxy: true,                         // Nginx / load balancer ortida: haqiqiy IP X-Forwarded-For'dan
  security: {
    csrf: true,                             // default
    rateLimit: { windowMs: 60_000, max: 600 },
  },
})
```

`trustProxy: true` ni faqat ishonchli proksi ortida yoqing — aks holda har kim IP'sini soxtalashtira oladi.

## Sizning mas'uliyatingiz

| Vazifa | Vosita |
|---|---|
| Kiruvchi ma'lumotni tekshirish | [Validatsiya](/docs/data/validation) |
| Ruxsatlar (kim nimani ko'ra oladi) | Har bir API'da egasini tekshiring ([Auth](/docs/server/auth)) |
| SQL | Faqat parametrli so'rovlar ([Ma'lumotlar bazasi](/docs/server/database)) |
| `unsafe:html` | Faqat o'zingiz tozalagan HTML ([Xom HTML](/docs/syntax/raw-html)) |
| Maxfiy kalitlar | `.env`, hech qachon `load()` natijasida emas ([Muhit](/docs/data/env)) |
| Fayl yuklash | Tur/o'lcham cheklovi, o'z nomingiz ([Yuklash](/docs/data/uploads)) |
| Bog'liqliklar | `npm audit`, lock fayl |

## Hali yo'q yoki qisman

- CSP'da stillar uchun `'unsafe-inline'` ishlatiladi (skriptlar — nonce bilan qat'iy).
- `unsafe:html` uchun ichki sanitizer yo'q.
- Mustaqil xavfsizlik auditi o'tkazilmagan.

Joriy holat: repo'dagi `docs/STATE.md`.
