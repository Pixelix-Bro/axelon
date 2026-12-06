// Site-wide motion, set up once from the root layout:
//   .reveal          fades/slides in when it enters the viewport (style --d = stagger delay)
//   [data-count]     numbers count up when revealed ("~4 ms", "320+", "4.5 KB")
//   .spot            a soft light follows the pointer inside the element
//   .nav-progress    a thin bar while a client-side navigation is loading
// Everything is skipped or instant with prefers-reduced-motion. Content is only hidden when JS runs (html.js).

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function countUp(el) {
  const text = el.dataset['count'] ?? el.textContent ?? ''
  const m = /(-?\d+(?:\.\d+)?)/.exec(text)
  if (m === null || reduced()) { el.textContent = text; return }
  const target = Number(m[1]), decimals = (m[1].split('.')[1] ?? '').length
  const start = performance.now(), dur = 1200
  const step = (now) => {
    const k = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - k, 3)
    el.textContent = text.replace(m[1], (target * e).toFixed(decimals))
    if (k < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

export function startMotion() {
  const w = window
  if (w.__axelonMotion) return
  w.__axelonMotion = true

  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      const el = e.target
      el.classList.add('in')
      for (const c of el.matches('[data-count]') ? [el] : Array.from(el.querySelectorAll('[data-count]'))) countUp(c)
      io.unobserve(el)
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
  const scan = () => requestAnimationFrame(() => { for (const el of document.querySelectorAll('.reveal:not(.in)')) io.observe(el) })
  scan()

  // pointer light on cards
  document.addEventListener('pointermove', e => {
    const el = e.target instanceof Element ? e.target.closest('.spot') : null
    if (el === null) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--sx', `${e.clientX - r.left}px`)
    el.style.setProperty('--sy', `${e.clientY - r.top}px`)
  }, { passive: true })

  // navigation progress bar
  const bar = document.createElement('div')
  bar.className = 'nav-progress'
  bar.setAttribute('aria-hidden', 'true')
  document.body.append(bar)
  let safety = 0
  const finish = () => {
    clearTimeout(safety)
    if (!bar.classList.contains('run')) return
    bar.classList.add('done')
    setTimeout(() => bar.classList.remove('run', 'done'), 420)
  }
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = e.target instanceof Element ? e.target.closest('a') : null
    if (a === null || a.target || a.hasAttribute('download') || a.origin !== location.origin) return
    if (a.pathname === location.pathname && a.hash !== '') return
    bar.classList.remove('done')
    bar.classList.add('run')
    clearTimeout(safety)
    safety = window.setTimeout(finish, 8000)
  })
  addEventListener('axelon:navigate', () => { finish(); scan() })
  addEventListener('popstate', () => setTimeout(scan, 50))
}
