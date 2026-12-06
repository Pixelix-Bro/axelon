---
title: Content Security Policy
description: Axelon yuboradigan CSP sarlavhasi, nonce, nima ruxsat etilgan va CSP bilan mos kod yozish.
---

Har bir sahifa javobida qat'iy **Content-Security-Policy** sarlavhasi bor. U XSS bo'lgan taqdirda ham begona skriptning ishlashiga yo'l qo'ymaydi.

```text
default-src 'self';
script-src 'self' 'nonce-<har so'rovda yangi>';
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob: https:;
media-src 'self' blob: https:;
font-src 'self' data: https:;
connect-src 'self';
object-src 'none';
base-uri 'self';
frame-ancestors 'self';
form-action 'self'
```

## Bu nimani anglatadi

| Qoida | Natija |
|---|---|
| `script-src 'self' 'nonce-…'` | Faqat o'z domeningizdagi fayllar va Axelon qo'ygan skriptlar. Inline `<script>` va `onclick` ishlamaydi |
| `connect-src 'self'` | Brauzerdan `fetch` faqat o'z API'ingizga |
| `img-src … https:` | Rasmlar istalgan HTTPS manzildan |
| `frame-ancestors 'self'` | Saytingizni boshqa sayt iframe'iga joylay olmaydi |
| `form-action 'self'` | Formalar faqat o'z serveringizga yuboriladi |

## CSP bilan mos kod

| Qilmang | Qiling |
|---|---|
| `<script>…</script>` template'da | `.js` modul import qiling yoki `public/` faylini plugin bilan ulang |
| `onclick="…"` | `on:click="handler"` |
| `fetch('https://api.boshqa.uz')` brauzerdan | O'z `src/api/` marshrutingiz orqali (server so'raydi) |
| Uchinchi tomon vidjet skripti | Plugin `transformHtml` bilan qo'shing va CSP oqibatlarini tushuning |

## Tashqi API kerak bo'lsa

Brauzer to'g'ridan-to'g'ri boshqa domenga so'rov yubora olmaydi (`connect-src 'self'`). To'g'ri yo'l — serverda proksi:

```js title="src/api/weather.js"
import { pulse } from '@axelon/pulse'

export async function GET(ctx) {
  const city = ctx.query.get('city') ?? 'Tashkent'
  const { data } = await pulse.get('https://api.open-meteo.com/v1/forecast', { query: { latitude: 41.3, longitude: 69.2, current: 'temperature_2m' } })
  return { city, data }
}
```

Bonus: API kalitlari serverda qoladi.

## Cheklovlar

- CSP hozircha sozlanmaydi — bu ataylab qat'iy standart. Boshqa domendan skript/so'rov kerak bo'lsa, ularni o'z serveringiz orqali o'tkazing.
- `style-src` da `'unsafe-inline'` bor (komponentlarning `style:` bog'lanishlari uchun).
- Development'dagi xato oynasi ham alohida qat'iy CSP bilan ishlaydi.
