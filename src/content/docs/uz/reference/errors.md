---
title: Xato kodlari
description: Axelon kompilyatori, runtime, router, kesh va serverning barcha 57 ta xato va ogohlantirish kodi — ma'nosi va tuzatish yo'li.
---

Har bir xato barqaror kod bilan keladi: `AXL…` — kompilyatsiya (fayl, qator va ustun bilan), `AXR…` — ishlash vaqti, `AXRT…` — marshrutlar, `AXCA…` — kesh, `AXSV…` — HTTP server, `AXCL…` — CLI.

```text
src/routes/page.axl:12:5 error AXL2102: Unknown identifier in template
    {{ cuont.value }}
       ^^^^^
  help: Declare or import the binding in <script>.
```

Bu sahifa `@axelon/shared` dagi registrdan avtomatik yaratiladi, shuning uchun kod bilan doim bir xil. Nom va maslahatlar terminalda chiqadigan inglizcha matn bilan bir xil qoldirilgan — ko'rgan xabaringizni shu yerdan qidirish oson bo'lsin.

## AXL1… — Fayl tuzilishi va template parser

| Kod | Daraja | Nomi | Tuzatish |
|---|---|---|---|
| `AXL1001` | error | Unexpected text outside a section | Only &lt;script>, &lt;template>, &lt;style> and &lt;config> may appear at the top level. |
| `AXL1002` | error | Unclosed section | Add the matching closing tag for this section. |
| `AXL1003` | error | Duplicate section | Each section may appear at most once per component. |
| `AXL1004` | error | Unknown section | Use &lt;script>, &lt;template>, &lt;style> or &lt;config>. |
| `AXL1101` | error | Mismatched closing tag | Close elements in the reverse order they were opened. |
| `AXL1102` | error | Unclosed element | Add the closing tag or use a self-closing tag (&lt;x />). |
| `AXL1103` | error | Unclosed interpolation | Close the interpolation with }}. |
| `AXL1104` | error | Malformed attribute | Attributes are written name="value". |
| `AXL1105` | error | Forbidden element in template | &lt;script> and &lt;style> are not allowed inside &lt;template>; use the top-level sections. |
| `AXL1106` | error | Template nesting too deep | Split the template into components. |
| `AXL1201` | error | Duplicate attribute | Remove the repeated attribute. |

## AXL2… — Ifodalar, skript va komponentlar

| Kod | Daraja | Nomi | Tuzatish |
|---|---|---|---|
| `AXL2101` | error | Unsupported template expression | Templates accept expressions only. Move statements, assignments and functions into &lt;script>. |
| `AXL2102` | error | Unknown identifier in template | Declare or import the binding in &lt;script>. |
| `AXL2103` | error | Invalid event handler | Use a function name (on:click="save") or a call (on:click="remove(item.id)"). |
| `AXL2104` | error | Unknown component | Import the component in &lt;script>: import Card from "./Card.axl". |
| `AXL2105` | error | Expression syntax error | Fix the JavaScript expression syntax. |
| `AXL2201` | error | Script syntax error | Fix the JavaScript/TypeScript syntax in &lt;script>. |
| `AXL2204` | warning | Destructured props lose reactivity | Read props as props.name inside functions or templates. |
| `AXL2401` | error | Top-level await in component setup | Use resource() for async data; setup runs synchronously. |

## AXL3… — Direktivalar va ro‘yxatlar

| Kod | Daraja | Nomi | Tuzatish |
|---|---|---|---|
| `AXL3001` | error | Conflicting directives | Do not combine :x and bind:x on the same element. |
| `AXL3002` | error | bind: target is not writable | Bind to a writable member path such as email.value. |
| `AXL3003` | error | Invalid directive placement | See the .axl syntax reference for where this directive is allowed. |
| `AXL3101` | error | Missing key on &lt;for> | Add key="item.id" (stable, unique) or mark the list unkeyed explicitly. |
| `AXL3102` | error | Malformed &lt;for each> | Write each="item in items" or each="item, index in items". |
| `AXL3103` | error | Missing condition on &lt;if> | Write &lt;if condition="expression">. |
| `AXL3104` | error | &lt;else> must be the last child of &lt;if> | Move &lt;else> to the end of its &lt;if>. |
| `AXL3105` | error | Misplaced &lt;else-if>/&lt;else> | &lt;else-if> and &lt;else> must be direct children of &lt;if>, and &lt;else> must be last. |
| `AXL3106` | error | Malformed &lt;await> | Write &lt;await resource="r">&lt;pending>…&lt;/pending>&lt;then let:value>…&lt;/then>&lt;catch let:error>…&lt;/catch>&lt;/await>. |
| `AXL3201` | error | Invalid ref | ref must name a binding created with ref() in &lt;script>. |
| `AXL3301` | error | unsafe:html element must be empty | Remove the children of an element that uses unsafe:html. |

