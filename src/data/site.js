// All site content lives here, so copy edits never need a component change.
// Images currently point at the existing WordPress uploads on denvibes.com.
// When you migrate, drop the files into /public/images and change WP to "/images".

const WP = 'https://denvibes.com/wp-content/uploads'
// Local portfolio images live in /public/work. BASE_URL keeps paths working in sub-folders and previews.
const IMG = (name) => `${import.meta.env.BASE_URL}media/${name}.webp`

export const brand = {
  name: 'Denvibes',
  legalName: 'Denvibes Creative Agency',
  email: 'info@denvibes.com',
  infoEmail: 'info@denvibes.com',
  location: 'Sharjah Media City, UAE',
  tagline: 'Get your brand a voice of its own',
  sectors: ['B2B corporate', 'B2C brands', 'Government & ministries'],
  logo: `${import.meta.env.BASE_URL}brand/logo.png`,
  logoLight: `${import.meta.env.BASE_URL}brand/logo-white.png`,
  showreel: `${import.meta.env.BASE_URL}media/showreel.mp4`,
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/denvibes.agency' },
    { label: 'Behance', href: 'https://www.behance.net/denvibesagency' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/denvibes/' },
    { label: 'Facebook', href: 'https://www.facebook.com/people/Denvibes/100094878234159/' },
  ],
}

export const services = [
  {
    slug: 'digital-strategy',
    title: 'Digital Strategy',
    short: 'Data-driven marketing that grows traffic, leads and loyalty.',
    headline: 'Data-driven digital marketing',
    intro:
      'A flexible, full-service digital team. No shortcuts or deceptive tactics: we grow your audience with research, SEO and channel plans built around your goals.',
    offerings: [
      'Search engine optimisation',
      'Social media management',
      'Social media advertising',
      'Search engine advertising',
      'Email marketing',
      'Conversion rate optimisation',
      'Analytics & reporting',
    ],
    approach: [
      ['Audit', 'We review your current marketing and online presence against competitors.'],
      ['Define', 'Brand values, audience, KPIs and a SWOT analysis set the direction.'],
      ['Plan', 'The right message, on the right channel, at the right time, fitted to your budget.'],
      ['Optimise', 'Monthly reporting and testing so spend keeps moving toward what converts.'],
    ],
  },
  {
    slug: 'creative-strategy',
    title: 'Creative Strategy',
    short: 'Brand identity, campaigns and storytelling that stick.',
    headline: 'Ideas with a reason to exist',
    intro:
      'We turn business goals into creative platforms: identities, campaign concepts and content systems that keep every touchpoint consistent.',
    offerings: [
      'Brand identity & guidelines',
      'Campaign concepts',
      'Messaging & tone of voice',
      'Pitch & investor decks',
      'Content strategy & calendars',
      'Photo & video production',
      'Social content systems',
    ],
    approach: [
      ['Discover', 'Workshops to understand your market, audience and what makes you different.'],
      ['Concept', 'Two or three creative routes, each tied to a clear strategic idea.'],
      ['Craft', 'The chosen route is designed out across every format you need.'],
      ['Roll out', 'Guidelines and templates so your team can stay on-brand without us.'],
    ],
  },
  {
    slug: 'website-strategy',
    title: 'Website Strategy',
    short: 'Fast, conversion-focused websites and e-commerce.',
    headline: 'Websites that do the selling',
    intro:
      'From corporate sites to online stores, we plan, design and build websites around one question: what should a visitor do next?',
    offerings: [
      'UX & site architecture',
      'UI design',
      'Corporate & product websites',
      'E-commerce stores',
      'Landing pages',
      'Technical SEO & performance',
    ],
    approach: [
      ['Map', 'Sitemap, user journeys and the content each page needs.'],
      ['Design', 'Wireframes, then high-fidelity screens for desktop and mobile.'],
      ['Build', 'Clean, fast builds on the platform that suits your team.'],
      ['Launch', 'Analytics, SEO setup and handover training on day one.'],
    ],
  },
  {
    slug: 'interior-design',
    title: 'Interior Design',
    short: 'Branded spaces, showrooms and offices in 3D and real life.',
    headline: 'Spaces that carry your brand',
    intro:
      'Commercial interiors from retail and showrooms to visitor centres and executive briefing environments — managed from brief to handover with no shortcuts.',
    offerings: [
      'Design & feasibility',
      'Space analysis',
      '3D rendering',
      'Technical, architectural & MEP drawings',
      'Authority approvals',
      'Joinery & furniture',
      'Fit-out management',
    ],
    gallery: [IMG('lobby-main'), IMG('lobby-lounge')],
    approach: [
      ['Brief', 'Space, budget, brand and how people will use it.'],
      ['Visualise', 'Moodboards, layouts and photoreal 3D renders.'],
      ['Detail', 'Materials, lighting and graphics specified for build.'],
      ['Deliver', 'Coordination with contractors through to handover.'],
    ],
  },
  {
    slug: 'product-design',
    title: 'Product Design',
    short: 'Packaging, merchandise and corporate gifting with character.',
    headline: 'Products people keep',
    intro:
      'Packaging, merchandise and corporate gift items designed to be used, displayed and remembered, not thrown in a drawer.',
    offerings: [
      'Packaging design',
      'Corporate gifts & merchandise',
      'Product renders & 3D',
      'Prototyping & sourcing',
      'Print production',
    ],
    approach: [
      ['Explore', 'Audience, occasion and the impression the product should leave.'],
      ['Sketch', 'Concepts and 3D renders to choose a direction quickly.'],
      ['Prototype', 'Samples tested for finish, feel and cost.'],
      ['Produce', 'Supplier management through to delivery.'],
    ],
  },
  {
    slug: 'events',
    title: 'Events',
    short: 'Exhibitions, launches and activations end to end.',
    headline: 'Moments worth the trip',
    intro:
      'Exhibition stands, launches and activations from one point of contact — design, fabrication, portable kits and booth decoration, through to ATL and BTL campaigns, mall activations, kiosks and roadshows.',
    offerings: [
      'Exhibition stall design & fabrication',
      'Portable exhibition kits',
      'Event planning & management',
      'ATL & BTL activations',
      'Mall activations & kiosks',
      'Roadshows',
      'Guest list management',
      'Production & post-production',
    ],
    gallery: [IMG('ev-1'), IMG('ev-2'), IMG('ev-3'), IMG('ev-4')],
    approach: [
      ['Concept', 'The story and experience your audience should walk away with.'],
      ['Design', '3D stand and stage design, approved before anything is built.'],
      ['Produce', 'Fabrication, AV and logistics managed in one place.'],
      ['Capture', 'Photo and video so the event keeps working after it ends.'],
    ],
  },
]

