import { Link } from 'react-router-dom'
import { services } from '../data/site.js'
import { CTA } from '../components/Footer.jsx'
import { Reveal, Tilt, Magnetic, SectionHead } from '../components/fx.jsx'
import { StickyProcess, FAQList, PageIntro } from '../components/interactive.jsx'
import usePageTitle from '../usePageTitle.js'

export default function Services() {
  usePageTitle('Services', 'Digital strategy, creative strategy, websites, interior design, product design and events from one UAE agency. See what each service includes.')
  return (
    <>
      <PageIntro tag={['06', 'Services']} title={<>Everything a brand needs to <em>win.</em></>} lead="Strategy, creative, digital and physical experiences under one roof, so nothing gets lost between agencies." />

      <section className="section section--tight">
        <div className="container svc-grid">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 90}>
              <Tilt as={Link} to={`/expertise/${s.slug}`} max={6} className="svc-card glass" data-cursor="Explore">
                <span className="svc-card__num">0{i + 1}</span>
                <h2 className="svc-card__title">{s.title}</h2>
                <p className="svc-card__short">{s.short}</p>
                <ul className="svc-card__list">
                  {s.offerings.slice(0, 4).map((o) => <li key={o}>{o}</li>)}
                  {s.offerings.length > 4 && <li className="muted">+{s.offerings.length - 4} more</li>}
                </ul>
                <span className="svc-card__go" aria-hidden="true">↗</span>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead num="—" label="Process" title={<>One process, <em>every</em> service.</>} />
          <StickyProcess />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container faq-wrap">
          <SectionHead num="?" label="Questions" title={<>Before you <em>ask.</em></>}>
            <Magnetic><Link to="/faq" className="btn btn--glass">All questions →</Link></Magnetic>
          </SectionHead>
          <Reveal><FAQList limit={4} /></Reveal>
        </div>
      </section>

      <CTA />
    </>
  )
}
