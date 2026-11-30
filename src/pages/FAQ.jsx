import { brand } from '../data/site.js'
import { CTA } from '../components/Footer.jsx'
import { Reveal } from '../components/fx.jsx'
import { FAQList, PageIntro, copyEmail } from '../components/interactive.jsx'
import usePageTitle from '../usePageTitle.js'

export default function FAQ() {
  usePageTitle('FAQ', 'Answers to common questions about working with Denvibes: process, timelines, pricing, revisions and what you get at the end of a project.')
  return (
    <>
      <PageIntro tag={['?', 'FAQ']} title={<>We’ve heard it <em>all.</em></>} lead="Straight answers to what clients ask us most. Can’t find yours? Ask us directly." />
      <section className="section section--tight">
        <div className="container container--narrow">
          <Reveal><FAQList /></Reveal>
          <Reveal className="faq__ask glass">
            <div>
              <strong>Still curious?</strong>
              <span className="muted">We reply within one working day.</span>
            </div>
            <button type="button" className="btn btn--accent" onClick={copyEmail}>Copy {brand.email}</button>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  )
}
