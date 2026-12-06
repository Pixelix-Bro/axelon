---
title: Statik hosting
description: axelon export natijasini GitHub Pages, Netlify, Cloudflare Pages, S3 yoki Nginx'ga joylash.
---

Server kodi bo'lmagan sayt (landing, blog, hujjatlar) uchun eng arzon va tez yo'l — statik fayllar. Bu sayt ham shunday ishlashi mumkin.

```bash
npm run build
npx axelon export dist
```

Nima eksport bo'ladi va nima bo'lmaydi — [Statik eksport](/docs/rendering/static-export).

## Netlify / Cloudflare Pages

| Sozlama | Qiymat |
|---|---|
| Build command | `npm run build && npx axelon export dist` |
| Output directory | `dist` |
| Node versiyasi | 22 |

## GitHub Pages

```yaml title=".github/workflows/pages.yml"
name: pages
on: { push: { branches: [main] } }
permissions: { contents: read, pages: write, id-token: write }
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: github-pages
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci && npm run build && npx axelon export dist
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
      - uses: actions/deploy-pages@v4
```

Sayt `user.github.io/repo/` kabi ichki yo'lda bo'lsa, havolalar `/` dan boshlangani uchun o'z domeningiz (custom domain) bilan ishlatish tavsiya etiladi.

## Nginx

```nginx
server {
  listen 80;
  server_name kulol.uz;
  root /srv/kulol/dist;
  location / { try_files $uri $uri/index.html =404; }
  location /__axelon/client/assets/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
  error_page 404 /404.html;
}
```

## Tekshirish

```bash
npx serve dist        # yoki: python3 -m http.server -d dist
```

Sahifalar orasida o'tish, oldindan yuklash va hydration server'siz ishlaydi — ma'lumot `__axelon/data/*.json` fayllaridan olinadi.
