// Interface text in three languages (plain data, no framework imports — also used by build scripts). Uzbek is the default locale (no URL prefix); English and Russian live under /en
// and /ru (config i18n + src/routes/[[lang]]). Docs content has its own files per language (src/content/docs/<lang>).

export const LOCALES = ['uz', 'en', 'ru']

export const DEFAULT_LOCALE = 'uz'
export const LOCALE_NAMES = { uz: "O'zbekcha", en: 'English', ru: 'Русский' }

export function isLocale(v) {
  return typeof v === 'string' && (LOCALES).includes(v)
}

/** "/docs" → "/en/docs" for English, unchanged for the default locale */
export function localeHref(locale, path) {
  if (locale === DEFAULT_LOCALE) return path
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

/** "/ru/docs/x" → { locale: 'ru', path: '/docs/x' } */
export function splitPath(pathname) {
  const m = /^\/(en|ru|uz)(?=\/|$)/.exec(pathname)
  if (m === null) return { locale: DEFAULT_LOCALE, path: pathname || '/' }
  return { locale: m[1], path: pathname.slice(m[0].length) || '/' }
}

const uz = {
  meta: {
    title: 'Axelon — web, mobil va desktop uchun framework',
    description: "Axelon: .axl komponentlar, nozik reaktivlik, server rendering, fayl routing va xavfsiz backend. Bitta kod — web, Android, iOS va desktop.",
  },
  nav: { docs: 'Hujjatlar', learn: "O'rganish", examples: 'Misollar', reference: "Ma'lumotnoma", install: "O'rnatish", syntax: 'Axelon sintaksisi' },
  header: {
    home: 'Axelon bosh sahifa', main: 'Asosiy', search: 'Qidirish…', searchLabel: 'Qidirish (Ctrl+K)', toLight: "Yorug' mavzuga o'tish",
    toDark: "Qorong'i mavzuga o'tish", menu: 'Menyu', mobileMenu: 'Mobil menyu', language: 'Til', skip: "Asosiy matnga o'tish",
  },
  search: {
    dialog: 'Hujjatlardan qidirish', placeholder: 'Hujjatlardan qidiring…', query: "Qidiruv so'rovi", failed: "Qidiruv indeksini yuklab bo'lmadi.",
    loading: 'Yuklanmoqda…', none: 'bo\'yicha hech narsa topilmadi.', suggested: 'Tavsiya etiladi', move: 'tanlash', open: 'ochish', close: 'yopish',
  },
  footer: {
    about: "Axelon — o'z komponent formati, reaktivligi, kompilyatori va serveriga ega to'liq web framework.",
    start: 'Boshlash', basics: 'Asoslar', server: 'Server', reference: "Ma'lumotnoma", madeWith: "Bu sayt Axelon'ning o'zida yozilgan",
    links: {
      intro: 'Kirish', install: "O'rnatish", structure: 'Loyiha tuzilishi', tutorial: 'Darslik', syntax: 'Axelon sintaksisi', components: 'Komponentlar',
      reactivity: 'Reaktivlik', routing: 'Routing', data: "Ma'lumot yuklash", api: 'API marshrutlar', auth: 'Autentifikatsiya', security: 'Xavfsizlik',
      cli: 'CLI', config: 'Konfiguratsiya', apiRef: 'API', errors: 'Xato kodlari',
    },
  },
  docs: {
    docs: 'Hujjatlar', sections: "Hujjatlar bo'limlari", where: 'Joylashuv', pages: 'Sahifalar', prev: '← Oldingi', next: 'Keyingi →', onPage: 'Bu sahifada',
    top: 'Yuqoriga qaytish', source: 'Manba', fix: 'Xato topdingizmi? Shu faylni tahrirlang.', menu: 'Menyu',
    untranslated: "Bu sahifa hali tarjima qilinmagan — o'zbekcha matn ko'rsatilmoqda.", copy: 'Nusxa', copied: 'Nusxalandi',
  },
  home: {
    badge: 'Yangi', badgeText: 'Axelon Pulse va Video Engine', cta: 'Boshlash', docs: "Hujjatlarni o'qish", copy: 'Buyruqni nusxalash', copied: 'Nusxalandi',
    note: 'Node.js 22+ · MIT · 0.1.0 (experimental)', scroll: 'Pastga aylantiring', stage: 'Bosqich',
    stages: [
      { word: 'AXELON', script: 'Kelajak webi', sub: "bitta framework'da", kicker: "To'liq framework", text: "O'z .axl komponent formati, nozik reaktivlik, server rendering, routing va xavfsiz backend — hammasi birga sinovdan o'tgan.", cardTitle: 'Boshlash', cardText: 'Bitta buyruq — tayyor loyiha, dev server va live reload.', more: "O'rnatish" },
      { word: 'REACTIVE', script: 'Nozik reaktivlik', sub: "virtual DOM'siz", kicker: 'Signal asosida', text: "state() o'zgarganda faqat unga bog'langan matn yoki atribut yangilanadi. Butun komponent qayta chizilmaydi.", cardTitle: 'count.value++', cardText: '1 ta matn tuguni yangilanadi. Qolgan sahifaga tegilmaydi.', more: 'Reaktivlik' },
      { word: 'FULLSTACK', script: 'Backend shu yerda', sub: 'API, baza va auth', kicker: 'Bitta loyiha', text: "src/api — API, load() — server ma'lumotlari, sessiyalar, validatsiya, WebSocket va fon vazifalari ichida bor.", cardTitle: 'src/api/users.ts', cardText: 'GET /api/users — validatsiya, CSRF va rate limit avtomatik.', more: 'API marshrutlar' },
      { word: 'EVERYWHERE', script: 'Hamma joyda', sub: 'web, mobil, desktop', kicker: 'Bitta kod', text: 'Veb-sayt, Android va iOS (Capacitor), Windows, macOS va Linux (Tauri) — bitta .axl kod bazasidan.', cardTitle: '6 platforma', cardText: 'Web · Android · iOS · Windows · macOS · Linux', more: 'Platformalar' },
    ],
    showcase: { label: 'Kod namunasi', result: 'Natija', counter: 'Hisoblagich', doubled: 'Ikki barobari', step: 'qadam', stepLabel: 'Qadam', reset: 'Nolga qaytarish', over: '20 dan oshdi!' },
    featuresEyebrow: 'Imkoniyatlar', featuresTitle: "Ilova uchun kerak bo'lgan hamma narsa — bitta joyda",
    featuresText: "Router, server, kesh, xavfsizlik, rasm optimizatsiyasi va CLI alohida o'rnatilmaydi: ular framework'ning o'zida bor va birga sinovdan o'tgan.",
    more: 'Batafsil →',
    features: [
      ['Server rendering', "SSR, SSG va CSR — sahifa yoki marshrut bo'yicha tanlanadi. Brauzer tayyor HTML oladi, keyin u jonlanadi."],
      ['Nozik reaktivlik', "Virtual DOM yo'q. state() o'zgarganda faqat unga bog'langan joy yangilanadi."],
      ['Fayl asosidagi routing', 'Papka — bu URL. [id], [[ixtiyoriy]], [...qolgan], (guruh) va ichma-ich layout\'lar.'],
      ["Sukut bo'yicha xavfsiz", 'Escape, CSP nonce, CSRF, rate limit, imzolangan sessiyalar, scrypt parollar — hammasi yoqilgan.'],
      ['Backend shu loyihada', 'src/api ichidagi fayllar API bo\'ladi. Validatsiya, sessiya, baza, WebSocket va fon vazifalari.'],
      ['Rasm va video', "<Image> AVIF/WebP va o'lchamlarni o'zi tayyorlaydi. <Video> ekranga yaqinlashguncha yuklanmaydi."],
      ['Axelon CSS', "Tanish utility class'lar (p-4, md:flex) o'zimizning dvigatelda: bog'liqliksiz va kichik CSS."],
      ['Axelon Pulse', 'Retry, cache, dedupe, timeout va SSRF himoyasi bilan bitta HTTP client — brauzerda ham, serverda ham.'],
      ['Web, mobil, desktop', 'Bitta .axl kod: veb-sayt, Android va iOS (Capacitor), Windows, macOS va Linux (Tauri).'],
    ],
    syntaxEyebrow: 'Sintaksis', syntaxTitle: "HTML'ga o'xshaydi. Ichida faqat JavaScript ifodalari.",
    syntaxText: "Shartlar, ro'yxatlar va hodisalar oddiy teglar bilan yoziladi. Template'da ifoda bo'ladi, buyruq bo'lmaydi — kodni o'qish oson va xavfsiz.",
    syntaxChecks: ['<if>, <else-if>, <for>, <await> — yopiluvchi teglar', 'bind:value, class:, style:, on:keydown.enter', "Xato bo'lsa — fayl:qator:ustun va yechim taklifi"],
    syntaxLink: "Sintaksisni o'rganish →",
    dataEyebrow: "Ma'lumotlar", dataTitle: "Ma'lumot sahifa ochilishidan oldin tayyor.",
    dataText: "load() serverda ishlaydi va brauzer to'plamidan butunlay olib tashlanadi. Baza so'rovlari va maxfiy kalitlar brauzerga hech qachon yetib bormaydi.",
    dataChecks: ['Haqiqiy 404 holat kodi va SEO title/description', "Sahifalar orasida o'tishda faqat JSON yuklanadi", 'Havola ustiga kelganda oldindan yuklash (prefetch)'],
    pulseTitle: 'Ishonchli HTTP — retry, cache va timeout bilan.',
    pulseText: "Har bir yangi loyihada bor. Tarmoq uzilsa qayta urinadi, bir xil so'rovlarni birlashtiradi, serverda esa ichki tarmoqqa (SSRF) yo'l qo'ymaydi.",
    pulseChecks: ['Upload va download progress', "load() ichida cookie faqat o'z serveringizga uzatiladi"],
    statsEyebrow: "O'lchangan", statsTitle: 'Raqamlar — taxmin emas', statsText: "Har bir raqam shu repozitoriyadagi benchmark yoki test natijasi.",
    stats: [
      ['0 KB', "JavaScript'siz sahifalar: client: false bilan faqat HTML"],
      ['~4 ms', "1000 qatorli jadvalni serverda render qilish (mediana)"],
      ['4.5 KB', "Boshlang'ich sahifaning Axelon CSS fayli (Tailwind v4: 20.4 KB)"],
      ['320+', 'Avtomatik test: unit + end-to-end (haqiqiy Chromium)'],
    ],
    platformsEyebrow: 'Platformalar', platformsTitle: 'Bitta kod — oltita platforma',
    platformsText: 'Server kodi bor loyiha desktop ilova ichida ham ishlaydi. Telefon ilovasi esa deploy qilingan serveringizga ulanadi.',
    ctaTitle: 'Birinchi sahifangizni 5 daqiqada yarating', ctaText: "Darslik sizni loyiha yaratishdan tortib baza va deploy'gacha olib boradi.",
    ctaTutorial: 'Darslikni boshlash',
  },
  notFound: { title: 'Sahifa topilmadi', text: "Bu sahifa mavjud emas yoki boshqa joyga ko'chirilgan.", docs: "Hujjatlarga o'tish", home: 'Bosh sahifa' },
}

const en = {
  meta: {
    title: 'Axelon — the framework for web, mobile and desktop',
    description: 'Axelon: .axl components, fine-grained reactivity, server rendering, file-based routing and a secure backend. One codebase for web, Android, iOS and desktop.',
  },
  nav: { docs: 'Docs', learn: 'Learn', examples: 'Examples', reference: 'Reference', install: 'Installation', syntax: 'Axelon syntax' },
  header: {
    home: 'Axelon home', main: 'Main', search: 'Search…', searchLabel: 'Search (Ctrl+K)', toLight: 'Switch to light theme', toDark: 'Switch to dark theme',
    menu: 'Menu', mobileMenu: 'Mobile menu', language: 'Language', skip: 'Skip to content',
  },
  search: {
    dialog: 'Search the docs', placeholder: 'Search the docs…', query: 'Search query', failed: 'Could not load the search index.', loading: 'Loading…',
    none: '— nothing found.', suggested: 'Suggested', move: 'select', open: 'open', close: 'close',
  },
  footer: {
    about: 'Axelon is a complete web framework with its own component format, reactivity, compiler and server.',
    start: 'Get started', basics: 'Basics', server: 'Server', reference: 'Reference', madeWith: 'This site is built with Axelon itself',
    links: {
      intro: 'Introduction', install: 'Installation', structure: 'Project structure', tutorial: 'Tutorial', syntax: 'Axelon syntax', components: 'Components',
      reactivity: 'Reactivity', routing: 'Routing', data: 'Data loading', api: 'API routes', auth: 'Authentication', security: 'Security',
      cli: 'CLI', config: 'Configuration', apiRef: 'API', errors: 'Error codes',
    },
  },
  docs: {
    docs: 'Docs', sections: 'Documentation sections', where: 'Breadcrumb', pages: 'Pages', prev: '← Previous', next: 'Next →', onPage: 'On this page',
    top: 'Back to top', source: 'Source', fix: 'Found a mistake? Edit this file.', menu: 'Menu',
    untranslated: 'This page is not translated yet — showing the Uzbek original.', copy: 'Copy', copied: 'Copied',
  },
  home: {
    badge: 'New', badgeText: 'Axelon Pulse and Video Engine', cta: 'Get started', docs: 'Read the docs', copy: 'Copy command', copied: 'Copied',
    note: 'Node.js 22+ · MIT · 0.1.0 (experimental)', scroll: 'Scroll down', stage: 'Stage',
    stages: [
      { word: 'AXELON', script: 'The web, reimagined', sub: 'in one framework', kicker: 'Full-stack framework', text: 'Its own .axl component format, fine-grained reactivity, server rendering, routing and a secure backend — all tested together.', cardTitle: 'Get started', cardText: 'One command — a ready project, dev server and live reload.', more: 'Installation' },
      { word: 'REACTIVE', script: 'Fine-grained', sub: 'no virtual DOM', kicker: 'Signals', text: 'When state() changes, only the text or attribute bound to it updates. The component is never re-rendered as a whole.', cardTitle: 'count.value++', cardText: 'One text node updates. The rest of the page is untouched.', more: 'Reactivity' },
      { word: 'FULLSTACK', script: 'Backend included', sub: 'API, database, auth', kicker: 'One project', text: 'src/api for endpoints, load() for server data, plus sessions, validation, WebSockets and background jobs built in.', cardTitle: 'src/api/users.ts', cardText: 'GET /api/users — validation, CSRF and rate limiting by default.', more: 'API routes' },
      { word: 'EVERYWHERE', script: 'Ship everywhere', sub: 'web, mobile, desktop', kicker: 'One codebase', text: 'Websites, Android and iOS (Capacitor), Windows, macOS and Linux (Tauri) — from the same .axl code.', cardTitle: '6 platforms', cardText: 'Web · Android · iOS · Windows · macOS · Linux', more: 'Platforms' },
    ],
    showcase: { label: 'Code sample', result: 'Result', counter: 'Counter', doubled: 'Doubled', step: 'step', stepLabel: 'Step', reset: 'Reset to zero', over: 'Over 20!' },
    featuresEyebrow: 'Features', featuresTitle: 'Everything an app needs — in one place',
    featuresText: 'Router, server, cache, security, image optimization and CLI are not separate installs: they are part of the framework and tested together.',
    more: 'Learn more →',
    features: [
      ['Server rendering', 'SSR, SSG and CSR — chosen per page or route. The browser gets real HTML, then it comes alive.'],
      ['Fine-grained reactivity', 'No virtual DOM. When state() changes, only what depends on it updates.'],
      ['File-based routing', 'Folders are URLs. [id], [[optional]], [...rest], (groups) and nested layouts.'],
      ['Secure by default', 'Escaping, CSP nonces, CSRF, rate limiting, signed sessions, scrypt passwords — all on.'],
      ['Backend in the project', 'Files in src/api become endpoints. Validation, sessions, database, WebSockets and jobs.'],
      ['Images and video', '<Image> produces AVIF/WebP and sizes for you. <Video> loads nothing until it is near the screen.'],
      ['Axelon CSS', 'Familiar utility classes (p-4, md:flex) on our own engine: no dependencies, small CSS.'],
      ['Axelon Pulse', 'One HTTP client with retries, caching, dedupe, timeouts and SSRF protection — browser and server.'],
      ['Web, mobile, desktop', 'One .axl codebase: websites, Android and iOS (Capacitor), Windows, macOS and Linux (Tauri).'],
    ],
    syntaxEyebrow: 'Syntax', syntaxTitle: 'Looks like HTML. Only JavaScript expressions inside.',
    syntaxText: 'Conditions, lists and events are plain tags. Templates hold expressions, not statements — easy to read and safe.',
    syntaxChecks: ['<if>, <else-if>, <for>, <await> — closing tags', 'bind:value, class:, style:, on:keydown.enter', 'Errors show file:line:column and a suggested fix'],
    syntaxLink: 'Learn the syntax →',
    dataEyebrow: 'Data', dataTitle: 'Data is ready before the page opens.',
    dataText: 'load() runs on the server and is removed from the browser bundle entirely. Database queries and secrets never reach the browser.',
    dataChecks: ['Real 404 status codes and SEO title/description', 'Client navigation fetches only JSON', 'Links prefetch on hover'],
    pulseTitle: 'Reliable HTTP — with retries, caching and timeouts.',
    pulseText: 'Included in every new project. Retries when the network drops, merges identical requests, and blocks internal-network (SSRF) access on the server.',
    pulseChecks: ['Upload and download progress', 'Inside load(), cookies go only to your own server'],
    statsEyebrow: 'Measured', statsTitle: 'Numbers, not guesses', statsText: 'Every number is a benchmark or test result from this repository.',
    stats: [
      ['0 KB', 'JavaScript-free pages: client: false ships HTML only'],
      ['~4 ms', 'Server-rendering a 1000-row table (median)'],
      ['4.5 KB', 'Axelon CSS for the starter page (Tailwind v4: 20.4 KB)'],
      ['320+', 'Automated tests: unit + end-to-end (real Chromium)'],
    ],
    platformsEyebrow: 'Platforms', platformsTitle: 'One codebase — six platforms',
    platformsText: 'Projects with server code run inside the desktop app too. Phone apps connect to your deployed server.',
    ctaTitle: 'Build your first page in 5 minutes', ctaText: 'The tutorial takes you from a new project to a database and deployment.',
    ctaTutorial: 'Start the tutorial',
  },
  notFound: { title: 'Page not found', text: 'This page does not exist or has moved.', docs: 'Go to the docs', home: 'Home' },
}

const ru = {
  meta: {
    title: 'Axelon — фреймворк для веба, мобильных и десктопа',
    description: 'Axelon: компоненты .axl, точечная реактивность, серверный рендеринг, файловая маршрутизация и безопасный бэкенд. Один код для веба, Android, iOS и десктопа.',
  },
  nav: { docs: 'Документация', learn: 'Обучение', examples: 'Примеры', reference: 'Справочник', install: 'Установка', syntax: 'Синтаксис Axelon' },
  header: {
    home: 'Axelon — главная', main: 'Основное', search: 'Поиск…', searchLabel: 'Поиск (Ctrl+K)', toLight: 'Светлая тема', toDark: 'Тёмная тема',
    menu: 'Меню', mobileMenu: 'Мобильное меню', language: 'Язык', skip: 'Перейти к содержимому',
  },
  search: {
    dialog: 'Поиск по документации', placeholder: 'Поиск по документации…', query: 'Поисковый запрос', failed: 'Не удалось загрузить поисковый индекс.',
    loading: 'Загрузка…', none: '— ничего не найдено.', suggested: 'Рекомендуем', move: 'выбор', open: 'открыть', close: 'закрыть',
  },
  footer: {
    about: 'Axelon — полноценный веб-фреймворк со своим форматом компонентов, реактивностью, компилятором и сервером.',
    start: 'Начало', basics: 'Основы', server: 'Сервер', reference: 'Справочник', madeWith: 'Этот сайт написан на самом Axelon',
    links: {
      intro: 'Введение', install: 'Установка', structure: 'Структура проекта', tutorial: 'Учебник', syntax: 'Синтаксис Axelon', components: 'Компоненты',
      reactivity: 'Реактивность', routing: 'Маршрутизация', data: 'Загрузка данных', api: 'API-маршруты', auth: 'Аутентификация', security: 'Безопасность',
      cli: 'CLI', config: 'Конфигурация', apiRef: 'API', errors: 'Коды ошибок',
    },
  },
  docs: {
    docs: 'Документация', sections: 'Разделы документации', where: 'Навигация', pages: 'Страницы', prev: '← Назад', next: 'Далее →', onPage: 'На этой странице',
    top: 'Наверх', source: 'Источник', fix: 'Нашли ошибку? Исправьте этот файл.', menu: 'Меню',
    untranslated: 'Эта страница ещё не переведена — показан оригинал на узбекском.', copy: 'Копировать', copied: 'Скопировано',
  },
  home: {
    badge: 'Новое', badgeText: 'Axelon Pulse и Video Engine', cta: 'Начать', docs: 'Читать документацию', copy: 'Скопировать команду', copied: 'Скопировано',
    note: 'Node.js 22+ · MIT · 0.1.0 (experimental)', scroll: 'Прокрутите вниз', stage: 'Этап',
    stages: [
      { word: 'AXELON', script: 'Веб нового поколения', sub: 'в одном фреймворке', kicker: 'Full-stack фреймворк', text: 'Собственный формат компонентов .axl, точечная реактивность, серверный рендеринг, маршрутизация и безопасный бэкенд — всё протестировано вместе.', cardTitle: 'Начать', cardText: 'Одна команда — готовый проект, dev-сервер и live reload.', more: 'Установка' },
      { word: 'REACTIVE', script: 'Точечная реактивность', sub: 'без виртуального DOM', kicker: 'Сигналы', text: 'Когда state() меняется, обновляется только связанный с ним текст или атрибут. Компонент целиком не перерисовывается.', cardTitle: 'count.value++', cardText: 'Обновляется один текстовый узел. Остальная страница не трогается.', more: 'Реактивность' },
      { word: 'FULLSTACK', script: 'Бэкенд внутри', sub: 'API, база, авторизация', kicker: 'Один проект', text: 'src/api для эндпоинтов, load() для серверных данных, а также сессии, валидация, WebSocket и фоновые задачи.', cardTitle: 'src/api/users.ts', cardText: 'GET /api/users — валидация, CSRF и rate limit по умолчанию.', more: 'API-маршруты' },
      { word: 'EVERYWHERE', script: 'Везде', sub: 'веб, мобильные, десктоп', kicker: 'Один код', text: 'Сайты, Android и iOS (Capacitor), Windows, macOS и Linux (Tauri) — из одного кода .axl.', cardTitle: '6 платформ', cardText: 'Web · Android · iOS · Windows · macOS · Linux', more: 'Платформы' },
    ],
    showcase: { label: 'Пример кода', result: 'Результат', counter: 'Счётчик', doubled: 'Удвоенное', step: 'шаг', stepLabel: 'Шаг', reset: 'Сбросить', over: 'Больше 20!' },
    featuresEyebrow: 'Возможности', featuresTitle: 'Всё, что нужно приложению, — в одном месте',
    featuresText: 'Роутер, сервер, кеш, безопасность, оптимизация изображений и CLI не устанавливаются отдельно: они часть фреймворка и проверены вместе.',
    more: 'Подробнее →',
    features: [
      ['Серверный рендеринг', 'SSR, SSG и CSR — выбирается для страницы или маршрута. Браузер получает готовый HTML, затем он оживает.'],
      ['Точечная реактивность', 'Без виртуального DOM. При изменении state() обновляется только то, что от него зависит.'],
      ['Файловая маршрутизация', 'Папка — это URL. [id], [[необязательный]], [...остаток], (группы) и вложенные layout.'],
      ['Безопасно по умолчанию', 'Экранирование, CSP nonce, CSRF, rate limit, подписанные сессии, scrypt — всё включено.'],
      ['Бэкенд в проекте', 'Файлы в src/api становятся API. Валидация, сессии, база данных, WebSocket и фоновые задачи.'],
      ['Изображения и видео', '<Image> сам готовит AVIF/WebP и размеры. <Video> ничего не грузит, пока не окажется рядом с экраном.'],
      ['Axelon CSS', 'Привычные утилитарные классы (p-4, md:flex) на собственном движке: без зависимостей и с маленьким CSS.'],
      ['Axelon Pulse', 'Один HTTP-клиент с повторами, кешем, дедупликацией, таймаутами и защитой от SSRF — в браузере и на сервере.'],
      ['Веб, мобильные, десктоп', 'Один код .axl: сайты, Android и iOS (Capacitor), Windows, macOS и Linux (Tauri).'],
    ],
    syntaxEyebrow: 'Синтаксис', syntaxTitle: 'Похоже на HTML. Внутри — только выражения JavaScript.',
    syntaxText: 'Условия, списки и события пишутся обычными тегами. В шаблоне — выражения, а не инструкции: читать легко и безопасно.',
    syntaxChecks: ['<if>, <else-if>, <for>, <await> — парные теги', 'bind:value, class:, style:, on:keydown.enter', 'Ошибка — это файл:строка:столбец и подсказка'],
    syntaxLink: 'Изучить синтаксис →',
    dataEyebrow: 'Данные', dataTitle: 'Данные готовы до открытия страницы.',
    dataText: 'load() выполняется на сервере и полностью удаляется из браузерного бандла. Запросы к базе и секреты никогда не попадают в браузер.',
    dataChecks: ['Настоящий код 404 и SEO title/description', 'При переходах загружается только JSON', 'Предзагрузка при наведении на ссылку'],
    pulseTitle: 'Надёжный HTTP — с повторами, кешем и таймаутами.',
    pulseText: 'Есть в каждом новом проекте. Повторяет запрос при обрыве сети, объединяет одинаковые запросы, а на сервере не пускает во внутреннюю сеть (SSRF).',
    pulseChecks: ['Прогресс загрузки и скачивания', 'Внутри load() cookie уходят только на ваш сервер'],
    statsEyebrow: 'Измерено', statsTitle: 'Цифры, а не догадки', statsText: 'Каждая цифра — результат бенчмарка или теста из этого репозитория.',
    stats: [
      ['0 KB', 'Страницы без JavaScript: с client: false — только HTML'],
      ['~4 ms', 'Серверный рендеринг таблицы из 1000 строк (медиана)'],
      ['4.5 KB', 'Axelon CSS стартовой страницы (Tailwind v4: 20.4 KB)'],
      ['320+', 'Автотестов: unit + end-to-end (настоящий Chromium)'],
    ],
    platformsEyebrow: 'Платформы', platformsTitle: 'Один код — шесть платформ',
    platformsText: 'Проект с серверным кодом работает и внутри десктопного приложения. Мобильное приложение подключается к вашему серверу.',
    ctaTitle: 'Создайте первую страницу за 5 минут', ctaText: 'Учебник проведёт от нового проекта до базы данных и деплоя.',
    ctaTutorial: 'Начать учебник',
  },
  notFound: { title: 'Страница не найдена', text: 'Такой страницы нет или она перемещена.', docs: 'К документации', home: 'Главная' },
}

export const MESSAGES = { uz, en, ru }
