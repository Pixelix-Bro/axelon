---
title: "@axelon/core API"
description: Komponentlarda ishlatiladigan barcha funksiyalar — reaktivlik, hayot sikli, kontekst, head, navigatsiya, i18n — qisqa ma'lumotnoma.
---

```js
import { state, computed, onMount, navigate } from '@axelon/core'
```

## Reaktivlik

| Funksiya | Qaytaradi | Batafsil |
|---|---|---|
| `state(qiymat, { equals? })` | `{ value, peek() }` | [state](/docs/reactivity/state) |
| `computed(fn)` | `{ value }` (faqat o'qish) | [computed](/docs/reactivity/computed) |
| `effect(fn, { flush? })` | to'xtatish funksiyasi | [effect](/docs/reactivity/effects) |
| `watch(manba, cb, { immediate?, once?, flush? })` | to'xtatish funksiyasi | [watch](/docs/reactivity/watch) |
| `resource(loader, { key?, initial? })` | `{ value, status, pending, error, settled, refresh(), mutate() }` | [resource](/docs/reactivity/resource) |
| `batch(fn)` | `fn` natijasi | [Ilg'or](/docs/reactivity/advanced) |
| `untracked(fn)` | `fn` natijasi | |
| `tick()` | `Promise` — DOM yangilangach | |
| `flushEffects()` | — | asosan testlar |
| `createScope()` / `getCurrentScope()` | `{ run(fn), dispose() }` | |
| `onCleanup(fn)` | — | joriy effekt/scope tozalanganda |
| `isSignal(x)` | boolean | |
| `ref()` | `{ value }` — DOM element yoki komponent | [ref](/docs/syntax/refs) |

## Komponent

| Funksiya | |
|---|---|
| `defineProps(defaults)` | Props; JS'da nomlar defaults obyektidan (`undefined` — defaultsiz) |
| `defineEmits()` | `emit(nom, ...args)` |
| `onInit(fn)` | Setup'dan keyin (serverda ham) |
| `onMount(fn)` | DOM'ga qo'shilgach (faqat brauzer); funksiya qaytarsa — tozalash |
| `onUpdate(fn)` | Komponent DOM'i yangilangach |
| `onDestroy(fn)` | Yo'q qilinishdan oldin |
| `onError(fn)` | Bolalar xatosi; `true` qaytarsa — ushlandi |
| `useId(prefix?)` | Server va brauzerda bir xil noyob ID |
| `usePlatform()` | `'web' \| 'server' \| …` |
| `defineComponent(def)` | Qo'lda komponent (kamdan-kam) |

## Kontekst

| | |
|---|---|
| `createToken(nom)` | Kontekst kaliti |
| `provide(token, qiymat)` | Bolalarga berish (faqat setup ichida, aks holda `AXR0601`) |
| `inject(token, default?)` | Ota-bobolardan olish (topilmasa va default yo'q — `AXR0501`) |

## Head, navigatsiya, til

| | |
|---|---|
| `useHead(obj \| () => obj)` | [Head](/docs/rendering/head) |
| `navigate(url, { replace? })` | [Navigatsiya](/docs/routing/navigation) — faqat brauzerda |
| `useLocale()` | Joriy til |
| `translate(lug'at, til, kalit, parametrlar)` · `t` | [i18n](/docs/routing/i18n) |

## Ichki komponentlar (import shart emas)

`<Image>`, `<Video>` — [Rasmlar](/docs/media/image), [Video](/docs/media/video). `@axelon/video` bilan: `<VideoPlayer>`, `<VideoStudio>`.

## TypeScript turlari

`State`, `Computed`, `ReadonlySignal`, `Resource`, `ResourceStatus`, `Token`, `EffectContext`, `WatchOptions`, `Dispose`, `Scope`, `HeadInput`, `NavigateOptions`, `Messages`, `ComponentDef`, `ComponentConfig`, `SetupContext`, `Platform`.
