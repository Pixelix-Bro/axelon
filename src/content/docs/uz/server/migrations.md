---
title: Migratsiyalar
description: axelon db migrate va db status — migrations/ papkasidagi SQL fayllar, tartib, tranzaksiya va checksum.
---

Baza sxemasidagi o'zgarishlar `migrations/` papkasida oddiy SQL fayllar sifatida saqlanadi va git bilan birga yuradi.

```text
migrations/
├─ 001_init.sql
├─ 002_add_users.sql
└─ 003_notes_index.sql
```

```sql title="migrations/002_add_users.sql"
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

## Buyruqlar

```bash
npx axelon db status    # qaysi fayllar qo'llangan, qaysilari kutmoqda
npx axelon db migrate   # kutayotganlarini qo'llaydi
```

`create-axelon` bilan yaratilgan loyihada: `npm run db:migrate`, `npm run db:status`.

## Qanday ishlaydi

1. `DATABASE_URL` `.env` dan o'qiladi va drayver tanlanadi: SQLite, PostgreSQL (`pg`) yoki MySQL (`mysql2`).
2. Bazada `axelon_migrations` jadvali yaratiladi.
3. Fayllar **nom tartibida** qo'llanadi, har biri **alohida tranzaksiyada**: xato bo'lsa — shu fayl to'liq bekor qilinadi.
4. Har bir qo'llangan fayl nomi va SHA-256 checksum'i yoziladi.

## Qoidalar

| Qoida | Nima uchun |
|---|---|
| Qo'llangan faylni **tahrirlamang** | Checksum mos kelmaydi → `db status` ogohlantiradi va buyruq 1 kod bilan tugaydi |
| O'zgarish — yangi fayl: `004_….sql` | Har bir muhitda bir xil tartib |
| Nomlar raqam bilan boshlansin (`001_`) | Tartib aniq |
| Deploy'dan oldin `db migrate` | Kod yangi sxemani kutadi |

## Holat

SQLite yo'li to'liq sinalgan. PostgreSQL va MySQL drayverlari yozilgan, lekin jonli bazada avtomatik testdan o'tmagan — productiondan oldin o'z muhitingizda sinab ko'ring. MongoDB uchun SQL migratsiya yo'q.
