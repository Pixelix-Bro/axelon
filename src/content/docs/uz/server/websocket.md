---
title: WebSocket
description: src/server/websocket.js — real vaqtli ulanishlar, xavfsizlik tekshiruvlari, brauzer tomoni va cheklovlar.
---

`src/server/websocket.js` fayli bo'lsa, Axelon `/ws` manzilida WebSocket qabul qiladi. `ws` paketi kerak: `npm i ws`.

```js title="src/server/websocket.js"
const clients = new Set()

export function connection(socket) {
  clients.add(socket)
  socket.send(JSON.stringify({ type: 'welcome', online: clients.size }))

  socket.on('message', data => {
    const text = String(data).slice(0, 1000)
    for (const client of clients) {
      if (client.readyState === client.OPEN) client.send(JSON.stringify({ type: 'message', text }))
    }
  })

  socket.on('close', () => clients.delete(socket))
}
```

Boshqa yo'l kerak bo'lsa: `export const path = '/realtime'`.

## Brauzer

```axl
<script>
import { state, onMount } from '@axelon/core'
const messages = state([])
const text = state('')
let ws

onMount(() => {
  ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`)
  ws.onmessage = e => { messages.value = [...messages.value, JSON.parse(e.data)] }
  return () => ws.close()
})

function send() {
  if (text.value.trim() === '') return
  ws.send(text.value)
  text.value = ''
}
</script>

<template>
  <ul><for each="m, i in messages.value" key="i"><li>{{ m.text ?? `Onlayn: ${m.online}` }}</li></for></ul>
  <form on:submit.prevent="send"><input bind:value="text.value" /><button>Yuborish</button></form>
</template>
```

## Avtomatik tekshiruvlar

| Tekshiruv | Natija |
|---|---|
| Host ruxsat etilganmi | Aks holda 403 |
| Origin **shu sayt**mi | Boshqa saytdan ulanish — 403 (Cross-Site WebSocket Hijacking himoyasi) |
| Xabar hajmi | Maksimal 1 MB |
| Server to'xtaganda | Barcha ulanishlar yopiladi |

## Foydalanuvchini aniqlash

`connection(socket, req)` ikkinchi argument sifatida HTTP so'rovni oladi — cookie'dan foydalanuvchini aniqlang va ruxsatsizlarni yoping:

```js
export function connection(socket, req) {
  const cookie = req.headers.cookie ?? ''
  if (!cookie.includes('__Host-sid=')) { socket.close(1008, 'login required'); return }
  // …
}
```

## Cheklovlar

- WebSocket uzoq ishlaydigan server talab qiladi (`axelon start`, Docker, VPS). **Vercel funksiyalarida ishlamaydi.**
- `clients` to'plami bitta jarayonda. Bir nechta server bo'lsa — Redis pub/sub kabi umumiy kanal kerak.
