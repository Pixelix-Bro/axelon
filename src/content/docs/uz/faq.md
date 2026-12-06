---
title: Ko'p so'raladigan savollar
description: Axelon haqida qisqa javoblar — holati, React bilan farqi, TypeScript, SEO, hosting, xavfsizlik va litsenziya.
---

### Axelon production uchun tayyormi?

Hozircha **0.1.0, experimental**. Yadro (kompilyator, reaktivlik, SSR/hydration, router, server) 241 unit va 99 E2E test bilan sinalgan, lekin API 1.0 gacha o'zgarishi mumkin va mustaqil xavfsizlik auditi o'tkazilmagan. Kichik va o'rta loyihalar, ichki tizimlar uchun sinab ko'rish mumkin; muhim loyihada versiyani qotiring.

### React'dan nimasi bilan farq qiladi?

Virtual DOM yo'q, komponent funksiyasi bir marta ishlaydi, bog'liqliklar avtomatik kuzatiladi, template — HTML'ga yaqin sintaksis va kompilyator tekshiradi. Server, marshrutlash va xavfsizlik bitta to'plamda. Batafsil: [O'tish](/docs/reference/migration).

### TypeScript shartmi?

Yo'q. Ikkalasi ham to'liq qo'llab-quvvatlanadi; bu sayt JavaScript'da. [JS va TS](/docs/reference/javascript-typescript).

### SEO qanday?

Har bir sahifa serverda to'liq HTML; title, description, canonical, Open Graph, sitemap, robots, hreflang avtomatik; build SEO tekshiruvini o'tkazadi. [SEO](/docs/rendering/seo).

### Qayerga joylash mumkin?

Node server (VPS), Docker, Vercel, istalgan statik hosting. WebSocket va fon vazifalari uchun uzoq ishlaydigan server kerak. [Deploy](/docs/deploy/node).

### Ma'lumotlar bazasi bormi?

ORM majburiy emas. SQLite (Node ichida) to'liq sinalgan; PostgreSQL, MySQL, MongoDB uchun kod generatsiya qilinadi. Migratsiyalar: `axelon db migrate`. [Baza](/docs/server/database).

### npm paketlaridan foydalansa bo'ladimi?

Ha — komponentlarda ham (`import dayjs from 'dayjs'`), server kodida ham. Productionda brauzer kodi bundle va minify qilinadi.

### Mobil va desktop?

Ha, WebView qobiqlari orqali: Tauri (desktop), Electron, Capacitor (Android/iOS). Fayllar generatsiya qilinadi; haqiqiy native build'lar bu muhitda sinalmagan — [Platformalar](/docs/platforms/desktop).

### Xavfsizlik bo'yicha nima qilishim kerak?

Standart himoyalar yoqilgan. Sizning ishingiz: kiruvchi ma'lumotni validatsiya qilish, har bir API'da ruxsatni tekshirish, parametrli SQL, `unsafe:html` ni faqat tozalangan HTML bilan ishlatish. [Xavfsizlik](/docs/server/security).

### `npm install` qilganda "demo" o'rnatiladimi?

Yo'q. Monorepo faqat `packages/*` ni workspace sifatida bog'laydi; `examples/demo` — ichki test misoli, u o'rnatilmaydi va hech qayerda ko'rinmaydi.

### Xatoni qanday xabar qilaman?

Xato matni (kod bilan, masalan `AXL2102`), `npx axelon doctor --json` natijasi va kichik takrorlash misoli bilan issue oching. Server xatosida — `x-request-id`.

### Litsenziya?

MIT.
