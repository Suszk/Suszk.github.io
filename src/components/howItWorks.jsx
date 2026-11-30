import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Counter } from './fx.jsx'

/* ═════════ Real text analysis (runs in the browser on the example copy) ═════════ */
function syllables(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, '')
  if (!w) return 0
  if (w.length <= 3) return 1
  const m = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '').match(/[aeiouy]{1,2}/g)
  return Math.max(1, m ? m.length : 1)
}
export function analyse(text) {
  const words = text.match(/[A-Za-z’']+/g) || []
  const sentences = Math.max(1, (text.match(/[.!?]+/g) || []).length)
  const syl = words.reduce((n, w) => n + syllables(w), 0)
  const wps = words.length / sentences
  const flesch = Math.round(206.835 - 1.015 * wps - 84.6 * (syl / Math.max(1, words.length)))
  const long = words.filter((w) => syllables(w) >= 3).length
  const firstSentence = text.split(/[.!?]/)[0] || ''
  return {
    words: words.length,
    wps: Math.round(wps * 10) / 10,
    flesch: Math.max(0, Math.min(100, flesch)),
    longWords: long,
    seconds: Math.max(1, Math.round((words.length / 238) * 60)),
    hookQuestion: /\?/.test(firstSentence + '?') && /\?/.test(text.slice(0, firstSentence.length + 1)),
    talksToYou: /\b(you|your)\b/i.test(text),
    hasAction: /\b(tap|get|see|book|try|start|shop|swipe|call|claim)\b/i.test(text),
  }
}
const grade = (f) => (f >= 70 ? 'Easy' : f >= 50 ? 'OK' : f >= 30 ? 'Hard' : 'Very hard')

export function AnalysisTable({ before, after }) {
  const a = analyse(before), b = analyse(after)
  const rows = [
    ['Readability (Flesch, higher = easier)', `${a.flesch} · ${grade(a.flesch)}`, `${b.flesch} · ${grade(b.flesch)}`, b.flesch > a.flesch],
    ['Words per sentence', a.wps, b.wps, b.wps < a.wps],
    ['Long words (3+ syllables)', a.longWords, b.longWords, b.longWords < a.longWords],
    ['Talks to “you”', a.talksToYou ? 'Yes' : 'No', b.talksToYou ? 'Yes' : 'No', b.talksToYou && !a.talksToYou],
    ['Clear action', a.hasAction ? 'Yes' : 'No', b.hasAction ? 'Yes' : 'No', b.hasAction && !a.hasAction],
  ]
  return (
    <div className="analysis">
      <div className="analysis__head"><span>Live text analysis</span><span>Before</span><span>After</span></div>
      {rows.map(([k, x, y, better]) => (
        <div key={k} className="analysis__row"><span>{k}</span><span className="analysis__before">{x}</span><span className={`analysis__after ${better ? 'is-better' : ''}`}>{y}</span></div>
      ))}
      <p className="analysis__note">Calculated live from the copy above — not estimates.</p>
    </div>
  )
}

/* ═════════ Rich example renderers ═════════ */
function Bars({ scores }) {
  const [after, setAfter] = useState(false)
  return (
    <div className="ex-bars">
      <div className="ex-toggle" role="group" aria-label="Show before or after">
        <button type="button" className={!after ? 'is-active' : ''} onClick={() => setAfter(false)}>Before</button>
        <button type="button" className={after ? 'is-active' : ''} onClick={() => setAfter(true)}>After</button>
      </div>
      {scores.map((s) => {
        const v = after ? s.after : s.before
        return (
          <div key={s.name} className="ex-bars__row">
            <span>{s.name}</span>
            <div className="ex-bars__track"><span className={after ? 'is-after' : ''} style={{ width: `${v}%` }} /></div>
            <strong>{v}</strong>
          </div>
        )
      })}
    </div>
  )
}
function Pillars({ pillars }) {
  return (
    <div className="ex-pillars">
      <div className="ex-pillars__bar">{pillars.map((p, i) => <span key={p.name} style={{ flex: p.share, '--i': i }} title={`${p.name} ${p.share}%`} />)}</div>
      <ul>{pillars.map((p, i) => <li key={p.name} style={{ '--i': i }}><i /> {p.name} <strong>{p.share}%</strong></li>)}</ul>
    </div>
  )
}
function Flow({ flow }) {
  return (
    <div className="ex-flow">
      <div className="ex-flow__idea">{flow.idea}</div>
      <div className="ex-flow__out">{flow.outputs.map((o, i) => <span key={o} style={{ '--i': i }}>{o}</span>)}</div>
    </div>
  )
}
function AB({ ab, unit }) {
  const max = Math.max(...ab.map((x) => x.value))
  return (
    <div className="ex-ab">
      {ab.map((x) => (
        <div key={x.name} className={`ex-ab__row ${x.value === max ? 'is-win' : ''}`}>
          <span>{x.name}</span>
          <div className="ex-ab__track"><span style={{ width: `${(x.value / max) * 100}%` }} /></div>
          <strong>{x.value}<small> {unit}</small></strong>
        </div>
      ))}
    </div>
  )
}

export function RichExample({ ex }) {
  return (
    <div className="example">
      <span className="example__label">{ex.label}</span>
      {ex.text && <p className="example__text">{ex.text}</p>}
      {ex.list && <ul className="example__list">{ex.list.map((l) => <li key={l}>{l}</li>)}</ul>}
      {ex.scores && <Bars scores={ex.scores} />}
      {ex.pillars && <Pillars pillars={ex.pillars} />}
      {ex.flow && <Flow flow={ex.flow} />}
      {ex.ab && <AB ab={ex.ab} unit={ex.unit} />}
      {ex.before && (
        <div className="example__ba">
          <div><span>Before</span><p>{ex.before}</p></div>
          <div className="is-after"><span>After</span><p>{ex.after}</p></div>
        </div>
      )}
      {ex.analyse && <AnalysisTable before={ex.before} after={ex.after} />}
      {ex.tag && <span className="example__tag">{ex.tag}</span>}
    </div>
  )
}

/* ═════════ Step slider — swipe, drag, arrows, scrubber, keyboard ═════════ */
/* Scroll-pinned sequence: the section sticks while you scroll, and the scroll position picks the active item. */
export function useMedia(q) {
  const [ok, setOk] = useState(() => typeof window !== 'undefined' && matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q); const on = () => setOk(m.matches)
    m.addEventListener('change', on); return () => m.removeEventListener('change', on)
  }, [q])
  return ok
}
export function useScrollPin(count, enabled = true) {
  const wrap = useRef(null)
  const [at, setAt] = useState(0)
  const [p, setP] = useState(0)
  useEffect(() => {
    if (!enabled) return
    let raf
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = wrap.current; if (!el) return
        const r = el.getBoundingClientRect()
        const total = Math.max(1, r.height - innerHeight)
        const prog = Math.min(1, Math.max(0, -r.top / total))
        setP(prog)
        setAt(Math.min(count - 1, Math.floor(prog * count)))
      })
    }
    on()
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [count, enabled])
  const go = (i) => {
    const el = wrap.current; if (!el) return
    const r = el.getBoundingClientRect()
    const total = Math.max(1, r.height - innerHeight)
    scrollTo({ top: scrollY + r.top + total * ((i + 0.5) / count), behavior: 'smooth' })
  }
  return { wrap, at, p, go }
}

