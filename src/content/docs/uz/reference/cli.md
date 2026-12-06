---
title: CLI buyruqlari
description: axelon buyrug'ining barcha ichki buyruqlari va parametrlari — dev, build, start, export, db, format, doctor va boshqalar.
---

```bash
npx axelon <buyruq> [parametrlar]
```

| Buyruq | Nima qiladi |
|---|---|
| `dev [--port N] [--host]` | Development server: build, jonli yangilanish, xato oynasi, devtools paneli |
| `build [--vercel] [--desktop]` | Production build → `.axelon/`; `ssg` sahifalarni oldindan render qiladi, SEO tekshiruvi |
| `start [--port N] [--host]` | Oxirgi build'ni ishga tushirish |
| `export [dir] [--app]` | Statik sayt (default `dist/`); `--app` — mobil/desktop ilova uchun |
| `db migrate` · `db status` | `migrations/*.sql` ni qo'llash / ro'yxat |
| `format [yo'llar] [--check]` | `.axl` fayllarni formatlash; `--check` — faqat tekshirish (formatlanmagan bo'lsa 1 kod) |
| `secret` | Yangi tasodifiy `AXELON_SECRET` chiqarish |
| `create <dir> [--template default\|full]` | Yangi loyiha (`npm create axelon` bilan bir xil) |
| `compile <fayllar> [--out dir]` | TS/JS kirish fayllarini Node ES modullarga (maxsus server, Electron uchun) |
| `run <fayl>` | `.ts`/`.js` faylni kompilyatsiya qilib ishga tushirish |
| `doctor [--json]` | Muhit va konfiguratsiyani tekshirish |
| `--help`, `--version` | Yordam, versiya |

Umumiy parametr: `--cwd <papka>` — loyiha papkasi.

## Parametrlar

| | |
|---|---|
| `--port N` | Port. Berilmasa — `PORT` muhit o'zgaruvchisi yoki 3000; band bo'lsa keyingisi |
| `--host` | Tarmoqqa ochish (`0.0.0.0`); `--host 192.168.1.5` — aniq manzil |
| `--vercel` | `.vercel/output` (Vercel'da `VERCEL=1` bo'lsa avtomatik) |
| `--desktop` | Tauri ilova uchun server to'plami |

## package.json skriptlari (create-axelon)

```json
{
  "scripts": {
    "dev": "axelon dev",
    "build": "axelon build",
    "start": "axelon start",
    "format": "axelon format",
    "doctor": "axelon doctor"
  }
}
```

## Yangi loyiha

```bash
npm create axelon@latest my-app
npm create axelon@latest my-app -- --yes --lang ts --web fullstack --db sqlite --features api,auth,docker
```

`create-axelon --help` — barcha parametrlar: `--type web|mobile|desktop|multi|api`, `--web`, `--lang`, `--render`, `--style tailwind|axelon|css|scss|none`, `--backend`, `--db`, `--features api,image,auth,websocket,jobs,docker,video`, `--platforms`, `--desktop`, `--desktop-runtime tauri|electron`, `--pm`, `--git`, `--install`.

## Chiqish kodlari

`0` — muvaffaqiyat; `1` — xato (build xatosi, `format --check` topgan farq, `db status` o'zgargan migratsiya); `2` — noto'g'ri foydalanish.
