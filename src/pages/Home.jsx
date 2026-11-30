import { useState } from 'react'
import { Link } from 'react-router-dom'
import { brand, services, projects, clients, team } from '../data/site.js'
import Img from '../components/Img.jsx'
import LogoMarquee, { LogoRows } from '../components/LogoMarquee.jsx'
import useInViewVideo from '../useInViewVideo.js'
import Showreel from '../components/Showreel.jsx'
import { FeaturedProject } from './ProjectPage.jsx'
import { ArticleCard } from './Insights.jsx'
import { articles } from '../data/articles.js'
import { CTA } from '../components/Footer.jsx'
import { Reveal, Tilt, Magnetic, Counter, Scramble, ChapterNav, SectionHead } from '../components/fx.jsx'
import usePageTitle from '../usePageTitle.js'

const chapters = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'work', label: 'Work' },
  { id: 'insights', label: 'Insights' },
  { id: 'contact', label: 'Contact' },
]

const highlights = projects.flatMap((p) => (p.results ?? []).map((r) => ({ ...r, project: p.title })))

function ServiceExplorer() {
  const [active, setActive] = useState(0)
  const s = services[active]
  return (
    <div className="explorer">
      <div className="explorer__tabs" role="tablist" aria-label="Expertise">
        {services.map((item, i) => (
          <button
            key={item.slug}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`explorer__tab ${i === active ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
            onPointerEnter={() => setActive(i)}
          >
            <span className="explorer__num">0{i + 1}</span>
            <span className="explorer__name">{item.title}</span>
            <span className="explorer__arrow" aria-hidden="true">→</span>
          </button>
        ))}
      </div>
      <Tilt max={3} className="explorer__panel glass" role="tabpanel">
        <div key={s.slug} className="explorer__content">
          <p className="eyebrow">0{active + 1} / 0{services.length}</p>
          <h3 className="explorer__title">{s.headline}</h3>
          <p className="explorer__intro">{s.intro}</p>
          <ul className="pill-list pill-list--sm">
            {s.offerings.map((o, i) => <li key={o} style={{ '--i': i }}>{o}</li>)}
          </ul>
          <Link to={`/expertise/${s.slug}`} className="btn btn--glass">Explore {s.title} →</Link>
        </div>
      </Tilt>
    </div>
  )
}

export default function Home() {
  usePageTitle()
  const lionRef = useInViewVideo()
  return (
    <>
      <ChapterNav chapters={chapters} />

      {/* HERO */}
      <section className="hero" data-parallax>
        <div className="container hero__inner">
          <Reveal><p className="eyebrow"><span className="live-dot" /> Creative agency · UAE</p></Reveal>
          <h1 className="hero__title">
            <Reveal as="span" className="line px px--1">Welcome</Reveal>
            <Reveal as="span" className="line px px--2" delay={120}>to our <em className="glow-text"><Scramble text="DEN." /></em></Reveal>
          </h1>
          <Reveal delay={260} className="hero__foot glass">
            <p className="hero__lede">
              <strong className="hero__tag">{brand.tagline}.</strong> The top predators of the creative
              industry — sharp strategy and bold creative that leave the competition behind.
            </p>
            <div className="hero__actions">
              <Magnetic><Link to="/contact" className="btn btn--accent">Start a project</Link></Magnetic>
              <Magnetic><button type="button" className="btn btn--glass" onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>See our work ↓</button></Magnetic>
            </div>
          </Reveal>
        </div>
        <a href={`mailto:${brand.email}`} className="hero__badge px px--3" aria-label={`Email ${brand.email}`}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
            <text><textPath href="#c">LET’S VIBE · LET’S VIBE · LET’S VIBE ·</textPath></text>
          </svg>
          <span>↗</span>
        </a>
      </section>

      <div className="container">
        <Reveal><Showreel /></Reveal>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...services, ...services].map((s, i) => (
            <span key={i}>{s.title}<i>✦</i></span>
          ))}
        </div>
      </div>

      {/* 01 ABOUT */}
      <section id="about" className="section chapter">
        <div className="container">
          <div className="split">
            <Reveal><p className="chapter-tag"><span>01</span>About</p></Reveal>
            <div>
              <Reveal as="h2" className="h2 h2--statement">
                A powerhouse team built on <em>local insight</em> and international experience.
              </Reveal>
              <Reveal as="p" className="lead" delay={100}>
                We’re the strategic partner for fast-growing companies that need to raise capital, sell
                products, explain complex ideas and hire talent. Strategy and design, working as one.
              </Reveal>
            </div>
          </div>
          <div className="stats">
            {highlights.map((h, i) => (
              <Reveal key={h.project + h.label} delay={i * 90}>
                <Tilt max={8} className="stat glass">
                  <strong className={i === 0 ? 'hl-num' : ''}><Counter value={h.value} prefix={h.prefix} suffix={h.suffix} /></strong>
                  <span>{h.label}</span>
                  <small>{h.project}</small>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="clients-band" aria-label="Our clients">
        <Reveal className="brands brands--top">
          <div className="container brands__head">
            <p className="eyebrow">Brands we’ve worked with</p>
            <p className="muted">Trusted by brands across fire safety, beauty, tech, energy and retail.</p>
          </div>
          <LogoRows />
        </Reveal>
      </section>

      {/* 02 EXPERTISE */}
      <section id="expertise" className="section section--tight chapter">
        <div className="container">
          <SectionHead num="02" label="Expertise" title={<>Six ways we <em>hunt</em> for growth.</>} />
          <Reveal><ServiceExplorer /></Reveal>
        </div>
      </section>

      {/* 03 WORK */}
      <section id="work" className="section chapter">
        <div className="container">
          <SectionHead num="03" label="Work" title={<>Selected work, <em>in depth.</em></>} row>
            <Magnetic><Link to="/work" className="btn btn--accent">See all {projects.length} projects →</Link></Magnetic>
          </SectionHead>
          <div className="feature-list feature-list--compact">
            {[...projects.filter((p) => p.featured && p.discipline === 'Events'), ...projects.filter((p) => p.featured && p.discipline !== 'Events')].slice(0, 4).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 80}><FeaturedProject project={p} index={i} /></Reveal>
            ))}
          </div>
        </div>
        <div className="container">
          <Reveal className="behance-band">
            <div>
              <p className="eyebrow">More on Behance</p>
              <h3>Full case boards, mockups and films for every project.</h3>
            </div>
            <div className="behance-band__actions">
              <Magnetic><a href="https://www.behance.net/denvibesagency" target="_blank" rel="noopener noreferrer" className="btn btn--glass">Behance ↗</a></Magnetic>
              <Magnetic><Link to="/work" className="btn btn--accent">All {projects.length} projects →</Link></Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PREDATOR BANNER — crystal lion */}
      <section className="lion-band" aria-label="Top predators of the creative industry">
        <div className="container">
          <Reveal className="lion-card">
            <video ref={lionRef} className="lion-card__video" muted loop playsInline preload="none" aria-hidden="true"
              poster={`${import.meta.env.BASE_URL}media/hero/lion-poster.jpg`}>
              <source src={`${import.meta.env.BASE_URL}media/hero/lion.webm`} type="video/webm" />
              <source src={`${import.meta.env.BASE_URL}media/hero/lion.mp4`} type="video/mp4" />
            </video>
            <div className="lion-card__copy">
              <p className="eyebrow">Our mindset</p>
              <h2 className="lion-card__title">The top <em>predators</em> of the creative industry.</h2>
              <p className="lion-card__lead">Sharp strategy, bold creative and the speed to leave the competition behind.</p>
              <Magnetic><Link to="/contact" className="btn btn--accent">Start the hunt →</Link></Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 INSIGHTS */}
      <section id="insights" className="section section--tight chapter">
        <div className="container">
          <SectionHead num="04" label="Insights" title={<>Ideas worth <em>stealing.</em></>} row>
            <Magnetic><Link to="/insights" className="btn btn--glass">All insights</Link></Magnetic>
          </SectionHead>
          <div className="post-grid post-grid--3">
            {articles.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 90}><ArticleCard article={a} index={i} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 CONTACT */}
      <div id="contact" className="chapter"><CTA num="05" /></div>
    </>
  )
}