export function StepSlider({ steps, title, aside }) {
  const pinned = useMedia('(min-width: 900px)')
  const { wrap, at, p, go } = useScrollPin(steps.length, pinned)

  if (!pinned) {
    return (
      <div className="steps-stack">
        <div className="sp-head">{title}{aside && <p className="section__aside">{aside}</p>}</div>
        {steps.map((s, i) => (
          <article key={s.title} className="pstep glass">
            <span className="slide__num">Step {i + 1}</span>
            <h3>{s.title}</h3>
            <p className="slide__plain">{s.plain}</p>
            {s.why && <p className="slide__why"><strong>Why it matters:</strong> {s.why}</p>}
            <RichExample ex={s.example} />
          </article>
        ))}
      </div>
    )
  }

  const s = steps[at]
  return (
    <div className="sp" ref={wrap} style={{ '--n': steps.length }}>
      <div className="sp__sticky">
        <aside className="sp__rail">
          <div className="sp-head">{title}</div>
          <ol className="sp__list">
            <span className="sp__line" aria-hidden="true"><i style={{ transform: `scaleY(${p})` }} /></span>
            {steps.map((st, i) => (
              <li key={st.title}>
                <button type="button" className={i === at ? 'is-active' : i < at ? 'is-done' : ''} onClick={() => go(i)}>
                  <span>{i < at ? '✓' : i + 1}</span>{st.title}
                </button>
              </li>
            ))}
          </ol>
          <p className="sp__hint">Keep scrolling. Each step locks in place.</p>
        </aside>
        <article className="sp__card glass" key={s.title} aria-live="polite">
          <div className="sp__copy">
            <span className="slide__num">Step {at + 1} of {steps.length}</span>
            <h3>{s.title}</h3>
            <p className="slide__plain">{s.plain}</p>
            {s.why && <p className="slide__why"><strong>Why it matters:</strong> {s.why}</p>}
          </div>
          <div className="sp__ex"><RichExample ex={s.example} /></div>
        </article>
      </div>
    </div>
  )
}

