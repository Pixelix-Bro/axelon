---
title: Desktop ilova (Tauri)
description: Axelon loyihasini Windows, macOS va Linux ilovasiga aylantirish — Tauri 2, server va statik rejim, buyruqlar va holat.
---

![](/docs-img/platforms.svg "Bitta .axl kod — web, desktop va mobil")

Axelon desktop ilovalar uchun standart qobiq sifatida **Tauri 2** dan foydalanadi: kichik o'rnatuvchi, tizimning o'z WebView'i.

```bash
npm create axelon@latest my-app -- --type desktop --desktop windows,macos,linux
```

## Ikki rejim

| Loyiha | Ilova ichida |
|---|---|
| Server kodi bor (API, auth, baza) | Ilova ichida Node "sidecar" sifatida Axelon serveri ishga tushadi; oyna u tayyor bo'lgach ochiladi |
| Server kodi yo'q | Eksport qilingan statik sayt — Node yo'q, eng kichik o'rnatuvchi |

Server rejimida: ma'lumot va maxfiy kalit ilovaning foydalanuvchi papkasida saqlanadi; oyna yopilganda server ham to'xtaydi. Bu yerda o'lchangan: server tayyor ~70–90 ms, birinchi sahifa +~25 ms.

## Buyruqlar

| Buyruq | |
|---|---|
| `npm run desktop` | Development oynasi (`tauri dev`) |
| `npm run desktop:prepare` | Ilova uchun build (`axelon build --desktop` yoki `axelon export … --app`) |
| `npm run desktop:build` | O'rnatuvchilar: `src-tauri/target/release/bundle/` |

Talablar: Rust (rustup), Tauri 2 tizim kutubxonalari (Windows'da WebView2, Linux'da WebKitGTK). Har bir OS uchun o'rnatuvchini o'sha OS'da build qiling — yoki generatsiya qilingan `.github/workflows/desktop.yml` bilan bulutda.

## Holat (halol)

| | |
|---|---|
| `src-tauri/` fayllari (config, Cargo.toml, main.rs, ikonkalar) | Generatsiya qilinadi; `main.rs` Tauri API'ning imzo nusxasiga qarshi kompilyatsiya qilinib tekshirilgan |
| Server "o'rnatilgan" nusxadan ishga tushishi | Sinalgan |
| Haqiqiy `tauri build` va oyna | **Bu muhitda sinalmagan** (crates.io, WebView yo'q) |

Electron kerak bo'lsa — [Electron](/docs/platforms/electron).
