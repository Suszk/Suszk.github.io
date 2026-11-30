import { useEffect, useRef, useState } from 'react'
import Img from './Img.jsx'
import { finePointer } from './fx.jsx'

const IMG = (name) => `${import.meta.env.BASE_URL}media/${name}.webp`

/* ───── Example card used inside the stepper ───── */
function Example({ ex }) {
  return (
    <div className="example">
      <span className="example__label">{ex.label}</span>
      {ex.text && <p className="example__text">{ex.text}</p>}
      {ex.list && <ul className="example__list">{ex.list.map((l) => <li key={l}>{l}</li>)}</ul>}
      {ex.before && (
        <div className="example__ba">
          <div><span>Before</span><p>{ex.before}</p></div>
          <div className="is-after"><span>After</span><p>{ex.after}</p></div>
        </div>
      )}
      {ex.tag && <span className="example__tag">{ex.tag}</span>}
    </div>
  )
}

/* ───── Click-through process with an example for every step ───── */
export function ProcessStepper({ steps }) {
  const [at, setAt] = useState(0)
  const [auto, setAuto] = useState(true)
  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setAt((n) => (n + 1) % steps.length), 5000)
    return () => clearInterval(t)
  }, [auto, steps.length])
  const pick = (n) => { setAt(n); setAuto(false) }
  const s = steps[at]
  return (
    <div className="stepper">
      <ol className="stepper__rail" role="tablist" aria-label="Process steps">
        {steps.map((st, n) => (
          <li key={st.title}>
            <button type="button" role="tab" aria-selected={n === at} className={`${n === at ? 'is-active' : ''} ${n < at ? 'is-done' : ''}`} onClick={() => pick(n)}>
              <span className="stepper__dot">{n < at ? '✓' : n + 1}</span>
              <span className="stepper__name">{st.title}</span>
            </button>
          </li>
        ))}
        <span className="stepper__progress" style={{ transform: `scaleX(${at / (steps.length - 1)})` }} aria-hidden="true" />
      </ol>
      <div className="stepper__panel glass" key={at} role="tabpanel">
        <div className="stepper__copy">
          <p className="eyebrow">Step {at + 1} of {steps.length}</p>
          <h3>{s.title}</h3>
          <p className="stepper__plain">{s.plain}</p>
          <div className="stepper__nav">
            <button type="button" className="btn btn--glass btn--sm" onClick={() => pick((at - 1 + steps.length) % steps.length)}>← Back</button>
            <button type="button" className="btn btn--accent btn--sm" onClick={() => pick((at + 1) % steps.length)}>{at === steps.length - 1 ? 'Start again' : 'Next step →'}</button>
          </div>
        </div>
        <Example ex={s.example} />
      </div>
      {auto && <p className="stepper__hint">Playing automatically — click any step to take control.</p>}
    </div>
  )
}

/* ───── Production pipeline: hover / click a stage ───── */
export function Pipeline({ data }) {
  const [at, setAt] = useState(0)
  return (
    <div className="pipeline">
      <div className="pipeline__track">
        {data.stages.map((st, n) => (
          <button
            key={st.name}
            type="button"
            className={`pipeline__stage glass ${n === at ? 'is-active' : ''} ${n < at ? 'is-done' : ''}`}
            onClick={() => setAt(n)}
            onPointerEnter={() => setAt(n)}
          >
            <span className="pipeline__num">0{n + 1}</span>
            <strong>{st.name}</strong>
            <ul>{st.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </button>
        ))}
        <div className="pipeline__line" aria-hidden="true"><span style={{ transform: `scaleX(${(at + 1) / data.stages.length})` }} /></div>
      </div>
    </div>
  )
}

/* ───── Draggable before/after comparison ───── */
export function Compare({ before, after, labels = ['Before', 'After'], start = 50 }) {
  const ref = useRef(null)
  const [pos, setPos] = useState(start)
  const drag = useRef(false)
  const set = (clientX) => {
    const r = ref.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }
  return (
    <div
      ref={ref}
      className="compare"
      onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); set(e.clientX) }}
      onPointerMove={(e) => { if (drag.current || finePointer()) set(e.clientX) }}
      onPointerUp={() => { drag.current = false }}
      data-cursor="Drag"
    >
      <div className="compare__layer">{after}</div>
      <div className="compare__layer compare__layer--before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>{before}</div>
      <div className="compare__handle" style={{ left: `${pos}%` }} aria-hidden="true"><span>⟷</span></div>
      <span className="compare__tag compare__tag--l">{labels[0]}</span>
      <span className="compare__tag compare__tag--r">{labels[1]}</span>
      <input className="sr-only" type="range" min="0" max="100" value={Math.round(pos)} onChange={(e) => setPos(+e.target.value)} aria-label="Compare before and after" />
    </div>
  )
}