export { projects, projectCategories, legacySlugs } from './projects.js'

// Brands we've worked with. `slug` links the logo to its project page. `logo` can point to a logo file later.
export const clients = [
  { name: 'NAFFCO', slug: 'naffco-rebrand', logo: `${import.meta.env.BASE_URL}media/logos/naffco.png` },
  { name: 'Lucky Bay', slug: 'lucky-bay', logo: `${import.meta.env.BASE_URL}media/logos/lucky-bay.png` },
  { name: 'Kamira', slug: 'kamira', logo: `${import.meta.env.BASE_URL}media/logos/kamira.png` },
  { name: 'Metachip', slug: 'metachip', logo: `${import.meta.env.BASE_URL}media/logos/metachip.png` },
  { name: '5TECH', slug: '5tech', logo: `${import.meta.env.BASE_URL}media/logos/5tech.png` },
  { name: 'Edmond Energy', slug: 'edmond-energy', logo: `${import.meta.env.BASE_URL}media/logos/edmond.png` },
  { name: 'Spectrum', slug: 'spectrum', logo: `${import.meta.env.BASE_URL}media/logos/spectrum.png` },
  { name: 'TRIGA', slug: 'triga', logo: `${import.meta.env.BASE_URL}media/logos/triga.png` },
  { name: 'Shield', slug: 'shield-global', logo: `${import.meta.env.BASE_URL}media/logos/shield.png` },
  { name: 'ShieldMe', slug: 'shieldme', logo: `${import.meta.env.BASE_URL}media/logos/shieldme.png` },
  { name: 'Iceberg', logo: `${import.meta.env.BASE_URL}media/logos/iceberg.png` },
  { name: 'Luna PR', logo: `${import.meta.env.BASE_URL}media/logos/luna.png` },
  { name: 'Parfums Parour', slug: 'parfums-parour-stand', logo: `${import.meta.env.BASE_URL}media/logos/parour.png` },
  { name: 'Loman Paris', logo: `${import.meta.env.BASE_URL}media/logos/loman.png` },
  { name: 'Millennium Hotels', slug: 'millennium-hotels-stand', logo: `${import.meta.env.BASE_URL}media/logos/millennium.png` },
  { name: 'Sawai Fragrances', slug: 'sawai-fragrances-stand', logo: `${import.meta.env.BASE_URL}media/logos/sawai.png` },
  { name: 'Pragati Aroma', slug: 'pragati-aroma-stand', logo: `${import.meta.env.BASE_URL}media/logos/pragati.png` },
  { name: 'Tahakom', slug: 'tahakom-tunnel', logo: `${import.meta.env.BASE_URL}media/logos/tahakom.png` },
  { name: 'Al Jammaz Technologies', slug: 'al-jammaz-stand', logo: `${import.meta.env.BASE_URL}media/logos/aljammaz.png` },
  { name: 'CommScope', slug: 'commscope-stand', logo: `${import.meta.env.BASE_URL}media/logos/commscope.png` },
  { name: 'Pet HQ', slug: 'pet-hq' }, { name: 'Tufguard', slug: 'tufguard' }, { name: 'Tang', slug: 'tang' },
  { name: 'GICA', slug: 'gica' }, { name: 'Siddhapura', slug: 'siddhapura' },
  { name: 'SENAAT' }, { name: 'NPCC' }, { name: 'Liwa Date Festival' }, { name: 'Caucasus Resorts' },
]

