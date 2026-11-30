import { useEffect, useState } from 'react'
import { useMedia, useScrollPin } from './howItWorks.jsx'

export const IMG = (name) => `${import.meta.env.BASE_URL}media/${name}.webp`

/* Pinned, scroll-driven sequence of design stages */
export default function DesignJourney({ stages, title, note }) {
  const pinned = useMedia('(min-width: 900px)')
  const pin = useScrollPin(stages.length, pinned)
  const [tab, setTab] = useState(0)
  const at = pinned ? pin.at : tab
  const choose = (i) => (pinned ? pin.go(i) : setTab(i))
  const st = stages[at]
  return (
    <div className={`dj ${pinned ? 'sp sp--journey' : 'journey'}`} ref={pinned ? pin.wrap : undefined} style={{ '--n': stages.length }}>
      <div className={pinned ? 'sp__sticky sp__sticky--col' : ''}>
        <div className="journey__top">
          {title && <div className="sp-head">{title}</div>}
          <ol className="jrail" aria-label="Design stages">
            <span className="jrail__line" aria-hidden="true"><i style={{ transform: `scaleX(${stages.length > 1 ? at / (stages.length - 1) : 1})` }} /></span>
            {stages.map((s, i) => (
              <li key={s.id}>
                <button type="button" aria-current={i === at ? 'step' : undefined} className={i === at ? 'is-active' : i < at ? 'is-done' : ''} onClick={() => choose(i)}>
                  <span className="jrail__dot">{i < at ? '✓' : String(i + 1).padStart(2, '0')}</span>
                  <span className="jrail__name">{s.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="journey__body">
          <div className="journey__head" key={st.id}>
            <div className="dj__numrow"><span className="dj__num" aria-hidden="true">{String(at + 1).padStart(2, '0')}</span><p className="journey__kicker">{st.name}<br /><small>Stage {at + 1} of {stages.length}</small></p></div>
            <h3>{st.title}</h3>
            <p>{st.text}</p>
            {st.points && <ul className="journey__points">{st.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            {pinned && <p className="sp__hint">{at < stages.length - 1 ? `Scroll for: ${stages[at + 1].name} ↓` : 'Scroll on to continue ↓'}</p>}
            {note && <p className="journey__note">{note}</p>}
          </div>
          <div className="journey__stage glass" key={`s-${st.id}`}>{st.render()}</div>
        </div>
      </div>
    </div>
  )
}

/* Tabs of full-bleed images (sketch sheets, renders) */
export function ImageTabs({ items }) {
  const [i, setI] = useState(0)
  const it = items[i]
  return (
    <div className="itabs">
      <div className="itabs__view">
        {items.map((x, k) => <img key={x.src} src={IMG(x.src)} alt={x.alt || x.label} className={k === i ? 'is-on' : ''} loading="lazy" draggable="false" />)}
        {it.caption && <div className="itabs__cap glass"><strong>{it.label}</strong><span>{it.caption}</span></div>}
      </div>
      {items.length > 1 && (
        <div className="itabs__bar">
          {items.map((x, k) => <button key={x.src} type="button" className={k === i ? 'is-active' : ''} onClick={() => setI(k)}>{x.label}</button>)}
        </div>
      )}
    </div>
  )
}

/* Image with numbered usability hotspots; the explanation appears next to the active pin */
export function Hotspots({ src, alt, points, ratio = '4 / 3', bg }) {
  const [on, setOn] = useState(0)
  const [auto, setAuto] = useState(true)
  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setOn((n) => (n + 1) % points.length), 3600)
    return () => clearInterval(t)
  }, [auto, points.length])
  const take = (k) => { setAuto(false); setOn(k) }
  const p = points[on]
  const right = p.x < 55
  return (
    <div className="hs2">
      <div className="hs2__img" style={bg ? { background: bg } : undefined}>
       <div className="hs2__frame" style={{ aspectRatio: ratio }}>
        <img src={IMG(src)} alt={alt} draggable="false" />
        {points.map((pt, k) => (
          <button key={pt.title} type="button" className={`hspot ${k === on ? 'is-on' : ''}`} style={{ left: `${pt.x}%`, top: `${pt.y}%` }} onPointerEnter={() => take(k)} onClick={() => take(k)} aria-label={pt.title}>{k + 1}</button>
        ))}
        <div key={on} className={`hs2__call ${right ? 'is-right' : 'is-left'}`} style={{ top: `clamp(16px, calc(${p.y}% - 60px), calc(100% - 230px))`, [right ? 'left' : 'right']: `calc(${right ? p.x : 100 - p.x}% + 34px)` }}>
          <span className="hs2__n">{String(on + 1).padStart(2, '0')}</span>
          <strong>{p.title}</strong>
          <p>{p.text}</p>
          {p.metric && <div className="hs2__metric"><b>{p.metric[0]}</b><small>{p.metric[1]}</small></div>}
        </div>
       </div>
      </div>
      <div className="hs2__legend">
        {points.map((pt, k) => <button key={pt.title} type="button" className={k === on ? 'is-on' : ''} onClick={() => take(k)} onPointerEnter={() => take(k)}><span>{k + 1}</span>{pt.title}</button>)}
      </div>
    </div>
  )
}

/* Step-by-step user flow: vertical step list beside the picture */
export function FlowSteps({ steps }) {
  const [on, setOn] = useState(0)
  const s = steps[on]
  return (
    <div className="fl2">
      <div className="fl2__img" key={s.title}>
        {s.src ? <img src={IMG(s.src)} alt={s.title} style={s.pos ? { objectPosition: s.pos } : undefined} /> : s.el}
        <span className="fl2__badge">{s.time}</span>
      </div>
      <div className="fl2__side">
        <ol className="fl2__list">
          {steps.map((x, k) => (
            <li key={x.title}>
              <button type="button" className={k === on ? 'is-active' : k < on ? 'is-done' : ''} onClick={() => setOn(k)} onPointerEnter={() => setOn(k)}>
                <span>{k + 1}</span><b>{x.title}</b><small>{x.time}</small>
              </button>
              {k === on && (
                <div className="fl2__detail">
                  <p><em>User</em>{x.does}</p>
                  <p><em>Design</em>{x.design}</p>
                  {x.metric && <p className="fl2__metric"><b>{x.metric[0]}</b> {x.metric[1]}</p>}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

/* ---------- Office lobby floor plan: usability rationale + user flows ---------- */
const PLAN_POINTS = [
  { x: 500, y: 470, title: 'Clear sightline', text: 'Reception is the first thing you see through the doors. No signs needed: visitors know where to go within 3 seconds.' },
  { x: 500, y: 385, title: '1,500 mm turning space', text: 'Step-free floor with 1.5 m clear circles at every decision point, so wheelchairs and luggage move freely.' },
  { x: 205, y: 420, title: 'Lounge off the main route', text: 'Waiting guests sit to the side, so they never block people walking to the lifts.' },
  { x: 700, y: 330, title: 'Security after reception', text: 'Guests check in before the gates; staff tap straight through. Two flows, zero queues.' },
  { x: 195, y: 150, title: 'Meeting room off the lobby', text: 'Short visits happen here, so guests never need to enter the working floors.' },
  { x: 438, y: 248, title: 'Accessible counter', text: 'One end of the desk drops to 740 mm for wheelchair users and for signing documents.' },
]
const FLOWS = {
  visitor: {
    name: 'Visitor',
    color: '#0d0d0d',
    d: 'M500 612 L500 330 L270 400 L250 430 L520 340 L700 340 L860 250',
    steps: [['0s', 'Walks in, sees reception straight ahead'], ['8s', 'Checks in, badge printed in seconds'], ['', 'Waits in the lounge, water and Wi-Fi at hand'], ['', 'Host collects them through the gates'], ['', 'Lift to the meeting floor']],
  },
  staff: {
    name: 'Employee',
    color: '#5f7d00',
    d: 'M520 612 L620 470 L700 384 L860 380',
    steps: [['0s', 'Walks in on the right-hand side'], ['6s', 'Taps badge at the speed gates'], ['12s', 'At the lifts — no queue at reception']],
  },
  courier: {
    name: 'Courier',
    color: '#b5532f',
    d: 'M480 612 L420 330 L480 612',
    steps: [['0s', 'Enters on the left-hand side'], ['10s', 'Drops the parcel at the desk end'], ['20s', 'Leaves without crossing waiting guests']],
  },
}

export function FloorPlan({ mode = 'rationale' }) {
  const [on, setOn] = useState(0)
  const [who, setWho] = useState('visitor')
  const [auto, setAuto] = useState(true)
  useEffect(() => {
    if (mode !== 'rationale' || !auto) return
    const t = setInterval(() => setOn((n) => (n + 1) % PLAN_POINTS.length), 3200)
    return () => clearInterval(t)
  }, [mode, auto])
  const f = FLOWS[who]
  const p = PLAN_POINTS[on]
  return (
    <div className={`plan plan--${mode}`}>
      <svg viewBox="0 0 1000 640" className="plan__svg" role="img" aria-label="Floor plan of an office lobby">
        <defs>
          <pattern id="slat" width="10" height="10" patternUnits="userSpaceOnUse"><line x1="5" y1="0" x2="5" y2="10" stroke="#9a7b55" strokeWidth="3" /></pattern>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#e7e4dc" strokeWidth="1" /></pattern>
          <marker id="ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill={f.color} /></marker>
        </defs>
        <rect x="0" y="0" width="1000" height="640" fill="url(#grid)" />
        {/* zones */}
        <rect x="64" y="64" width="266" height="176" fill="#f2efe8" />
        <rect x="80" y="300" width="250" height="250" rx="12" fill="#f4f1ea" />
        <rect x="760" y="80" width="176" height="480" fill="#f2efe8" />
        <rect x="380" y="64" width="240" height="96" fill="#efece4" />
        {/* walls */}
        <g fill="none" stroke="#141414" strokeWidth="8" strokeLinecap="square">
          <path d="M40 40 H960 V600 H600 M400 600 H40 Z" />
          <path d="M40 252 H230 M290 252 H342 V40" />
          <path d="M370 172 H630" strokeWidth="5" />
          <path d="M748 40 V180 M748 260 V600" strokeWidth="5" />
        </g>
        {/* glazed entrance */}
        <g stroke="#141414" strokeWidth="2" fill="none">
          <line x1="400" y1="600" x2="600" y2="600" strokeWidth="2" strokeDasharray="2 4" />
          <path d="M440 600 A60 60 0 0 1 500 540" opacity=".5" /><path d="M560 600 A60 60 0 0 0 500 540" opacity=".5" />
          <path d="M230 252 A60 60 0 0 1 290 252" opacity=".5" />
        </g>
        {/* feature slat wall + desk */}
        <rect x="380" y="176" width="240" height="14" fill="url(#slat)" />
        <path d="M400 238 Q500 318 600 238 L600 222 Q500 300 400 222 Z" fill="#e3d6bf" stroke="#141414" strokeWidth="2.5" />
        <path d="M400 238 L400 222 L428 222 L428 246" fill="#cfbfa1" stroke="#141414" strokeWidth="2" />
        <circle cx="470" cy="236" r="9" fill="none" stroke="#141414" strokeWidth="1.5" /><circle cx="530" cy="236" r="9" fill="none" stroke="#141414" strokeWidth="1.5" />
        {/* meeting room */}
        <rect x="120" y="110" width="150" height="70" rx="8" fill="#fff" stroke="#141414" strokeWidth="2" />
        {[140, 180, 220, 250].map((x) => <g key={x}><circle cx={x} cy="98" r="9" fill="#fff" stroke="#141414" strokeWidth="1.5" /><circle cx={x} cy="192" r="9" fill="#fff" stroke="#141414" strokeWidth="1.5" /></g>)}
        {/* lounge */}
        <circle cx="205" cy="425" r="92" fill="#ebe5d8" />
        <circle cx="205" cy="425" r="30" fill="#fff" stroke="#141414" strokeWidth="2" />
        {[[205, 360], [140, 425], [270, 425], [205, 490]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 20} y={y - 18} width="40" height="36" rx="16" fill="#fff" stroke="#141414" strokeWidth="2" />)}
        {/* planters */}
        <circle cx="660" cy="520" r="34" fill="#dfe6cf" stroke="#141414" strokeWidth="2" /><circle cx="660" cy="520" r="14" fill="#9fb26a" />
        <circle cx="340" cy="540" r="22" fill="#dfe6cf" stroke="#141414" strokeWidth="2" />
        {/* speed gates */}
        {[300, 345, 390].map((y) => <rect key={y} x="694" y={y} width="12" height="34" fill="#141414" rx="3" />)}
        {/* lifts */}
        {[110, 210, 330, 430].map((y) => <g key={y}><rect x="900" y={y} width="48" height="70" fill="#fff" stroke="#141414" strokeWidth="2" /><line x1="900" y1={y + 35} x2="948" y2={y + 35} stroke="#141414" strokeWidth="1" /></g>)}
        {/* labels */}
        <g className="plan__lbl">
          <text x="197" y="230">MEETING</text>
          <text x="205" y="535">LOUNGE</text>
          <text x="500" y="120">BACK OFFICE</text>
          <text x="500" y="340">RECEPTION</text>
          <text x="848" y="585">LIFT LOBBY</text>
          <text x="700" y="290">GATES</text>
          <text x="500" y="628">ENTRANCE</text>
        </g>
        {/* dimension */}
        <g className="plan__dim"><line x1="40" y1="20" x2="960" y2="20" /><line x1="40" y1="14" x2="40" y2="26" /><line x1="960" y1="14" x2="960" y2="26" /><text x="500" y="16">21,000 mm</text></g>

        {mode === 'rationale' && (
          <g>
            <path d="M500 598 L430 250 L570 250 Z" fill="rgba(204,255,0,.18)" stroke="#8aa800" strokeDasharray="6 6" opacity={on === 0 ? 1 : 0.25} />
            <circle cx="500" cy="385" r="75" fill="none" stroke="#0d0d0d" strokeDasharray="4 6" opacity={on === 1 ? 1 : 0.25} />
            {PLAN_POINTS.map((pt, k) => (
              <g key={pt.title} className={`plan__pin ${k === on ? 'is-on' : ''}`} onPointerEnter={() => { setAuto(false); setOn(k) }} onClick={() => { setAuto(false); setOn(k) }}>
                <circle cx={pt.x} cy={pt.y} r="17" />
                <text x={pt.x} y={pt.y + 5}>{k + 1}</text>
              </g>
            ))}
          </g>
        )}
        {mode === 'flow' && (
          <g key={who}>
            <path d={f.d} fill="none" stroke={f.color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="plan__route" markerEnd="url(#ar)" />
            <circle r="11" fill="#ccff00" stroke="#0d0d0d" strokeWidth="3">
              <animateMotion dur={`${Math.max(4, f.steps.length * 1.6)}s`} repeatCount="indefinite" path={f.d} />
            </circle>
          </g>
        )}
      </svg>
      <div className="plan__side">
        {mode === 'rationale' ? (
          <>
            <p className="eyebrow">Usability rationale</p>
            <ol className="plan__list">
              {PLAN_POINTS.map((pt, k) => (
                <li key={pt.title} className={k === on ? 'is-on' : ''} onPointerEnter={() => { setAuto(false); setOn(k) }}>
                  <span>{k + 1}</span><div><strong>{pt.title}</strong>{k === on && <p>{pt.text}</p>}</div>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <>
            <p className="eyebrow">Follow a person</p>
            <div className="plan__who" role="group" aria-label="Choose a user">
              {Object.entries(FLOWS).map(([k, v]) => <button key={k} type="button" className={k === who ? 'is-active' : ''} onClick={() => setWho(k)}><i style={{ background: v.color }} />{v.name}</button>)}
            </div>
            <ol className="plan__steps" key={who}>
              {f.steps.map(([t, s], k) => <li key={s} style={{ '--i': k }}><span>{k + 1}</span><div>{t && <small>{t}</small>}<p>{s}</p></div></li>)}
            </ol>
          </>
        )}
        {mode === 'rationale' && <p className="plan__note">{p.title}: designed in, not added later.</p>}
      </div>
    </div>
  )
}
