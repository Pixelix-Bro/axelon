---
title: Marshrut guruhlari
description: (nom) papkalari — URL'ni o'zgartirmasdan sahifalarni guruhlash va har bir guruhga alohida layout berish.
---

Qavs ichidagi papka nomi URL'ga **kirmaydi**. U sahifalarni tartiblash va guruhga alohida [layout](/docs/routing/layouts) berish uchun.

```text
src/routes/
├─ (marketing)/
│  ├─ _layout.axl          ← katta header, footer
│  ├─ page.axl             → /
│  └─ pricing/page.axl     → /pricing
└─ (app)/
   ├─ _layout.axl          ← sidebar, foydalanuvchi menyusi
   ├─ dashboard/page.axl   → /dashboard
   └─ settings/page.axl    → /settings
```

`/pricing` va `/dashboard` — bir darajadagi URL'lar, lekin turli layoutlar bilan.

## Qachon kerak

| Vaziyat | Guruh |
|---|---|
| Marketing sahifalari va ilova turli ko'rinishda | `(marketing)` + `(app)` |
| Login/ro'yxatdan o'tish sahifalari menyusiz | `(auth)/login`, `(auth)/register` |
| Kodni jamoalar bo'yicha bo'lish | `(billing)`, `(admin)` |

## Ehtiyot bo'ling

Ikki guruhda bir xil URL hosil bo'lsa (`(a)/about/page.axl` va `(b)/about/page.axl`) — build xatosi `AXRT0101`.
