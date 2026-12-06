---
title: Bo'sh joylar va izohlar
description: Template'da probellar, qator tashlashlar, <pre> va <textarea>, HTML izohlari qanday ishlaydi.
---

## Qoidalar

Axelon template'dagi bo'sh joylarni HTML kabi, lekin ixchamroq qayta ishlaydi:

| Holat | Natija |
|---|---|
| Faqat chekinish va yangi qatordan iborat matn | **Olib tashlanadi** |
| Ketma-ket bir nechta probel / qator tashlash | **Bitta probel** bo'ladi |
| `<pre>` va `<textarea>` ichida | **Aynan saqlanadi** |
| `{{ }}` qiymatidagi bo'sh joylar | O'zgarishsiz chiqadi (CSS `white-space` ga bog'liq) |

```axl
<template>
  <p>
    Salom,
    dunyo!
  </p>
</template>
```

Natija: `<p>Salom, dunyo!</p>`.

## Elementlar orasidagi probel

Inline elementlar orasidagi probel bitta qatorda yozilsa saqlanadi:

```axl
<template>
  <p><b>Qalin</b> <i>kursiv</i></p>
</template>
```

Agar elementlar alohida qatorlarda bo'lsa va ular orasida probel kerak bo'lsa, uni ochiq yozing:

```axl
<template>
  <p>
    <b>Qalin</b>{{ ' ' }}<i>kursiv</i>
  </p>
</template>
```

## pre va textarea

```axl
<template>
  <pre>
  qator 1
      chekinish saqlanadi
  </pre>
</template>
```

## Izohlar

| Joy | Yozuv | Brauzerga boradimi |
|---|---|---|
| `<template>` | `<!-- izoh -->` | Yo'q |
| `<script>` | `// izoh`, `/* izoh */` | Yo'q (minify qilinadi) |
| `<style>` | `/* izoh */` | Yo'q |

```axl
<template>
  <!-- bu izoh HTML'ga tushmaydi -->
  <h1>Sarlavha</h1>
</template>
```

## Matndagi maxsus belgilar

`{{` belgisini matn sifatida chiqarish kerak bo'lsa, uni satr ichida yozing: `{{ '{{' }}`. `<` va `&` belgilari oddiy matnda HTML kabi `&lt;` va `&amp;` ko'rinishida yozilishi mumkin, `{{ }}` ichidagi qiymatlar esa avtomatik escape qilinadi.
