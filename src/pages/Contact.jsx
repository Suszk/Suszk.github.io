import { useState } from 'react'
import { brand, services } from '../data/site.js'
import { Reveal, Magnetic } from '../components/fx.jsx'
import { copyEmail } from '../components/interactive.jsx'
import usePageTitle from '../usePageTitle.js'

// Set VITE_FORM_ENDPOINT (e.g. a Formspree / Getform URL) in .env to post the form.
// Without it, the form opens the visitor's email app with the brief pre-filled.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

const timelines = ['As soon as possible', 'Within 1–3 months', 'In 3+ months', 'Just exploring']
const budgets = ['Under AED 25k', 'AED 25–75k', 'AED 75k+', 'Not sure yet']

function Choice({ options, value, onChange, name }) {
  return (
    <div className="seg" role="radiogroup" aria-label={name}>
      {options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={value === o} className={value === o ? 'is-active' : ''} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  )
}

export default function Contact() {
  usePageTitle('Contact', 'Start a project with Denvibes. Tell us your goal, timeline and budget, or email info@denvibes.com. We reply within one working day.')
  const [status, setStatus] = useState('idle')
  const [interests, setInterests] = useState([])
  const [timeline, setTimeline] = useState('')
  const [budget, setBudget] = useState('')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')

  const toggle = (t) => setInterests((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]))
  const filled = [interests.length > 0, !!timeline, !!budget, !!name].filter(Boolean).length
  const pct = Math.round((filled / 4) * 100)

  async function onSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    Object.assign(data, { interests: interests.join(', '), timeline, budget })

    if (!ENDPOINT) {
      const body = `Name: ${data.name}\nCompany: ${data.company}\nInterested in: ${data.interests}\nTimeline: ${timeline}\nBudget: ${budget}\n\n${data.message}`
      window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent('New project brief')}&body=${encodeURIComponent(body)}`
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="page-hero contact">
      <div className="container">
        <Reveal><p className="chapter-tag"><span>07</span>Contact</p></Reveal>
        <Reveal as="h1" className="page-hero__title" delay={80}>Let’s vibe <em>together.</em></Reveal>

        <div className="contact__grid">
          {/* Live brief */}
          <aside className="contact__side">
            <Reveal as="p" className="lead" delay={140}>
              Whether you want to work with us or just know more about what we do, we’d love to hear from you.
              Build your brief on the right and watch it come together here.
            </Reveal>
            <Reveal delay={200} className="brief glass" aria-live="polite">
              <div className="brief__top">
                <span className="brief__label">Your brief</span>
                <span className="brief__pct">{pct}%</span>
              </div>
              <div className="brief__bar"><span style={{ transform: `scaleX(${pct / 100})` }} /></div>
              <p className="brief__text">
                <span className={name ? 'is-set' : ''}>{name || 'Someone'}</span>
                {company && <> from <span className="is-set">{company}</span></>} wants help with{' '}
                <span className={interests.length ? 'is-set' : ''}>{interests.length ? interests.join(', ') : 'something great'}</span>,{' '}
                <span className={timeline ? 'is-set' : ''}>{timeline ? timeline.toLowerCase() : 'on a timeline to be decided'}</span>, with a budget of{' '}
                <span className={budget ? 'is-set' : ''}>{budget ? budget.toLowerCase() : 'to be discussed'}</span>.
              </p>
            </Reveal>
            <Reveal delay={260}>
              <dl className="contact__details">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${brand.email}`}>{brand.email}</a>
                    <button type="button" className="copy-btn" onClick={copyEmail}>Copy</button>
                  </dd>
                </div>
                <div><dt>Studio</dt><dd>{brand.location}</dd></div>
                <div>
                  <dt>Social</dt>
                  <dd className="contact__socials">
                    {brand.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </aside>

          {status === 'sent' ? (
            <div className="form form--done glass">
              <h2 className="h2">Brief received.</h2>
              <p className="muted">We’ll get back to you within one working day.</p>
            </div>
          ) : (
            <Reveal delay={160}>
              <form className="form glass" onSubmit={onSubmit}>
                <fieldset>
                  <legend><span>01</span> What do you need?</legend>
                  <div className="chips">
                    {services.map((s) => (
                      <button type="button" key={s.slug} className={interests.includes(s.title) ? 'is-active' : ''} aria-pressed={interests.includes(s.title)} onClick={() => toggle(s.title)}>
                        {s.title}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend><span>02</span> When?</legend>
                  <Choice name="Timeline" options={timelines} value={timeline} onChange={setTimeline} />
                </fieldset>
                <fieldset>
                  <legend><span>03</span> Budget</legend>
                  <Choice name="Budget" options={budgets} value={budget} onChange={setBudget} />
                </fieldset>
                <fieldset>
                  <legend><span>04</span> About you</legend>
                  <div className="form__row">
                    <label>Your name<input name="name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
                    <label>Company<input name="company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} /></label>
                  </div>
                  <label>Email<input name="email" type="email" required autoComplete="email" /></label>
                  <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
                  <label>Anything else we should know?<textarea name="message" rows="4" /></label>
                </fieldset>
                <Magnetic strength={0.15}>
                  <button type="submit" className="btn btn--accent btn--block" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Send brief →'}
                  </button>
                </Magnetic>
                {status === 'error' && <p className="form__error">Something went wrong. Email us at {brand.email} instead.</p>}
              </form>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
