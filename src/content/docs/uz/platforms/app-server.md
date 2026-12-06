---
title: Ilova ↔ server
description: Mobil va desktop ilovalarni deploy qilingan Axelon serveriga ulash — apps config, CORS, token sessiyalar va xavfsizlik.
---

Ilova (Capacitor, Tauri statik rejimi) o'z ichida server ishlatmaydi. Login va ma'lumotlar uchun u saytingizning API'siga murojaat qiladi.

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

export default defineConfig({
  apps: {
    server: 'https://kulol.uz',       // ilova API so'rovlarini shu yerga yuboradi
    origins: [],                      // qo'shimcha origin'lar (ixtiyoriy)
  },
})
```

## Nima o'zgaradi

| Tomon | Natija |
|---|---|
| Ilova (`export --app`) | `fetch('/api/…')` avtomatik `https://kulol.uz/api/…` ga ketadi, sessiya tokeni bilan |
| Server | Capacitor (`capacitor://localhost`, `https://localhost`), Ionic va Tauri origin'lari uchun CORS va CSRF ruxsati |
| Sessiya | Ilova origin'idan kelgan so'rovlar `Authorization: Bearer <token>` bilan; yangi token `x-axelon-session` sarlavhasida qaytadi |
| Oddiy sayt | O'zgarishsiz — HttpOnly cookie |

Kodingiz o'zgarmaydi: `src/api/auth/login.js` ham, `getSession(ctx)` ham sayt uchun ham, ilova uchun ham bir xil ishlaydi.

## Nega token

iOS va Android webview'lari boshqa domen cookie'larini saqlamaydi. Shuning uchun faqat **ruxsat etilgan ilova origin'lari** uchun token qabul qilinadi — boshqa sayt shu tokenni ishlata olmaydi, CSRF himoyasi esa saqlanadi.

## Holat

Ro'yxatdan o'tish, kirish, `me`, chiqish oqimi `https://localhost` origin'idan boshqa origin'dagi serverga avtomatik test bilan sinalgan; begona origin token'dan foydalana olmasligi ham tekshirilgan.
