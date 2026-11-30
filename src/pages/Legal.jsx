import { brand } from '../data/site.js'
import usePageTitle from '../usePageTitle.js'

// Placeholder structure only. Paste your existing policy text in here (or have it reviewed).
const content = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['Information we collect', 'Details you send us through the contact form or by email, such as your name, email address and company.'],
      ['How we use it', 'Only to reply to your enquiry and deliver services you ask for. We do not sell your data.'],
      ['Contact', `Questions about your data? Email ${brand.infoEmail}.`],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      ['Use of this site', 'Content on this website is provided for general information about our services.'],
      ['Intellectual property', 'Work shown here belongs to Denvibes or its clients and may not be reused without permission.'],
      ['Contact', `For any questions, email ${brand.infoEmail}.`],
    ],
  },
}

export default function Legal({ type }) {
  const page = content[type]
  usePageTitle(page.title, `${page.title} for denvibes.com, the website of Denvibes Creative Agency, UAE.`)
  return (
    <section className="page-hero legal">
      <div className="container container--narrow">
        <p className="eyebrow">Legal</p>
        <h1 className="page-hero__title page-hero__title--sm">{page.title}</h1>
        {page.sections.map(([h, p]) => (
          <div key={h}><h2>{h}</h2><p className="muted">{p}</p></div>
        ))}
      </div>
    </section>
  )
}
