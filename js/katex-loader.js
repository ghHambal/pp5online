// js/katex-loader.js
// Shared KaTeX CDN loader — used by the quiz question editor (teacher-views-quiz-banks.js)
// and the standalone exam runtime (quiz-exam.js), which don't share a module graph.
let katexLoadPromise = null

export const loadKaTeX = () => {
  if (window.renderMathInElement) return Promise.resolve(true)
  if (katexLoadPromise) return katexLoadPromise
  const loading = new Promise((resolve) => {
    let settled = false
    const finish = success => {
      if (settled) return
      settled = true
      clearTimeout(timeout)
      resolve(success)
    }
    const timeout = setTimeout(() => finish(false), 10000)
  if (!document.getElementById('katex-css')) {
    const link = document.createElement('link')
    link.id = 'katex-css'
    link.rel = 'stylesheet'
    link.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css'
    document.head.appendChild(link)
  }
  const script = document.createElement('script')
  script.id = 'katex-script'
  script.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js'
  script.onload = () => {
    const scriptAuto = document.createElement('script')
    scriptAuto.id = 'katex-auto-script'
    scriptAuto.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js'
    scriptAuto.onload = () => finish(Boolean(window.renderMathInElement))
    scriptAuto.onerror = () => finish(false)
    document.head.appendChild(scriptAuto)
  }
  script.onerror = () => finish(false)
  document.head.appendChild(script)
  })
  katexLoadPromise = loading.then(success => {
    if (!success) katexLoadPromise = null
    return success
  })
  return katexLoadPromise
}

const KATEX_DELIMITERS = [
  { left: '$$', right: '$$', display: true },
  { left: '$', right: '$', display: false },
  { left: '\\(', right: '\\)', display: false },
  { left: '\\[', right: '\\]', display: true }
]

export function renderMathIn(container) {
  if (!window.renderMathInElement || !container) return
  try {
    window.renderMathInElement(container, { delimiters: KATEX_DELIMITERS, throwOnError: false })
  } catch (err) {
    console.error('Math rendering failed:', err)
  }
}