/* ═════════ Makeovers: bad → better, with analysis ═════════ */
const siteIssues = [
  { n: 1, x: 50, y: 22, issue: 'Vague headline — “Welcome to our website” says nothing.', fix: 'Say what you do and for whom in one line.' },
  { n: 2, x: 82, y: 9, issue: 'Seven menu items fight for attention.', fix: 'Four items, one highlighted button.' },
  { n: 3, x: 50, y: 46, issue: 'Huge slider image (4 MB) slows the page and hides the message.', fix: 'Compressed hero with the message on top.' },
  { n: 4, x: 22, y: 78, issue: 'Tiny grey “Submit” button below the fold.', fix: 'Big, high-contrast “Get a free quote” above the fold.' },
  { n: 5, x: 78, y: 78, issue: 'No proof — no clients, numbers or reviews.', fix: 'Client logos and one strong number near the top.' },
]
const siteMetrics = [
  { label: 'Time to understand the offer', before: 9, after: 3, suffix: 's', lower: true },
  { label: 'Visitors leaving immediately', before: 72, after: 41, suffix: '%', lower: true },
  { label: 'Visitors who click the main button', before: 1.2, after: 4.8, suffix: '%', lower: false },
  { label: 'Page weight', before: 8.2, after: 1.4, suffix: ' MB', lower: true },
]

function BadSite() {
  return (
    <div className="mock mock--bad">
      <div className="mock-bad__nav"><span className="mock-bad__logo">LOGO</span><span>Home</span><span>About Us</span><span>Company</span><span>Products</span><span>Media</span><span>Careers</span><span>Contact</span></div>
      <div className="mock-bad__slider"><span>◀</span><div><b>WELCOME TO OUR WEBSITE</b><small>We are a leading provider of innovative, end-to-end solutions for all your needs.</small></div><span>▶</span></div>
      <div className="mock-bad__cols"><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our company was established with a vision to provide quality services…</p><p>News: Our team attended an event. Read more about our latest activities and updates in the media section.</p></div>
      <div className="mock-bad__foot"><button type="button" tabIndex={-1}>Submit</button><span>© All rights reserved</span></div>
    </div>
  )
}
function GoodSite() {
  return (
    <div className="mock mock--good">
      <div className="mock-good__nav"><span className="mock-good__logo">brand</span><span>Services</span><span>Work</span><span>About</span><span className="mock-good__btn">Get a free quote</span></div>
      <div className="mock-good__hero">
        <div>
          <b>Exhibition stands that bring you leads, not just visitors.</b>
          <small>Designed, built and run by one team in the UAE.</small>
          <span className="mock-good__cta">Get a free quote →</span>
        </div>
        <span className="mock-good__img" />
      </div>
      <div className="mock-good__proof"><span>Trusted by</span><i>Client A</i><i>Client B</i><i>Client C</i><i>Client D</i><strong>★★★★★ client rating</strong></div>
    </div>
  )
}

