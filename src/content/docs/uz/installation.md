---
title: O'rnatish
description: Talablar, yangi loyiha yaratish, wizard savollari va loyihani ishga tushirish.
---

## Talablar

- **Node.js 22** yoki undan yangi (SQLite ishlatilsa — 22.13+). Versiyani tekshirish: `node -v`.
- Istalgan operatsion tizim: Windows, macOS yoki Linux.
- Muharrir sifatida **VS Code** tavsiya etiladi: Axelon kengaytmasi IntelliSense, xatolar va formatlashni beradi ([VS Code kengaytmasi](/docs/reference/vscode)).

## Yangi loyiha

::: steps
### Loyihani yarating

```bash
npm create axelon@latest my-app
```

Wizard bir nechta savol beradi. Strelkalar bilan tanlaysiz, <kbd>Enter</kbd> bilan tasdiqlaysiz. Ko'p tanlovli savolda <kbd>Space</kbd> belgilaydi, <kbd>a</kbd> hammasini tanlaydi.

### Papkaga o'ting va ishga tushiring

```bash
cd my-app
npm run dev
```

### Brauzerda oching

`http://localhost:3000` manzilini oching. `src/routes/page.axl` faylini o'zgartirib saqlang — sahifa darhol yangilanadi.
:::

## Wizard savollari

Savollar shu tartibda beriladi:

| Savol | Variantlar |
|---|---|
| Loyiha nomi | Harf, raqam, `.`, `_` yoki `-` |
| Ilova turi | Web, Mobile, Desktop, Multi-platform, API / Backend Only |
| Web turi | Website, SPA, SSR, Fullstack, Static |
| Til | **JavaScript** yoki **TypeScript** |
| Rendering | SSR, SSG, Hybrid, CSR |
| Styling | Tailwind, Axelon CSS, Plain CSS, SCSS, None |
| Backend | Axelon Server, Node.js, External API |
| Database | PostgreSQL, MySQL, MongoDB, SQLite, None |
| Qo'shimchalar | API Routes, Image Optimization, Authentication, WebSocket, Background Jobs, Docker, Video Engine |
| Paket menejeri | npm, pnpm, yarn, bun |

Oxirida **Create project?** — `Yes`, `Back` (orqaga qaytish) yoki `Cancel`.

::: note JavaScript yoki TypeScript — aralash emas
JavaScript tanlansa, loyihada bitta ham `.ts` fayl, `tsconfig.json` yoki `lang="ts"` bo'lmaydi. TypeScript tanlansa, hamma manba `.ts` bo'ladi, jumladan `axelon.config.ts`. Batafsil: [JavaScript va TypeScript](/docs/reference/javascript-typescript).
:::

## Savolsiz yaratish (CI uchun)

Hamma javob flag orqali beriladi:

```bash
npm create axelon@latest my-app -- --yes --lang ts --web fullstack --style tailwind --db sqlite --features api,auth,docker
```

| Flag | Ma'nosi |
|---|---|
| `--yes` | Berilmagan savollarga sukut bo'yicha javob |
| `--lang js` / `--lang ts` | Til |
| `--type web` / `mobile` / `desktop` / `multi` / `api` | Ilova turi |
| `--web website` / `spa` / `ssr` / `fullstack` / `static` | Web turi |
| `--render ssr` / `ssg` / `hybrid` / `csr` | Rendering |
| `--style tailwind` / `axl` / `css` / `scss` / `none` | Styling |
| `--backend axelon` / `node` / `external` / `none` | Backend |
| `--platforms android,ios` | Mobil platformalar |
| `--desktop-runtime tauri` / `electron` | Desktop qobig'i |
| `--db sqlite` / `postgres` / `mysql` / `mongodb` / `none` | Ma'lumotlar bazasi |
| `--features api,auth,websocket,jobs,docker,image,video` | Qo'shimchalar |
| `--pm npm` / `pnpm` / `yarn` / `bun` | Paket menejeri |
| `--install no`, `--git no` | O'rnatish va git'ni o'tkazib yuborish |

## npm skriptlari

Har bir loyihada shu buyruqlar bor:

```bash
npm run dev        # dev server: http://localhost:3000, live reload, xato oynasi
npm run build      # production build
npm start          # build'ni ishga tushirish
npm run format     # .axl fayllarni formatlash
npm run doctor     # muhit va sozlamalarni tekshirish
npm run export     # statik sayt: dist/ papkasiga
```

Barcha CLI buyruqlari: [CLI ma'lumotnomasi](/docs/reference/cli).

## Dev serverning imkoniyatlari

- **Live reload**: fayl saqlanganda sahifa o'zi yangilanadi. `axelon.config` yoki `.env` o'zgarsa, server o'zi qayta ishga tushadi.
- **Xato oynasi**: xato bo'lsa brauzerda xato kodi, kod parchasi, yechim taklifi va **Open in editor** tugmasi chiqadi. Tuzatib saqlasangiz, oyna o'zi yopiladi.
- **Devtools paneli**: pastki o'ng burchakdagi ◆ Axelon (yoki <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>) — marshrut, parametrlar, vaqtlar va hydration holati.
- **Maxfiy kalit**: `.env` da `AXELON_SECRET` bo'lmasa, `dev` uni o'zi yaratib yozib qo'yadi.

::: tip Boshqa muharrir
**Open in editor** sukut bo'yicha VS Code'ni ochadi. Boshqasi uchun: `AXELON_EDITOR=cursor npm run dev` (yoki `webstorm`, `subl`).
:::

## Keyingi qadam

::: cards
- [Loyiha tuzilishi](/docs/project-structure) Har bir papka va fayl nima uchun kerak.
- [Darslik](/docs/tutorial) Birinchi to'liq ilovani qadam-baqadam yozing.
:::
