import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { brand, services, projects, faqs as allFaqs, process as steps, teamComposition } from '../data/site.js'
import { Reveal } from './fx.jsx'
import { articles } from '../data/articles.js'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ───── Toast ───── */
export function toast(message) {
  window.dispatchEvent(new CustomEvent('dv-toast', { detail: message }))
}
export function Toaster() {
  const [msg, setMsg] = useState(null)
  useEffect(() => {
    let t
    const on = (e) => { setMsg(e.detail); clearTimeout(t); t = setTimeout(() => setMsg(null), 2400) }
    window.addEventListener('dv-toast', on)
    return () => { window.removeEventListener('dv-toast', on); clearTimeout(t) }
  }, [])
  return <div className={`toast ${msg ? 'is-on' : ''}`} role="status" aria-live="polite">{msg}</div>
}
export async function copyEmail() {
  try { await navigator.clipboard.writeText(brand.email); toast(`Copied ${brand.email}`) }
  catch { toast(brand.email) }
}

/* ───── Command palette (⌘K / Ctrl K) ───── */
export function openPalette() { window.dispatchEvent(new Event('dv-palette')) }

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const input = useRef(null)
  const navigate = useNavigate()

  const items = useMemo(() => [
    { group: 'Pages', label: 'Home', to: '/' },
    { group: 'Pages', label: 'About', to: '/about' },
    { group: 'Pages', label: 'Services', to: '/services' },
    { group: 'Pages', label: 'Work', to: '/work' },
    { group: 'Pages', label: 'Insights', to: '/insights' },
    { group: 'Pages', label: 'FAQ', to: '/faq' },
    { group: 'Pages', label: 'Contact', to: '/contact' },
    ...services.map((s) => ({ group: 'Expertise', label: s.title, hint: s.short, to: `/expertise/${s.slug}` })),
    ...articles.map((a) => ({ group: 'Insights', label: a.title, hint: `${a.readTime} min read`, to: `/insights/${a.slug}` })),
    ...projects.map((p) => ({ group: 'Work', label: p.title, hint: `${p.discipline} · ${p.industry}`, to: p.detail ? `/work/${p.slug}` : '/work' })),
    { group: 'Actions', label: 'Copy email address', hint: brand.email, run: copyEmail },
    { group: 'Actions', label: 'Start a project', hint: 'Open the brief builder', to: '/contact' },
  ], [])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return items
    return items.filter((it) => `${it.label} ${it.hint ?? ''} ${it.group}`.toLowerCase().includes(term))
  }, [q, items])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o) }
      if (e.key === 'Escape') setOpen(false)
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('dv-palette', onOpen)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('dv-palette', onOpen) }
  }, [])

  useEffect(() => {
    if (open) { setQ(''); setI(0); setTimeout(() => input.current?.focus(), 30) }
  }, [open])

  const choose = (it) => {
    setOpen(false)
    if (it.run) it.run()
    else navigate(it.to)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((n) => Math.min(n + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setI((n) => Math.max(n - 1, 0)) }
    if (e.key === 'Enter' && results[i]) choose(results[i])
  }

  if (!open) return null
  let lastGroup = null
  return (
    <div className="palette" onClick={() => setOpen(false)}>
      <div className="palette__panel glass" role="dialog" aria-modal="true" aria-label="Search the site" onClick={(e) => e.stopPropagation()}>
        <div className="palette__search">
          <span aria-hidden="true">⌕</span>
          <input
            ref={input}
            value={q}
            onChange={(e) => { setQ(e.target.value); setI(0) }}
            onKeyDown={onKeyDown}
            placeholder="Search pages, services, projects…"
            aria-label="Search"
          />
          <kbd>esc</kbd>
        </div>
        <ul className="palette__list" role="listbox">
          {results.length === 0 && <li className="palette__empty">No matches for “{q}”</li>}
          {results.map((it, n) => {
            const header = it.group !== lastGroup ? (lastGroup = it.group) : null
            return (
              <li key={it.group + it.label} role="presentation">
                {header && <p className="palette__group">{header}</p>}
                <button
                  type="button"
                  role="option"
                  aria-selected={n === i}
                  className={`palette__item ${n === i ? 'is-active' : ''}`}
                  onMouseEnter={() => setI(n)}
                  onClick={() => choose(it)}
                >
                  <span>{it.label}</span>
                  {it.hint && <small>{it.hint}</small>}
                  <span className="palette__enter" aria-hidden="true">↵</span>
                </button>
              </li>
            )
          })}
        </ul>
        <div className="palette__foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>⌘</kbd><kbd>K</kbd> toggle</span></div>
      </div>
    </div>
  )
}

/* ───── Words light up one by one as you scroll through the paragraph ───── */
export function WordReveal({ text, className = '' }) {
  const ref = useRef(null)
  const [p, setP] = useState(reduced() ? 1 : 0)
  useEffect(() => {
    if (reduced()) return
    let raf
    const update = () => {
      const r = ref.current.getBoundingClientRect()
      const start = innerHeight * 0.85, end = innerHeight * 0.3
      setP(Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6))))
    }
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', on, { passive: true })
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])
  const words = text.split(' ')
  return (
    <p ref={ref} className={`word-reveal ${className}`}>
      <span className="sr-only">{text}</span>
      {words.map((w, n) => (
        <span key={n} aria-hidden="true" style={{ opacity: Math.min(1, Math.max(0.45, (p * words.length - n) * 0.9)) }}>{w} </span>
      ))}
    </p>
  )
}

