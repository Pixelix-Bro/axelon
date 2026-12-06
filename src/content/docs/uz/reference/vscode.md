---
title: VS Code kengaytmasi
description: .axl uchun sintaksis, xatolar, avtomatik to'ldirish, formatlash, ikonkalar va buyruqlar.
---

**Axelon for VS Code** kengaytmasi `.axl` fayllarni to'liq qo'llab-quvvatlaydi. `create-axelon` loyihasi ochilganda VS Code uni tavsiya qiladi (`.vscode/extensions.json`).

O'rnatish (marketplace'ga chiqmaguncha): repo'dagi `editors/vscode/axelon-<versiya>.vsix` → VS Code → Extensions → `…` → **Install from VSIX**.

## Imkoniyatlar

| | |
|---|---|
| Sintaksis | `<script>`, `<template>`, `<style>`, `<config>`; template ichidagi ifodalar va direktivalar ranglanadi |
| Xatolar | Kompilyator xatolari yozish paytida, aniq qator va ustun bilan (`AXL…` kodlari) |
| IntelliSense | `<script>` va template'dagi JS/TS: turlar, avtomatik to'ldirish, hover, "ta'rifga o'tish" |
| Template | Komponent nomlari, props, direktivalar (`on:`, `bind:`, `class:`), ichki komponentlar, klasslar |
| Formatlash | `axelon format` bilan bir xil formatter (Format Document) |
| Ikonkalar | `.axl` fayllar va `routes`, `api`, `public` kabi papkalar uchun ikonka mavzusi (bir marta taklif qilinadi) |
| Holat paneli | Pastki qatorda Axelon kompilyatori holati |

Kengaytma loyihadagi `@axelon/compiler` ni ishlatadi; topilmasa — o'zi bilan kelgan nusxasini.

## Buyruqlar (Ctrl/Cmd+Shift+P)

| Buyruq | |
|---|---|
| Axelon: Show compiled output | `.axl` qanday JS'ga aylanganini ko'rish |
| Axelon: Restart language service | Turlarni qayta yuklash |
| Axelon: Use Axelon file icons | Ikonka mavzusini yoqish |
| Axelon: Show IntelliSense log | Muammolarni tekshirish |

## Sozlama

| | Default |
|---|---|
| `axelon.diagnostics.enable` | `true` |

## Formatlashni saqlashda

```json title=".vscode/settings.json"
{
  "[axelon]": { "editor.formatOnSave": true }
}
```