/* ───── Demo: copy rewrite (creative) ───── */
const rewrites = [
  { tab: 'Headline', before: 'We offer high-quality products at competitive prices.', after: 'Skincare that actually listens to your skin.' },
  { tab: 'Button', before: 'Submit', after: 'Get my free quote' },
  { tab: 'About us', before: 'We are a leading provider of innovative, end-to-end solutions.', after: 'We help brands sound like themselves — and get noticed for it.' },
]
export function RewriteDemo() {
  const [t, setT] = useState(0)
  return (
    <div className="demo">
      <div className="demo__tabs" role="tablist">
        {rewrites.map((r, n) => <button key={r.tab} type="button" role="tab" aria-selected={n === t} className={n === t ? 'is-active' : ''} onClick={() => setT(n)}>{r.tab}</button>)}
      </div>
      <Compare
        key={t}
        labels={['Generic', 'On-brand']}
        before={<div className="copy-card copy-card--before"><p>{rewrites[t].before}</p></div>}
        after={<div className="copy-card copy-card--after"><p>{rewrites[t].after}</p></div>}
      />
      <p className="demo__hint">Drag (or move your mouse) across the card to see the rewrite.</p>
    </div>
  )
}

/* ───── Demo: interactive content calendar (digital) ───── */
const posts = [
  { day: 'Mon', ch: 'Instagram', type: 'Reel', title: '3 ingredients to avoid', hook: 'Stop putting this on your face.', pillar: 'Ingredients' },
  { day: 'Tue', ch: 'LinkedIn', type: 'Post', title: 'Why we test on skin, not claims', hook: 'Marketing says “clinically proven”. Here’s what that really means.', pillar: 'Results' },
  { day: 'Wed', ch: 'Instagram', type: 'Carousel', title: 'The 5-minute morning ritual', hook: 'Swipe for the routine our founder swears by.', pillar: 'Rituals' },
  { day: 'Thu', ch: 'TikTok', type: 'Video', title: 'Myth vs fact: oily skin', hook: 'Oily skin doesn’t need less moisture. It needs the right one.', pillar: 'Ingredients' },
  { day: 'Fri', ch: 'Stories', type: 'Story', title: 'Customer before / after', hook: '“My skin hasn’t felt this calm in years.” — Sara', pillar: 'Community' },
  { day: 'Sun', ch: 'Email', type: 'Newsletter', title: 'Weekly skin tip', hook: 'One small change for softer skin this week.', pillar: 'Rituals' },
]
const pillarColor = { Ingredients: '#0d0d0d', Results: '#6b6b6b', Rituals: '#b9b6ad', Community: '#ccff00' }
export function CalendarDemo() {
  const [sel, setSel] = useState(0)
  const p = posts[sel]
  return (
    <div className="demo calendar">
      <div className="calendar__grid">
        {posts.map((x, n) => (
          <button key={x.day} type="button" className={`calendar__cell glass ${n === sel ? 'is-active' : ''}`} onClick={() => setSel(n)} onPointerEnter={() => setSel(n)}>
            <span className="calendar__day">{x.day}</span>
            <span className="calendar__dot" style={{ background: pillarColor[x.pillar] }} />
            <strong>{x.type}</strong>
            <small>{x.ch}</small>
          </button>
        ))}
      </div>
      <div className="calendar__preview glass" key={sel}>
        <div className="phone">
          <div className="phone__bar"><span className="phone__avatar" /> yourbrand · {p.ch}</div>
          <div className="phone__media"><span>{p.type}</span><strong>{p.title}</strong></div>
          <p className="phone__hook">{p.hook}</p>
        </div>
        <div className="calendar__meta">
          <p className="eyebrow">Example post</p>
          <h3>{p.title}</h3>
          <p>Pillar: <strong>{p.pillar}</strong> · Format: <strong>{p.type}</strong> · Channel: <strong>{p.ch}</strong></p>
          <div className="calendar__legend">
            {Object.entries(pillarColor).map(([k, c]) => <span key={k}><i style={{ background: c }} />{k}</span>)}
          </div>
        </div>
      </div>
      <p className="demo__hint">An example week for a skincare brand. Hover a day to preview the post.</p>
    </div>
  )
}