/* ───── Sticky process: the big number follows you while the steps scroll past ───── */
export function StickyProcess() {
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)
  const refs = useRef([])
  const wrap = useRef(null)
  useEffect(() => {
    let raf
    // Pick the step whose centre is closest to the reading line (~45% down the screen),
    // so the highlight always matches the card next to the big sticky number.
    const update = () => {
      const line = innerHeight * 0.45
      let best = 0, bestD = Infinity
      refs.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const d = Math.abs(r.top + r.height / 2 - line)
        if (d < bestD) { bestD = d; best = i }
      })
      setActive(best)
      const w = wrap.current?.getBoundingClientRect()
      if (w) setProgress(Math.min(1, Math.max(0, (line - w.top) / Math.max(1, w.height))))
    }
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])
  const jump = (i) => refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  return (
    <div className="process" ref={wrap}>
      <div className="process__sticky">
        <div className="process__big" key={active}>0{active + 1}</div>
        <p className="process__name">{steps[active].title}</p>
        <div className="process__bar"><span style={{ transform: `scaleY(${progress})` }} /></div>
        <div className="process__dots">
          {steps.map((st, i) => (
            <button key={st.title} type="button" className={i === active ? 'is-active' : i < active ? 'is-done' : ''} onClick={() => jump(i)} aria-label={`Go to step ${i + 1}: ${st.title}`}>
              <span>{String(i + 1).padStart(2, '0')}</span>{st.title}
            </button>
          ))}
        </div>
      </div>
      <ol className="process__steps">
        {steps.map((s, n) => (
          <li key={s.title} ref={(el) => { refs.current[n] = el }} data-i={n} className={`process__step glass ${n === active ? 'is-active' : n < active ? 'is-past' : ''}`} onClick={() => jump(n)}>
            <span className="process__num">Step 0{n + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul>{s.output.map((o) => <li key={o}>{o}</li>)}</ul>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ───── Team matrix: one dot per specialist; hover a role to light it up ───── */
export function TeamMatrix() {
  const [hover, setHover] = useState(null)
  const total = teamComposition.reduce((n, r) => n + r.count, 0)
  const dots = teamComposition.flatMap((r) => Array.from({ length: r.count }, () => r.role))
  return (
    <div className="matrix glass">
      <div className="matrix__total">
        <strong>{total}</strong>
        <span>specialists under one roof</span>
      </div>
      <div className="matrix__dots" onPointerLeave={() => setHover(null)}>
        {dots.map((role, n) => (
          <span
            key={n}
            className={`matrix__dot ${hover && hover !== role ? 'is-dim' : ''} ${hover === role ? 'is-on' : ''}`}
            style={{ '--n': n }}
            onPointerEnter={() => setHover(role)}
            title={role}
          />
        ))}
      </div>
      <div className="matrix__legend">
        {teamComposition.map((r) => (
          <button
            key={r.role}
            type="button"
            className={`matrix__role ${hover === r.role ? 'is-on' : ''}`}
            onPointerEnter={() => setHover(r.role)}
            onPointerLeave={() => setHover(null)}
            onFocus={() => setHover(r.role)}
            onBlur={() => setHover(null)}
          >
            <strong>{r.count}</strong>
            <span>{r.role}</span>
            <small>{r.note}</small>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ───── FAQ with live search and smooth accordion ───── */
export function FAQList({ limit }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(0)
  const term = q.trim().toLowerCase()
  const list = allFaqs.filter((f) => !term || `${f.q} ${f.a} ${f.tags.join(' ')}`.toLowerCase().includes(term)).slice(0, limit ?? allFaqs.length)
  const mark = (text) => {
    if (!term) return text
    const at = text.toLowerCase().indexOf(term)
    if (at < 0) return text
    return <>{text.slice(0, at)}<mark>{text.slice(at, at + term.length)}</mark>{text.slice(at + term.length)}</>
  }
  return (
    <div className="faq">
      {!limit && (
        <label className="faq__search glass">
          <span aria-hidden="true">⌕</span>
          <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(0) }} placeholder="Search questions — try “website” or “price”" aria-label="Search questions" />
          {q && <button type="button" onClick={() => setQ('')} aria-label="Clear search">✕</button>}
        </label>
      )}
      <div className="faq__list">
        {list.length === 0 && <p className="muted">No answers match “{q}”. Ask us directly at {brand.email}.</p>}
        {list.map((f, n) => (
          <div key={f.q} className={`faq__item ${open === n ? 'is-open' : ''}`}>
            <button type="button" className="faq__q" aria-expanded={open === n} onClick={() => setOpen(open === n ? -1 : n)}>
              <span className="faq__num">{String(n + 1).padStart(2, '0')}</span>
              <span>{mark(f.q)}</span>
              <span className="faq__icon" aria-hidden="true" />
            </button>
            <div className="faq__a"><div><p>{mark(f.a)}</p></div></div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ───── Section wrapper with a heading, reused on inner pages ───── */
export function PageIntro({ tag, title, lead }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Reveal><p className="chapter-tag"><span>{tag[0]}</span>{tag[1]}</p></Reveal>
        <Reveal as="h1" className="page-hero__title" delay={80}>{title}</Reveal>
        {lead && <Reveal as="p" className="lead page-hero__lead" delay={160}>{lead}</Reveal>}
      </div>
    </section>
  )
}
