// Locale data and helpers (src/locales.js) plus useI18n() for components.
import { useLocale } from '@axelon/core'
import { MESSAGES, DEFAULT_LOCALE, isLocale, localeHref } from './locales.js'

export * from './locales.js'

/** Current locale, its messages and a link helper — call in a component's <script>. */
export function useI18n() {
  const raw = useLocale()
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE
  return { locale, m: MESSAGES[locale], href: (path) => localeHref(locale, path) }
}
