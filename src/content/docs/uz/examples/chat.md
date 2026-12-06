---
title: "Misol: real vaqtli chat"
description: WebSocket server va brauzer — ism, xabarlar tarixi, onlayn soni, qayta ulanish va xavfsiz o'lchamlar.
---

`ws` paketi kerak: `npm i ws`. Vercel funksiyalarida WebSocket ishlamaydi — `axelon start`, Docker yoki VPS.

## Server

```js title="src/server/websocket.js"
const clients = new Set()
const history = []

function broadcast(message) {
  const data = JSON.stringify(message)
  for (const c of clients) if (c.readyState === c.OPEN) c.send(data)
}

export function connection(socket) {
  clients.add(socket)
  socket.send(JSON.stringify({ type: 'history', messages: history }))
  broadcast({ type: 'online', count: clients.size })

  socket.on('message', raw => {
    let msg
    try { msg = JSON.parse(String(raw)) } catch { return }
    const name = String(msg.name ?? '').trim().slice(0, 30) || 'Mehmon'
    const text = String(msg.text ?? '').trim().slice(0, 500)
    if (text === '') return
    const entry = { id: Date.now() + Math.random(), name, text, at: new Date().toISOString() }
    history.push(entry)
    if (history.length > 50) history.shift()
    broadcast({ type: 'message', message: entry })
  })

  socket.on('close', () => {
    clients.delete(socket)
    broadcast({ type: 'online', count: clients.size })
  })
}
```

## Sahifa

```axl title="src/routes/chat/page.axl"
<script>
import { state, ref, onMount, tick } from '@axelon/core'

const messages = state([])
const online = state(0)
const name = state('')
const text = state('')
const connected = state(false)
const list = ref()
let ws
let retry = 0
let stopped = false

async function scrollDown() {
  await tick()
  list.value?.lastElementChild?.scrollIntoView({ block: 'end' })
}

function connect() {
  ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`)
  ws.onopen = () => { connected.value = true; retry = 0 }
  ws.onmessage = e => {
    const m = JSON.parse(e.data)
    if (m.type === 'history') messages.value = m.messages
    if (m.type === 'message') messages.value = [...messages.value, m.message].slice(-200)
    if (m.type === 'online') online.value = m.count
    scrollDown()
  }
  ws.onclose = () => {
    connected.value = false
    if (!stopped) setTimeout(connect, Math.min(10_000, 500 * 2 ** retry++)) // 0.5 s, 1 s, 2 s … 10 s
  }
}

onMount(() => {
  try { name.value = localStorage.getItem('chat-name') ?? '' } catch { /* yopiq rejim */ }
  connect()
  return () => { stopped = true; ws?.close() }
})

function send() {
  if (!connected.value || text.value.trim() === '') return
  try { localStorage.setItem('chat-name', name.value) } catch { /* yopiq rejim */ }
  ws.send(JSON.stringify({ name: name.value, text: text.value }))
  text.value = ''
}
</script>

<config>
{ "title": "Chat" }
</config>

<template>
  <section class="chat">
    <header>
      <h1>Chat</h1>
      <span class="dot" class:live="connected.value"></span>
      <span>{{ connected.value ? `${online.value} kishi onlayn` : 'Ulanmoqda…' }}</span>
    </header>
    <ol ref="list" class="messages" aria-live="polite">
      <for each="m in messages.value" key="m.id">
        <li><b>{{ m.name }}</b> <time>{{ m.at.slice(11, 16) }}</time><p>{{ m.text }}</p></li>
        <empty><li class="empty">Birinchi bo'lib yozing</li></empty>
      </for>
    </ol>
    <form on:submit.prevent="send">
      <input bind:value="name.value" placeholder="Ism" maxlength="30" class="name" aria-label="Ism" />
      <input bind:value="text.value" placeholder="Xabar…" maxlength="500" aria-label="Xabar" />
      <button :disabled="!connected.value">Yuborish</button>
    </form>
  </section>
</template>

<style scoped>
.chat { max-width: 40rem; margin: 2rem auto; display: grid; gap: 1rem; }
header { display: flex; align-items: center; gap: .6rem; }
.dot { width: 10px; height: 10px; border-radius: 50%; background: #71717a; }
.dot.live { background: #ff2d20; box-shadow: 0 0 12px #ff2d20; }
.messages { height: 60vh; overflow-y: auto; list-style: none; padding: 1rem; border-radius: 18px; background: rgba(255, 255, 255, .03); border: 1px solid rgba(255, 255, 255, .08); }
time { opacity: .5; font-size: .8rem; }
form { display: flex; gap: .5rem; }
form input:not(.name) { flex: 1; }
.name { width: 8rem; }
</style>
```

**Xavfsizlik:** matn `{{ }}` bilan chiqariladi — HTML sifatida emas, shuning uchun XSS yo'q. Server har bir maydon uzunligini cheklaydi, noto'g'ri JSON'ni tashlab yuboradi; boshqa saytdan WebSocket ulanishi Axelon tomonidan 403 bilan rad etiladi. Tarix xotirada — server qayta ishga tushsa, tozalanadi.
