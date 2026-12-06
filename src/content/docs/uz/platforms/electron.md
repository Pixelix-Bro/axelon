---
title: Electron
description: Tauri o'rniga Electron qobig'i — qachon tanlash, buyruqlar, ichki server va holat.
---

```bash
npm create axelon@latest my-app -- --type desktop --desktop-runtime electron
```

## Tauri yoki Electron

| | Tauri (default) | Electron |
|---|---|---|
| O'rnatuvchi hajmi | Kichik (tizim WebView'i) | Katta (Chromium ichida) |
| Render dvigateli | OS'ga qarab farq qiladi (WebView2 / WebKit) | Hamma joyda bir xil Chromium |
| Talablar | Rust toolchain | Faqat Node |
| Node API ilova ichida | Sidecar server orqali | Asosiy jarayonda |

Hamma OS'da piksel-piksel bir xil ko'rinish yoki Chromium'ga xos API kerak bo'lsa — Electron.

## Buyruqlar

| Buyruq | |
|---|---|
| `npm run desktop` | Oynani ochish (Axelon serveri ichida ishlaydi) |
| `npm run desktop:pack` | `electron-builder` bilan o'rnatuvchilar — `release/` (macOS uchun Mac kerak) |

Kirish nuqtasi: `desktop/main.js` — bitta oyna, ichki server, tashqi havolalar tizim brauzerida ochiladi.

## Holat

Ichki server Electron'siz sinalgan. Electron'ning o'zi va `electron-builder` bu muhitda ishga tushirilmagan.
