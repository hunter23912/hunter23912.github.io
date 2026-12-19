const button = document.querySelector('#lang')
const motion = document.querySelector('#motion')
const filters = document.querySelector('#filters')
const strings = Array.from(document.querySelectorAll('[data-zh]'), el => [el, el.textContent])
let chinese = false
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches
function updateMotion() {
  const label = playing ? ['Pause waves', '暂停波形'] : ['Play waves', '播放波形']
  motion.setAttribute('aria-label', label[Number(chinese)])
  motion.title = motion.getAttribute('aria-label')
  motion.innerHTML = playing
    ? '<svg viewBox="0 0 16 16"><path d="M5 3v10M11 3v10" stroke-width="3"/></svg>'
    : '<svg viewBox="0 0 16 16"><path d="M4 2L14 8 4 14Z" fill="currentColor"/></svg>'
}
function language(zh) {
  chinese = zh
  document.documentElement.lang = zh ? 'zh-CN' : 'en'
  document.title = zh ? 'Jianghao Wang · 脑电研究与软件项目' : 'Jianghao Wang — EEG research & software'
  button.textContent = zh ? 'EN' : '中文'
  button.lang = zh ? 'en' : 'zh-CN'
  button.setAttribute('aria-label', zh ? 'Switch to English' : '切换至中文')
  for (const [el, en] of strings) el.textContent = zh ? el.dataset.zh : en
  filters.setAttribute('aria-label', zh ? '筛选项目' : 'Filter projects')
  document.querySelector('nav').setAttribute('aria-label', zh ? '主导航' : 'Main')
  document.querySelector('canvas').setAttribute('aria-label', zh ? '多层合成波形示意图' : 'Illustration of stacked synthetic waveforms')
  updateMotion()
}
button.hidden = filters.hidden = motion.parentElement.hidden = false
const preference = new URLSearchParams(location.search).get('lang')
let saved
try { saved = localStorage.getItem('portfolio-language') } catch {}
language((preference || saved || navigator.language).startsWith('zh'))
button.onclick = () => {
  language(!chinese)
  try { localStorage.setItem('portfolio-language', chinese ? 'zh' : 'en') } catch {}
  if (preference) {
    const url = new URL(location.href)
    url.searchParams.set('lang', chinese ? 'zh' : 'en')
    history.replaceState(null, '', url)
  }
}
filters.onclick = event => {
  const filter = event.target.dataset.filter
  if (!filter) return
  for (const btn of filters.children) btn.setAttribute('aria-pressed', btn === event.target)
  for (const item of document.querySelectorAll('[data-group]')) {
    item.hidden = filter !== 'all' && item.dataset.group !== filter
  }
}

// Draw a synthetic surface in perspective. Each line is a new slice through the same wave field.
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
ctx.scale(2, 2)
const {sin, cos, exp, PI} = Math
function draw(time) {
  ctx.clearRect(0, 0, 550, 340)
  ctx.lineWidth = 1
  ctx.strokeStyle = '#8590a4'
  for (const x of [6,544]) for (const y of [7,333]) {
    ctx.beginPath()
    ctx.moveTo(x-5,y)
    ctx.lineTo(x+5,y)
    ctx.moveTo(x,y-5)
    ctx.lineTo(x,y+5)
    ctx.stroke()
  }
  ctx.lineWidth = 1.24
  const ink = ctx.createLinearGradient(0, 20, 0, 330)
  ink.addColorStop(0, '#789dff')
  ink.addColorStop(.42, '#204bff')
  ink.addColorStop(1, '#1028b3')
  ctx.strokeStyle = ink
  ctx.fillStyle = '#fafaf8'
  for(let n = 0; n <= 60; n++) {
    const z = n/60
    ctx.beginPath()
    for(let i = 0; i <= 250; i++) {
      const x = i/250
      const a = x - .51 - .12*cos(4*z+time*.4)
      const peak = exp(-18*a*a-4*(z-.39)**2)
      const wave = 1.04 + .48*cos(23*x+z*7-time) + .23*sin(43*x-z*6+time*.6)
      const ripple = sin(x*28+z*7-time)*14 + sin(x*13-z*8+time*.6)*15
      const h = peak*103*wave + ripple*(.18+.82*sin(PI*x)) + 2.6*sin(65*x-z*9-time)
      const u = 18 + x*420 + (1-z)*94
      const v = 144 + z*123 + x*43 - h*.94
      if(i) ctx.lineTo(u,v)
      else ctx.moveTo(u,v)
    }
    ctx.stroke()
    ctx.lineTo(18+(1-z)*94+420, 340)
    ctx.lineTo(18+(1-z)*94, 340)
    ctx.fill()
  }
}
let tick = 0, previous = 0, frame, visible = true
function loop(now) {
  if (now - previous >= 50) {
    tick += Math.min(80, now - previous)*.00048
    previous = now
    draw(tick)
  }
  frame = requestAnimationFrame(loop)
}
function sync() {
  cancelAnimationFrame(frame)
  if (visible && playing && !document.hidden) frame = requestAnimationFrame(loop)
}
motion.onclick = () => {
  playing = !playing
  updateMotion()
  sync()
}
document.addEventListener('visibilitychange', sync)
draw(0)
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() }).observe(canvas)
} else sync()
