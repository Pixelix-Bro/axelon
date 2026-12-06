---
title: Docker
description: Generatsiya qilingan Dockerfile — ikki bosqichli build, foydalanuvchi huquqlari, SQLite hajmi, muhit va healthcheck.
---

`create-axelon … --features docker` tayyor `Dockerfile` va `.dockerignore` yaratadi:

```dockerfile title="Dockerfile"
# syntax=docker/dockerfile:1
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json pnpm-lock.yaml* yarn.lock* bun.lockb* ./
RUN npm ci
COPY . .
RUN npx axelon build

FROM node:22-alpine
ENV NODE_ENV=production PORT=3000
WORKDIR /app
COPY --from=build --chown=node:node /app /app
RUN mkdir -p /app/data && chown node:node /app/data
VOLUME ["/app/data"]
USER node
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
CMD ["npx", "axelon", "start", "--host"]
```

(`data/` qatorlari faqat SQLite tanlanganda; video yoqilsa `apk add ffmpeg` qo'shiladi.)

## Ishga tushirish

```bash
docker build -t kulol .
docker run -d --name kulol -p 3000:3000 \
  --env-file .env.production \
  -v kulol-data:/app/data \
  kulol
```

## Muhim nuqtalar

| | |
|---|---|
| `.env` image'ga kirmaydi | `.dockerignore` da — maxfiy kalitlar `--env-file` / `-e` bilan |
| `USER node` | Server root huquqisiz ishlaydi; fayllar shu foydalanuvchiga tegishli |
| `-v …:/app/data` | SQLite fayli konteyner o'chirilganda yo'qolmaydi |
| `HEALTHCHECK` | `/api/health` (API bo'lsa) yoki bosh sahifa |
| `--host` | Konteyner tashqarisidan ulanish uchun `0.0.0.0` |

Proksi ortida bo'lsa — config'da `trustProxy: true` ([Node server](/docs/deploy/node)).

## Holat

Dockerfile tarkibi avtomatik testda tekshiriladi (egalik, SQLite papkasi, `.env` chiqarib tashlanishi), lekin bu muhitda Docker yo'qligi sababli image haqiqatan build qilinmagan. Birinchi marta `docker build` va `docker run` dan keyin `/api/health` ni tekshiring.
