---
title: Plaginlar
description: axelon.config.mjs dagi plugins — server(app), transformHtml va buildEnd hook'lari bilan Axelon'ni kengaytirish.
---

Plagin — `name` va bir nechta hook'dan iborat oddiy obyekt. U config'dagi `plugins` massiviga qo'shiladi.

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'

const healthPlugin = {
  name: 'health',
  server(app, { dev }) {
    app.get('/healthz', ctx => ctx.json({ ok: true, dev }))
  },
}

const analytics = {
  name: 'analytics',
  transformHtml: html => html.replace('</head>', '<script defer src="/analytics.js"></script></head>'),
}

export default defineConfig({
  plugins: [healthPlugin, analytics],
})
```

## Hook'lar

| Hook | Qachon | Nimaga |
|---|---|---|
| `server(app, { config, dev })` | Server ishga tushganda bir marta | Middleware (`app.use`) va marshrutlar (`app.get`, `app.post`…) |
| `transformHtml(html, { path })` | Har bir server-render, oldindan render va eksport qilingan sahifada | `<head>` ga teg qo'shish, HTML'ni o'zgartirish |
| `buildEnd({ config, outDir })` | Muvaffaqiyatli production build'dan keyin | Fayl ko'chirish, manifest yozish, bildirishnoma |

## Tartib

Plagin middleware'lari Axelon'ning himoya qatlamidan (Host, CSRF) **keyin**, rate limit va sizning `src/server/middleware.js` dan **oldin** ishlaydi ([Middleware](/docs/server/middleware)).

## Paket sifatida

```js title="axelon-plugin-robots-extra/index.js"
export default function robotsExtra(options = {}) {
  return {
    name: 'robots-extra',
    server(app) {
      app.get('/.well-known/security.txt', ctx => ctx.text(`Contact: ${options.contact ?? 'mailto:security@example.com'}\n`))
    },
  }
}
```

```js title="axelon.config.mjs"
import { defineConfig } from '@axelon/cli/config'
import robotsExtra from 'axelon-plugin-robots-extra'

export default defineConfig({ plugins: [robotsExtra({ contact: 'mailto:sec@kulol.uz' })] })
```

## Tayyor plaginlar

`@axelon/video/server` dagi video API plagini aynan shu interfeys bilan ulanadi ([Video Engine](/docs/media/video-engine)).

`transformHtml` bilan tashqi skript qo'shsangiz, [CSP](/docs/server/csp) uni ruxsat etishini tekshiring: o'z domeningizdagi fayl — ha, boshqa domendagi — yo'q.
