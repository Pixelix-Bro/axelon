---
title: Ikki tomonlama bog'lash bind:
description: bind:value va bind:checked — input, textarea, select bilan; raqamlar, checkbox guruhlari va komponentlar bilan bog'lash.
---

`bind:` — forma elementi va holat o'rtasida **ikki tomonlama** aloqa: foydalanuvchi yozsa holat o'zgaradi, holat o'zgarsa element yangilanadi.

```axl
<script>
import { state } from '@axelon/core'
const name = state('')
</script>

<template>
  <input bind:value="name.value" placeholder="Ismingiz" />
  <p>Salom, {{ name.value || 'mehmon' }}!</p>
</template>
```

`bind:value="name.value"` aslida ikki narsaning qisqartmasi: `:value="name.value"` va `on:input` da `name.value = e.target.value`.

## Qo'llab-quvvatlanadigan elementlar

| Direktiva | Elementlar | Holatdagi qiymat |
|---|---|---|
| `bind:value` | `<input>` (text, email, password, search, number, range, date …), `<textarea>`, `<select>` | Matn (`string`) |
| `bind:checked` | `<input type="checkbox">`, `<input type="radio">` | `true` / `false` |

Boshqa elementda yoki boshqa xususiyat bilan (`bind:open`, `bind:innerHTML`) yozilsa — xato `AXL3003`. `bind:value` bilan birga `:value` yozish mumkin emas (`AXL3001`).

::: warning bind ichida faqat o'zgartiriladigan joy
`bind:value="name.value"` yoki `bind:value="form.email"` — to'g'ri. `bind:value="name.value.trim()"` — noto'g'ri: chaqiruv natijasiga qiymat yozib bo'lmaydi.
:::

## textarea va select

```axl
<script>
import { state } from '@axelon/core'
const bio = state('')
const city = state('tashkent')
</script>

<template>
  <textarea bind:value="bio.value" rows="4"></textarea>
  <p>{{ bio.value.length }} / 500</p>

  <select bind:value="city.value">
    <option value="tashkent">Toshkent</option>
    <option value="samarkand">Samarqand</option>
    <option value="bukhara">Buxoro</option>
  </select>
  <p>Tanlangan: {{ city.value }}</p>
</template>
```

## Raqamlar

Brauzer input qiymatini **har doim matn** sifatida beradi, hatto `type="number"` bo'lsa ham. Hisoblashdan oldin raqamga aylantiring:

```axl
<script>
import { state, computed } from '@axelon/core'
const price = state('12000')
const qty = state('2')
const total = computed(() => Number(price.value) * Number(qty.value))
</script>

<template>
  <input type="number" bind:value="price.value" min="0" />
  <input type="number" bind:value="qty.value" min="1" />
  <p>Jami: {{ total.value }} so'm</p>
</template>
```

## Checkbox

```axl
<script>
import { state } from '@axelon/core'
const agree = state(false)
</script>

<template>
  <label><input type="checkbox" bind:checked="agree.value" /> Shartlarga roziman</label>
  <button :disabled="!agree.value">Davom etish</button>
</template>
```

### Bir nechta checkbox (ro'yxat)

Ro'yxat elementlari uchun holatni **yangi massiv** bilan yangilang — shunda `computed` ham aniq yangilanadi:

```axl
<script>
import { state, computed } from '@axelon/core'
const options = state([
  { id: 'js', label: 'JavaScript', on: true },
  { id: 'ts', label: 'TypeScript', on: false },
  { id: 'css', label: 'CSS', on: true },
])
const picked = computed(() => options.value.filter(o => o.on).map(o => o.label))
function toggle(id) {
  options.value = options.value.map(o => (o.id === id ? { ...o, on: !o.on } : o))
}
</script>

<template>
  <for each="o in options.value" key="o.id">
    <label><input type="checkbox" :checked="o.on" on:change="toggle(o.id)" /> {{ o.label }}</label>
  </for>
  <p>Tanlangan: {{ picked.value.join(', ') }}</p>
</template>
```

::: note Nima uchun bind emas
`state` massivning **o'zi** almashganda xabar beradi. Massiv ichidagi obyekt maydonini o'zgartirish (`o.on = true`) uni almashtirmaydi. Shuning uchun ro'yxatlarda `map` bilan yangi massiv yaratish ishonchli yo'l.
:::

## Radio tugmalar

Radio uchun `on:change` bilan qiymat yozish eng aniq usul:

```axl
<script>
import { state } from '@axelon/core'
const plan = state('pro')
function choose(e) { plan.value = e.target.value }
</script>

<template>
  <label><input type="radio" name="plan" value="free" :checked="plan.value === 'free'" on:change="choose" /> Bepul</label>
  <label><input type="radio" name="plan" value="pro" :checked="plan.value === 'pro'" on:change="choose" /> Pro</label>
  <p>Tarif: {{ plan.value }}</p>
</template>
```

## Komponent bilan bog'lash

Komponentda `bind:value` — bu `:value` prop'i va `update:value` hodisasi. Bola komponent qiymatni o'zgartirmoqchi bo'lsa, hodisa chiqaradi:

```axl title="src/components/Stepper.axl"
<script>
const props = defineProps({ value: 0 })
const emit = defineEmits()
function inc() { emit('update:value', props.value + 1) }
function dec() { emit('update:value', props.value - 1) }
</script>

<template>
  <div class="stepper">
    <button on:click="dec">−</button>
    <span>{{ props.value }}</span>
    <button on:click="inc">+</button>
  </div>
</template>
```

```axl title="src/routes/page.axl"
<script>
import { state } from '@axelon/core'
import Stepper from '../components/Stepper.axl'
const count = state(1)
</script>

<template>
  <Stepper bind:value="count.value" />
  <p>Ota komponentda: {{ count.value }}</p>
</template>
```

Batafsil: [Komponent hodisalari](/docs/components/events) va [Formalar](/docs/data/forms).