/* ───── Demo: wireframe → design (website) ───── */
export function WireframeDemo() {
  const [design, setDesign] = useState(false)
  return (
    <div className="demo">
      <div className="demo__tabs">
        <button type="button" className={!design ? 'is-active' : ''} onClick={() => setDesign(false)}>1 · Wireframe</button>
        <button type="button" className={design ? 'is-active' : ''} onClick={() => setDesign(true)}>2 · Final design</button>
      </div>
      <div className={`browser ${design ? 'is-design' : ''}`} onClick={() => setDesign((d) => !d)} data-cursor="Flip">
        <div className="browser__bar"><i /><i /><i /><span>yourbrand.com</span></div>
        <div className="browser__page">
          <div className="wf wf--nav"><span className="wf__logo">brand</span><span className="wf__links" /><span className="wf__btn">Get a quote</span></div>
          <div className="wf wf--hero">
            <div><span className="wf__h1">Clear headline that says what you do</span><span className="wf__p" /><span className="wf__btn wf__btn--lg">Primary action</span></div>
            <span className="wf__img" />
          </div>
          <div className="wf wf--cards"><span /><span /><span /></div>
        </div>
        <span className="browser__flag">{design ? 'Design' : 'Wireframe'} · click to flip</span>
      </div>
      <p className="demo__hint">We agree on layout in grey boxes first — then add your brand. Click the page to flip.</p>
    </div>
  )
}

/* ───── Demo: drawing → finished space (interiors) ───── */
export function BlueprintDemo() {
  const src = IMG('int-1')
  return (
    <div className="demo">
      <Compare
        start={55}
        labels={['Drawing', 'Finished']}
        before={<div className="blueprint"><Img src={src} alt="Interior as a technical drawing" /></div>}
        after={<Img src={src} alt="Finished interior" className="compare__img" />}
      />
      <p className="demo__hint">Drag to go from technical drawing to finished space.</p>
    </div>
  )
}

/* ───── Demo: 3D packaging box with mouse tracking (product) ───── */
const finishes = [
  { id: 'white', name: 'Minimal white' },
  { id: 'kraft', name: 'Kraft & natural' },
  { id: 'bold', name: 'Bold colour' },
]
export function BoxDemo() {
  const [fin, setFin] = useState('white')
  const [rot, setRot] = useState({ x: -18, y: 32 })
  const [open, setOpen] = useState(false)
  const stage = useRef(null)
  const onMove = (e) => {
    const r = stage.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setRot({ x: -18 - py * 40, y: 32 + px * 120 })
  }
  return (
    <div className="demo">
      <div className="demo__tabs">
        {finishes.map((f) => <button key={f.id} type="button" className={fin === f.id ? 'is-active' : ''} onClick={() => setFin(f.id)}>{f.name}</button>)}
        <button type="button" className={open ? 'is-active' : ''} onClick={() => setOpen((o) => !o)}>{open ? 'Close lid' : 'Open lid'}</button>
      </div>
      <div className="box-stage glass" ref={stage} onPointerMove={onMove} data-cursor="Spin">
        <div className={`box3d box3d--${fin} ${open ? 'is-open' : ''}`} style={{ transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}>
          <div className="box3d__face box3d__front"><span className="box3d__brand">botanica</span><span className="box3d__name">Night Repair<br />Serum</span><span className="box3d__ml">30 ml</span></div>
          <div className="box3d__face box3d__back"><span className="box3d__small">Natural · Cruelty-free · Organic</span></div>
          <div className="box3d__face box3d__left"><span className="box3d__side">botanica</span></div>
          <div className="box3d__face box3d__right"><span className="box3d__side">night repair</span></div>
          <div className="box3d__face box3d__top"><span className="box3d__seal">B</span></div>
          <div className="box3d__face box3d__bottom" />
        </div>
        <span className="box-stage__shadow" />
      </div>
      <p className="demo__hint">A concept box for a fictional brand. Move your mouse to spin it, switch finishes, open the lid.</p>
    </div>
  )
}