function WebsiteMakeover() {
  const [side, setSide] = useState('before')
  const pins = true
  const [open, setOpen] = useState(1)
  const isBefore = side === 'before'
  return (
    <div className="makeover">
      <div className="makeover__bar">
        <div className="ex-toggle ex-toggle--lg" role="group" aria-label="Before or after">
          <button type="button" className={isBefore ? 'is-active' : ''} onClick={() => setSide('before')}>Before</button>
          <button type="button" className={!isBefore ? 'is-active' : ''} onClick={() => setSide('after')}>After</button>
        </div>
        <span className="makeover__tip">{isBefore ? 'Hover the red pins to see what was wrong.' : 'The same page after our fixes.'}</span>
      </div>
      <div className="makeover__grid">
        <div className="makeover__screen glass">
          <div className="browser__bar"><i /><i /><i /><span>{isBefore ? 'old-site.com' : 'new-site.com'}</span></div>
          <div className="makeover__view">
            {isBefore ? <BadSite /> : <GoodSite />}
            {pins && isBefore && siteIssues.map((s) => (
              <button key={s.n} type="button" className={`pin ${open === s.n ? 'is-on' : ''}`} style={{ left: `${s.x}%`, top: `${s.y}%` }} onClick={() => setOpen(s.n)} onPointerEnter={() => setOpen(s.n)}>{s.n}</button>
            ))}
            {pins && !isBefore && [[25, 30], [86, 10], [25, 58], [55, 86]].map(([x, y], i) => <span key={i} className="pin pin--good" style={{ left: `${x}%`, top: `${y}%` }}>✓</span>)}
          </div>
        </div>
        <div className="makeover__side">
          <p className="eyebrow">{isBefore ? 'What we found' : 'What we changed'}</p>
          <ol className="issues">
            {siteIssues.map((s) => (
              <li key={s.n} className={open === s.n ? 'is-on' : ''} onPointerEnter={() => setOpen(s.n)}>
                <span className="issues__n">{s.n}</span>
                <div><p>{isBefore ? s.issue : s.fix}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Metrics rows={siteMetrics} />
      <p className="demo__hint">Illustrative example of our audit method. Numbers show the kind of change a fix like this typically brings.</p>
    </div>
  )
}

const postBefore = 'We are excited to announce that our company has launched a new and innovative skincare product which is now available for purchase on our official website. Please visit our website to learn more about this product and its features. Thank you.'
const postAfter = 'Dry skin by noon? This serum fixes that before lunch. ☀️ Three plant oils. Zero fuss. Tap to see how it works.'
const postMetrics = [
  { label: 'Watched past the first 3 seconds', before: 18, after: 46, suffix: '%', lower: false },
  { label: 'Saves per 1,000 views', before: 4, after: 19, suffix: '', lower: false },
  { label: 'Profile visits per 1,000 views', before: 6, after: 22, suffix: '', lower: false },
]
function PostCard({ text, bad }) {
  return (
    <div className={`post ${bad ? 'post--bad' : 'post--good'}`}>
      <div className="post__head"><span className="post__avatar" /> <strong>yourbrand</strong><small>Sponsored</small></div>
      <div className="post__media">{bad ? <span className="post__stock">STOCK PHOTO<br />+ LOGO</span> : <span className="post__hero"><b>Dry skin by noon?</b><small>Fixed before lunch.</small></span>}</div>
      <p className="post__text">{text}</p>
    </div>
  )
}
function ContentMakeover() {
  return (
    <div className="makeover">
      <div className="makeover__posts">
        <div><p className="eyebrow">Before</p><PostCard text={postBefore} bad /></div>
        <div className="makeover__arrow" aria-hidden="true">→</div>
        <div><p className="eyebrow">After</p><PostCard text={postAfter} /></div>
      </div>
      <div className="makeover__fixes">
        {[
          ['Hook', 'Opens with the customer’s problem, not “we are excited”.'],
          ['Length', '20 words, readable in a 3-second scroll.'],
          ['Visual', 'Headline sits in the image, so it works on mute.'],
          ['Action', 'One clear next step.'],
        ].map(([k, v]) => <div key={k} className="fix glass"><strong>{k}</strong><span>{v}</span></div>)}
      </div>
      <AnalysisTable before={postBefore} after={postAfter} />
      <Metrics rows={postMetrics} />
      <p className="demo__hint">The text analysis is calculated live from the two captions. Engagement numbers are illustrative of a typical rewrite test.</p>
    </div>
  )
}

function Metrics({ rows }) {
  return (
    <div className="metrics glass">
      <div className="metrics__head"><span>Result (illustrative)</span><span>Before</span><span>After</span><span>Change</span></div>
      {rows.map((r) => {
        const change = r.lower ? Math.round(((r.before - r.after) / r.before) * 100) : Math.round(((r.after - r.before) / r.before) * 100)
        return (
          <div key={r.label} className="metrics__row">
            <span>{r.label}</span>
            <span className="metrics__before">{r.before}{r.suffix}</span>
            <span className="metrics__after"><Counter value={r.after} suffix={r.suffix} /></span>
            <span className="metrics__chg">{r.lower ? '↓' : '↑'} {change}%</span>
          </div>
        )
      })}
    </div>
  )
}

/* ---------- Digital: funnel makeover ---------- */
const funnelBefore = [['Visitors', 10000], ['Enquiries', 120], ['Customers', 12]]
const funnelAfter = [['Visitors', 10000], ['Enquiries', 480], ['Customers', 58]]
const funnelMetrics = [
  { label: 'Cost per enquiry (AED)', before: 210, after: 52, suffix: '', lower: true },
  { label: 'Visitors who enquire', before: 1.2, after: 4.8, suffix: '%', lower: false },
  { label: 'Return on ad spend', before: 1.4, after: 4.1, suffix: 'x', lower: false },
]
function Funnel({ rows, good }) {
  const max = Math.log10(rows[0][1])
  return (
    <div className={`funnel ${good ? 'funnel--good' : ''}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="funnel__row">
          <span>{k}</span>
          <div className="funnel__bar"><i style={{ width: `${Math.max(8, (Math.log10(v) / max) * 100)}%` }} /></div>
          <b>{v.toLocaleString()}</b>
        </div>
      ))}
    </div>
  )
}
function FunnelMakeover() {
  return (
    <div className="makeover">
      <div className="makeover__posts">
        <div className="glass funnel__card"><p className="eyebrow">Before · AED 25k/month</p><Funnel rows={funnelBefore} /></div>
        <div className="makeover__arrow" aria-hidden="true">→</div>
        <div className="glass funnel__card"><p className="eyebrow">After · same budget</p><Funnel rows={funnelAfter} good /></div>
      </div>
      <div className="makeover__fixes">
        {[
          ['Landing pages', 'Ads went to the homepage. Now each campaign has its own page.'],
          ['Tracking', 'Every enquiry is traced back to the ad or keyword that brought it.'],
          ['Shorter form', '11 fields cut to 4, plus a one-tap WhatsApp button.'],
          ['Fast follow-up', 'Leads alert sales instantly; reply within 5 minutes.'],
        ].map(([k, v]) => <div key={k} className="fix glass"><strong>{k}</strong><span>{v}</span></div>)}
      </div>
      <Metrics rows={funnelMetrics} />
      <p className="demo__hint">Illustrative example of a typical funnel audit for a UAE service business.</p>
    </div>
  )
}

/* ---------- Digital: budget planner demo ---------- */
const CHANNELS = [
  { id: 'search', name: 'Google Search ads', cpc: 3, conv: 0.12, note: 'People already searching for you' },
  { id: 'social', name: 'Meta & LinkedIn ads', cpc: 1, conv: 0.05, note: 'Reach new audiences' },
  { id: 'seo', name: 'SEO content', cpc: 1, conv: 0.06, note: 'Compounds month after month' },
  { id: 'email', name: 'Email & remarketing', cpc: 1.5, conv: 0.08, note: 'Bring visitors back' },
]
export function BudgetDemo() {
  const [budget, setBudget] = useState(20000)
  const [mix, setMix] = useState({ search: 40, social: 30, seo: 20, email: 10 })
  const total = Object.values(mix).reduce((a, b) => a + b, 0) || 1
  const rows = CHANNELS.map((c) => {
    const spend = (budget * mix[c.id]) / total
    const clicks = spend / c.cpc
    return { ...c, spend, clicks, leads: clicks * c.conv }
  })
  const leads = rows.reduce((a, r) => a + r.leads, 0)
  const clicks = rows.reduce((a, r) => a + r.clicks, 0)
  const maxL = Math.max(...rows.map((r) => r.leads), 1)
  return (
    <div className="budget glass">
      <div className="budget__controls">
        <label className="budget__total">
          <span>Monthly budget</span>
          <strong>AED {budget.toLocaleString()}</strong>
          <input type="range" min="5000" max="60000" step="1000" value={budget} onChange={(e) => setBudget(+e.target.value)} style={{ '--p': `${((budget - 5000) / 55000) * 100}%` }} className="journey__range" aria-label="Monthly budget" />
        </label>
        <p className="eyebrow">Channel mix · drag to rebalance</p>
        {CHANNELS.map((c) => (
          <label key={c.id} className="budget__ch">
            <span><b>{c.name}</b><small>{c.note}</small></span>
            <input type="range" min="0" max="100" value={mix[c.id]} onChange={(e) => setMix({ ...mix, [c.id]: +e.target.value })} className="journey__range" style={{ '--p': `${mix[c.id]}%` }} aria-label={c.name} />
            <em>{Math.round((mix[c.id] / total) * 100)}%</em>
          </label>
        ))}
      </div>
      <div className="budget__out">
        <div className="budget__kpis">
          <div><small>Visits</small><b>{Math.round(clicks).toLocaleString()}</b></div>
          <div><small>Enquiries</small><b>{Math.round(leads)}</b></div>
          <div><small>Cost per enquiry</small><b>AED {Math.round(budget / Math.max(leads, 1))}</b></div>
        </div>
        <p className="eyebrow">Enquiries by channel</p>
        {rows.map((r) => (
          <div key={r.id} className="budget__bar"><span>{r.name}</span><div><i style={{ width: `${(r.leads / maxL) * 100}%` }} /></div><b>{Math.round(r.leads)}</b></div>
        ))}
        <p className="demo__hint">Illustrative example to show how budget and mix work together. Real results depend on your market; we plan with your own data.</p>
      </div>
    </div>
  )
}

export function Makeover({ type }) {
  const content = useMemo(() => (type === 'website' ? <WebsiteMakeover /> : type === 'funnel' ? <FunnelMakeover /> : <ContentMakeover />), [type])
  return (
    <>
      {content}
      <div className="makeover__cta glass">
        <div><strong>Want this analysis for your {type === 'website' ? 'website' : type === 'funnel' ? 'marketing' : 'content'}?</strong><span>We’ll send a free mini-audit within 48 hours.</span></div>
        <Link to="/contact" className="btn btn--accent">Get my free audit</Link>
      </div>
    </>
  )
}
