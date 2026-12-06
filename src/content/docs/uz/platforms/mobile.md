---
title: Mobil ilova (Capacitor)
description: Android va iOS ilovasi — Capacitor bilan eksport, sinxronlash, navigatsiya, serverga ulanish va holat.
---

Axelon mobil ilovalari **Capacitor** bilan quriladi: sayt statik eksport qilinadi va native qobiq ichida ochiladi.

```bash
npm create axelon@latest my-app -- --type mobile --platforms android,ios
cd my-app
npx cap add android        # bir marta
npm run android            # eksport → cap sync → Android Studio
```

| Buyruq | |
|---|---|
| `npm run mobile:sync` | `axelon export dist --app && cap sync` |
| `npm run android` / `npm run ios` | Sinxronlash va Android Studio / Xcode'ni ochish |

Talablar: Android Studio (Android), Mac'da Xcode (iOS) — yoki `.github/workflows/mobile.yml` bilan bulutda.

## Ilova ichida nima ishlaydi

- Barcha sahifalar oldindan render qilingan, navigatsiya ma'lumoti fayllardan (`__axelon/data/*.json`).
- Capacitor har qanday kengaytmasiz yo'lga `index.html` qaytaradi — Axelon buni hisobga oladi: ichki sahifada qayta yuklansa ham to'g'ri sahifa chiqadi.
- `<Image>` uchun kerakli o'lchamlar oldindan yaratiladi.

## Server kerak bo'lsa

Login, baza, API — ilova ichida emas, **deploy qilingan saytingizda** ishlaydi. Ilova `fetch('/api/…')` ni avtomatik o'sha serverga yo'naltiradi — [Ilova ↔ server](/docs/platforms/app-server).

## Holat

Eksport va Capacitor'ning fayl qidirish qoidalarini taqlid qiluvchi server bilan navigatsiya avtomatik sinalgan. Android SDK / Xcode bilan haqiqiy build va haqiqiy telefonlar **bu muhitda sinalmagan**.
