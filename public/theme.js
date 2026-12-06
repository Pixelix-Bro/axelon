;(function () {
  var d = document.documentElement
  d.classList.add('js')
  try {
    var t = localStorage.getItem('theme')
    if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    d.setAttribute('data-theme', t)
  } catch (e) {
    d.setAttribute('data-theme', 'dark')
  }
})()