## AXL4… — Stillar

| Kod | Daraja | Nomi | Tuzatish |
|---|---|---|---|
| `AXL4001` | error | CSS syntax error | Check braces, strings and comments in &lt;style>. |

## AXL5… — Konfiguratsiya va resurslar

| Kod | Daraja | Nomi | Tuzatish |
|---|---|---|---|
| `AXL5001` | error | Invalid &lt;config> JSON | &lt;config> must contain a static JSON object. |
| `AXL5002` | error | Unknown &lt;config> key | Allowed keys: name, render, title, description, image, robots, noindex, sitemap, inheritAttrs, cache, hydrate. |

## AXL6… — Qulaylik va SEO ogohlantirishlari

| Kod | Daraja | Nomi | Tuzatish |
|---|---|---|---|
| `AXL6001` | warning | Image without alt text | Add alt="description" (or alt="" for decorative images). Required for accessibility and image SEO. |
| `AXL6002` | warning | target="_blank" without rel | Add rel="noopener noreferrer" to links that open a new tab. |
| `AXL6003` | warning | Document-level tag in a component | Use useHead() or &lt;config> (title, description) instead of &lt;html>, &lt;head>, &lt;body>, &lt;title> or &lt;meta>. |

## AXRT… — Marshrutlash

| Kod | Daraja | Nomi | Tuzatish |
|---|---|---|---|
| `AXRT0101` | error | Ambiguous routes | Two routes match exactly the same URLs. Rename or remove one. |
| `AXRT0102` | error | Invalid route pattern | Check the route file name or pattern syntax. |
| `AXRT0103` | error | Two layouts in one folder | Keep either _layout.axl or layout.axl in a folder, not both. |

## AXR… — Runtime (brauzer va server)

| Kod | Daraja | Nomi | Tuzatish |
|---|---|---|---|
| `AXR0101` | warning | Object interpolated as text | Interpolate a specific field or format the object explicitly. |
| `AXR0102` | error | Promise interpolated as text | Use resource() and interpolate resource.value. |
| `AXR0201` | warning | Undeclared event emitted | Declare the event or check its name. |
| `AXR0202` | error | Props are read-only | Emit an event and let the parent update the value. |
| `AXR0301` | error | Value cannot be serialized | Only JSON-like data, Date, BigInt, Map, Set and undefined cross the server/client boundary. |
| `AXR0302` | error | Serialized payload too large | Reduce data sent to the client or raise maxBytes deliberately. |
| `AXR0401` | error | Cycle in computed values | A computed value depends on itself. |
| `AXR0402` | error | Runaway effect loop | An effect keeps writing a value it depends on. |
| `AXR0403` | error | Write inside computed | Computed functions must be pure. |
| `AXR0501` | error | Missing context value | Call provide(token, value) in an ancestor or pass a fallback to inject(). |
| `AXR0601` | error | Hook called outside component setup | Call lifecycle and use* hooks synchronously in &lt;script> setup. |
| `AXR0602` | error | Browser-only API used on the server | Move the code into onMount() or guard it with usePlatform(). |
| `AXR0701` | error | Duplicate key in &lt;for> | Keys must be unique within one list. |
| `AXR0901` | warning | Hydration mismatch | Server HTML differs from the client render; avoid Date.now()/Math.random()/browser-only values in templates (use onMount). |
| `AXR0801` | error | Response already sent | A handler may produce one response only. |

## AXCA… — Kesh

| Kod | Daraja | Nomi | Tuzatish |
|---|---|---|---|
| `AXCA0101` | error | Cache scope required | Pass scope (tenant/user) for private data, or scope: "public" deliberately. |

## AXSV… — HTTP server

| Kod | Daraja | Nomi | Tuzatish |
|---|---|---|---|
| `AXSV0101` | error | Payload too large | The request body exceeded the configured limit. |

## AXCL… — CLI va konfiguratsiya fayli

| Kod | Daraja | Nomi | Tuzatish |
|---|---|---|---|
| `AXCL0101` | error | Invalid project configuration | Fix axelon.config.* (mjs, js, ts or json): every problem is listed with the key it belongs to. |