export const team = [
  { name: 'Harshith Manda', role: 'Founder' },
  { name: 'Ananth Talam', role: 'Co-Founder', photo: `${import.meta.env.BASE_URL}brand/ananth.jpeg` },
  { name: 'Kriztian Eris', role: 'Tech Director' },
  { name: 'Jay Romos', role: 'Sales Director' },
]

// Case studies use only what each client's published feedback states. Add quotes and imagery when approved.

// ───── About / process / FAQ ─────

export const about = {
  statement:
    'We are the strategic partner for fast-growing companies. We learn how your business runs, what it needs and who it must convince, then deliver the package with the biggest performance gains and the least hassle.',
  years: 10,
}

export const process = [
  {
    title: 'Discovery & Strategy',
    text: 'Research and workshops to uncover your brand’s DNA, your audience and where the market opportunity really is.',
    output: ['Brand & market audit', 'Audience insights', 'Strategy & KPIs'],
  },
  {
    title: 'Design, Branding & Prototyping',
    text: 'Visuals and interactions designed to earn attention, build engagement and turn first-time visitors into loyal customers.',
    output: ['Identity & visual system', 'UX & prototypes', 'Creative concepts'],
  },
  {
    title: 'Development & Marketing',
    text: 'Platforms built to scale with demand, wired into the marketing that brings people to them.',
    output: ['Website or product build', 'Campaign setup', 'Content production'],
  },
  {
    title: 'Launch, Support & Scale',
    text: 'We launch, measure and keep optimising, staying on as a partner rather than disappearing after handover.',
    output: ['Launch & analytics', 'Ongoing optimisation', 'Growth roadmap'],
  },
]

export const teamComposition = [
  { role: 'Strategists', count: 3, note: 'Creative thinkers and strategists' },
  { role: 'Developers', count: 7, note: 'Web and product developers' },
  { role: 'Designers', count: 9, note: 'Brand, digital, 3D and interior designers' },
]

export const faqs = [
  { q: 'What services do you offer?', a: 'Digital and creative strategy, branding, graphic design, websites and e-commerce, digital marketing and SEO, content and video, interior design, product design and events.', tags: ['services'] },
  { q: 'How long does a website take?', a: 'Most websites take 4–6 weeks from kickoff to launch. Larger builds and e-commerce stores can take longer; we agree the timeline up front.', tags: ['websites', 'timeline'] },
  { q: 'Can you redesign my existing website?', a: 'Yes. We can refresh the look, restructure the content, rebuild on a better platform, or all three.', tags: ['websites'] },
  { q: 'Will my site work on mobile and be SEO-ready?', a: 'Every site is fully responsive and launches with SEO fundamentals in place: structure, metadata, speed and indexing.', tags: ['websites', 'seo'] },
  { q: 'Do you offer maintenance after launch?', a: 'Yes. Maintenance packages cover updates, security, backups and small changes so your site keeps running smoothly.', tags: ['websites', 'support'] },
  { q: 'What does digital marketing include?', a: 'SEO, social media management, paid ads (PPC), email marketing and content marketing, planned as one strategy rather than separate tactics.', tags: ['marketing'] },
  { q: 'Which social platforms do you manage?', a: 'Instagram, Facebook, LinkedIn and X (Twitter), plus content for YouTube and other channels where your audience is.', tags: ['marketing', 'social'] },
  { q: 'How do you measure success?', a: 'We agree KPIs at the start and report on what matters to the business: traffic, leads, conversion rates and return on investment.', tags: ['marketing', 'results'] },
  { q: 'How much does a project cost?', a: 'Every project is quoted to its scope. Start with a free consultation and we’ll send a clear, custom proposal.', tags: ['pricing'] },
]
