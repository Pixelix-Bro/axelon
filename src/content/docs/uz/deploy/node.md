---
title: Node server (VPS)
description: axelon build va axelon start — o'z serveringizda ishga tushirish, PORT, --host, systemd, Nginx va to'xtash.
---

![](/docs-img/deploy-targets.svg "Bitta build — bir nechta joylashtirish yo'li")

Eng to'liq variant: barcha imkoniyatlar (API, WebSocket, fon vazifalari, SQLite, video) ishlaydi.

```bash
npm ci
npm run build          # axelon build → .axelon/
NODE_ENV=production PORT=3000 npx axelon start --host
```

| Parametr | Ma'nosi |
|---|---|
| `PORT` (muhit) yoki `--port N` | Port (default 3000) |
| `--host` | Tarmoqqa ochish (`0.0.0.0`). Usiz — faqat `localhost` |
| `--host 10.0.0.5` | Aniq interfeys |

`--port` berilmasa va 3000 band bo'lsa — keyingi bo'sh port tanlanadi; `--port` aniq berilsa — xato.

## Productiondan oldin

| | |
|---|---|
| `AXELON_SECRET` | Server kodi undan foydalansa, majburiy — aks holda server ishga tushmaydi |
| `siteUrl` | Config'da haqiqiy domen (kanonik URL, sitemap, Host tekshiruvi) |
| `DATABASE_URL` | Baza bo'lsa |
| `npm run db:migrate` | Sxema o'zgargan bo'lsa |

## systemd

```ini title="/etc/systemd/system/kulol.service"
[Unit]
Description=Kulol (Axelon)
After=network.target

[Service]
WorkingDirectory=/srv/kulol
EnvironmentFile=/srv/kulol/.env.production
Environment=NODE_ENV=production PORT=3000
ExecStart=/usr/bin/npx axelon start
Restart=always
User=www-data

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable --now kulol
journalctl -u kulol -f
```

`SIGTERM` yoki `SIGINT` olganda server yangi ulanishlarni qabul qilishni to'xtatadi, fon vazifalarini to'xtatib ularni kutadi, WebSocket'larni yopadi va chiqadi.

## Nginx (HTTPS)

```nginx
server {
  listen 443 ssl http2;
  server_name kulol.uz;
  # ssl_certificate … (certbot)

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;     # WebSocket
    proxy_set_header Connection "upgrade";
  }
}
```

Config'da `trustProxy: true` qiling — shunda `ctx.ip` haqiqiy mijoz IP'si bo'ladi, rate limit to'g'ri ishlaydi va HTTPS aniqlanadi (HSTS).

## Bir nechta jarayon

Ko'p yadroli serverda bir nechta nusxa ishga tushirib, Nginx bilan taqsimlash mumkin. Unda sessiya, rate limit va keshni [Redis](/docs/server/sessions) ga o'tkazing; fon vazifalari har bir nusxada ishlashini hisobga oling.
