import { Link } from 'react-router-dom'
import { brand, services } from '../data/site.js'
import Logo from './Logo.jsx'

export function CTA({ num }) {
  return (
    <section className="cta">
      <div className="container">
        {num ? <p className="chapter-tag chapter-tag--center"><span>{num}</span>Ready to start a project?</p> : <p className="eyebrow">Ready to start a project?</p>}
        <Link to="/contact" className="cta__big">
          Let’s vibe <em>together</em> <span aria-hidden="true">→</span>
        </Link>
        <p className="cta__sub">Tell us what you’re building. We reply within one working day.</p>
      </div>
    </section>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Link to="/" className="logo logo--lg" aria-label="Denvibes home"><Logo large /></Link>
          <p className="muted">Creative &amp; strategy agency.<br />{brand.location}</p>
        </div>
        <div>
          <h2 className="footer__title">Expertise</h2>
          {services.map((s) => (
            <Link key={s.slug} to={`/expertise/${s.slug}`}>{s.title}</Link>
          ))}
        </div>
        <div>
          <h2 className="footer__title">Studio</h2>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/work">Work</Link>
          <Link to="/insights">Insights</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/contact">Contact</Link>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
        </div>
        <div>
          <h2 className="footer__title">Follow</h2>
          {brand.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
          ))}
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {brand.legalName}. All rights reserved.</span>
        <span>
          <Link to="/terms-and-conditions">Terms</Link>
          <Link to="/privacy-policy">Privacy</Link>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Top ↑</button>
        </span>
      </div>
    </footer>
  )
}
