import { Link } from 'react-router-dom'
import { about, team, projects, brand } from '../data/site.js'
import Img from '../components/Img.jsx'
import LogoMarquee from '../components/LogoMarquee.jsx'
import { CTA } from '../components/Footer.jsx'
import { Reveal, Tilt, Counter, Magnetic, SectionHead } from '../components/fx.jsx'
import { WordReveal, StickyProcess, TeamMatrix, PageIntro } from '../components/interactive.jsx'
import usePageTitle from '../usePageTitle.js'

export default function About() {
  usePageTitle('About', 'Meet Denvibes: a UAE creative and strategy agency combining local insight with international experience across branding, digital, spaces and events.')
  const industries = new Set(projects.map((p) => p.industry)).size
  return (
    <>
      <PageIntro tag={['01', 'About us']} title={<>Strategy with <em>teeth.</em></>} lead={`“${brand.tagline}.” A creative and strategy agency in Sharjah Media City for ${brand.sectors.join(', ').toLowerCase()} — 360° bespoke, integrated solutions from strategy to build.`} />

      <section className="section section--tight">
        <div className="container">
          <WordReveal text={about.statement} className="statement" />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container stats stats--3">
          {[
            { value: about.years, suffix: '+', label: 'Years of experience', sub: 'Design, marketing, exhibitions & interiors' },
            { value: projects.length, suffix: '', label: 'Featured projects', sub: 'Branding, web, video & events' },
            { value: industries, suffix: '', label: 'Industries served', sub: 'From automotive to health tech' },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              <Tilt max={8} className="stat glass">
                <strong className={i === 0 ? 'hl-num' : ''}><Counter value={s.value} suffix={s.suffix} /></strong>
                <span>{s.label}</span>
                <small>{s.sub}</small>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead num="02" label="The team" title={<>Nineteen minds, <em>one pack.</em></>} />
          <Reveal><TeamMatrix /></Reveal>
          <div className="team team--about">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 90}>
                <Tilt className="team__card glass">
                  <Img src={m.photo} alt={m.name} className="team__photo" label={m.name.split(' ').map((w) => w[0]).join('')} />
                  <h3>{m.name}</h3>
                  <p className="muted">{m.role}</p>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead num="03" label="How we work" title={<>Four steps from <em>idea</em> to impact.</>} />
          <StickyProcess />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead num="04" label="Clients" title={<>In good <em>company.</em></>} row>
            <Magnetic><Link to="/work" className="btn btn--glass">See the work →</Link></Magnetic>
          </SectionHead>
        </div>
        <LogoMarquee />
      </section>

      <CTA />
    </>
  )
}
