---
title: Atamalar lug'ati
description: Hujjatlarda uchraydigan atamalarning qisqa izohi — SSR, hydration, signal, orol, slot va boshqalar.
---

| Atama | Ma'nosi |
|---|---|
| **`.axl` fayl** | Axelon komponenti: `<script>`, `<template>`, `<style>`, `<config>` bo'limlari |
| **Komponent** | Qayta ishlatiladigan UI bo'lagi; props oladi, hodisa chiqaradi |
| **Props** | Ota komponentdan bolaga beriladigan qiymatlar |
| **Slot** | Ota komponent bolaning ichiga kontent qo'yadigan joy |
| **Signal / state** | Qiymati o'zgarganda unga bog'liq joylarni yangilaydigan reaktiv quti |
| **Computed** | Boshqa signallardan hisoblanadigan, keshlangan qiymat |
| **Effekt** | Signal o'zgarganda bajariladigan yon ta'sir |
| **Resource** | Asinxron ma'lumot uchun reaktiv quti (holat, xato, natija) |
| **SSR** | Server-side rendering — HTML har so'rovda serverda tayyorlanadi |
| **SSG** | Static site generation — HTML build vaqtida bir marta tayyorlanadi |
| **CSR** | Client-side rendering — HTML brauzerda chiziladi |
| **Hydration** | Server HTML'ini brauzerda qayta ishlatib, hodisa va reaktivlikni ulash |
| **Mismatch** | Server va brauzer turli HTML chizgan holat (`AXR0901`) |
| **Orol (island)** | Statik sahifa ichida mustaqil jonlanadigan komponent |
| **Layout** | Bir guruh sahifani o'rab turuvchi komponent (`_layout.axl`) |
| **Marshrut (route)** | URL ↔ sahifa moslashuvi; `src/routes` papkasidan |
| **Dinamik segment** | URL'ning o'zgaruvchan qismi: `[slug]` |
| **`load()`** | Sahifa uchun serverda ma'lumot yuklovchi funksiya |
| **API marshrut** | `src/api` dagi HTTP endpoint |
| **Middleware** | Har bir so'rovda handler'dan oldin ishlaydigan funksiya |
| **Context (`ctx`)** | Server so'rovi va javobi obyekti |
| **Prefetch** | Havola bosilishidan oldin keyingi sahifani yuklab qo'yish |
| **CSRF** | Boshqa saytdan foydalanuvchi nomidan so'rov yuborish hujumi |
| **CSP** | Brauzerga qaysi manbalarga ruxsat borligini aytuvchi sarlavha |
| **Nonce** | Har so'rovda yangi bo'lgan, skriptga ruxsat beruvchi tasodifiy qiymat |
| **Scoped CSS** | Faqat bitta komponentga ta'sir qiluvchi stillar |
| **Hash'li fayl** | Nomida mazmun hash'i bor fayl — abadiy keshlanadi |
| **Sidecar** | Desktop ilova ichida yonma-yon ishlaydigan Node server |
| **PULSE** | Axelon HTTP mijozi (`@axelon/pulse`) |
