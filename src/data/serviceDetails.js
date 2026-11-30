// Extra, plain-language content for each service page.
// All "Example" content illustrates the method. Numbers marked "illustrative" are not client results.

export const serviceDetails = {
  'digital-strategy': {
    promise: 'Every dirham of marketing tracked to the enquiries it brings.',
    simple: 'We pick the channels where your buyers already are, set a budget, track every lead and move money to what works.',
    demo: 'budget',
    makeover: 'funnel',
    steps: [
      {
        title: 'Audit',
        plain: 'We check your tracking, website speed, search ranking and ad accounts.',
        why: 'Most budgets leak before anyone notices. The audit finds where the money goes and where leads are lost.',
        example: {
          label: 'Example digital audit (illustrative)',
          scores: [
            { name: 'Lead tracking', before: 20, after: 95 },
            { name: 'Site speed', before: 40, after: 88 },
            { name: 'Search visibility', before: 25, after: 70 },
            { name: 'Ad targeting', before: 30, after: 80 },
          ],
          tag: 'Biggest leak: 60% of ad clicks landed on the homepage',
        },
      },
      {
        title: 'Funnel',
        plain: 'We map how a stranger becomes a customer, and which channel does each job.',
        why: 'Different channels do different jobs. Search catches buyers now; social builds demand for later.',
        example: {
          label: 'Example funnel: fit-out company, Dubai',
          flow: { idea: 'Stranger → customer', outputs: ['See: YouTube & Meta video', 'Compare: Google search & SEO pages', 'Enquire: landing page & WhatsApp', 'Return: email & remarketing'] },
        },
      },
      {
        title: 'Budget plan',
        plain: 'A monthly budget split across channels, with a target cost per enquiry.',
        why: 'Money follows intent. Most goes where buyers are already searching; the rest builds future demand.',
        example: {
          label: 'Example budget split',
          pillars: [
            { name: 'Google Search ads', share: 35 },
            { name: 'Meta & LinkedIn ads', share: 25 },
            { name: 'SEO content', share: 25 },
            { name: 'Email & remarketing', share: 15 },
          ],
          tag: 'Target: under AED 60 per qualified enquiry',
        },
      },
      {
        title: 'Launch & track',
        plain: 'Campaigns go live with landing pages and tracking on every click.',
        why: 'If you can’t see which ad brought a lead, you can’t spend smarter next month.',
        example: { label: 'Set up before day one', list: ['A landing page for each campaign', 'GA4 and ad pixels tracking every enquiry', 'UTM links on every ad and post', 'Instant lead alerts to your sales team'] },
      },
      {
        title: 'Optimise',
        plain: 'Weekly we pause what’s weak, scale what works and report in plain numbers.',
        why: 'Small weekly changes compound. Three months of testing often halves the cost per lead.',
        example: {
          label: 'Example landing-page test (illustrative)',
          ab: [
            { name: 'A — Ad sends people to the homepage', value: 2.1 },
            { name: 'B — Ad sends people to a dedicated page', value: 6.3 },
          ],
          unit: '% of visitors who enquire',
          tag: 'Keep B, move budget to it, test the next headline',
        },
      },
    ],
  },
  'creative-strategy': {
    promise: 'A brand people remember — and words that make them act.',
    simple: 'We find the one idea that makes you different, then turn it into a look, a voice and a steady stream of content.',
    demo: 'calendar',
    makeover: 'content',
    steps: [
      {
        title: 'Discover',
        plain: 'Workshops and research to find what makes you different.',
        why: 'Most brands describe what they do. Strong brands say why it matters to the customer.',
        example: { label: 'Questions we ask in the workshop', list: ['If you disappeared tomorrow, what would customers miss?', 'Which competitor do you secretly admire — and why?', 'What do customers say about you when you’re not in the room?'] },
      },
      {
        title: 'Big idea',
        plain: 'One clear idea everything else is built on.',
        why: 'One idea, repeated everywhere, is remembered. Five ideas are forgotten.',
        example: { label: 'Example: from research to big idea', flow: { idea: 'Get your brand a voice of its own', outputs: ['Insight: clients feel generic', 'Promise: we make you distinct', 'Proof: bespoke, 360° work', 'Tone: bold, warm, confident'] } },
      },
      {
        title: 'Identity',
        plain: 'Logo, colours, type and imagery that carry the idea.',
        why: 'Every visual choice should trace back to the big idea — that’s what makes it feel “right”.',
        example: { label: 'From our work: Lucky Bay', list: ['Idea: native, natural, honest', 'Logo: waves of the lake at Lucky Bay', 'Type: Recoleta + Montserrat Light', 'Colour: ivory #E3D8D0 with earth tones'] },
      },
      {
        title: 'Voice & copy',
        plain: 'How the brand talks — simple rules anyone can follow.',
        why: 'Clear voice rules mean the website, sales team and social posts all sound like one brand.',
        example: { label: 'Example voice rule: say it simply', before: 'We leverage cross-functional synergies to deliver best-in-class, end-to-end solutions.', after: 'We make it simple. You see results.', analyse: true },
      },
      {
        title: 'Content system',
        plain: 'Pillars, templates and a monthly calendar so content stays on-brand.',
        why: 'Consistency builds memory. Pillars and templates make every post look and sound like the same brand.',
        example: { label: 'Example content pillars for a skincare brand', pillars: [{ name: 'Ingredients explained', share: 35 }, { name: 'Daily rituals', share: 25 }, { name: 'Real results', share: 25 }, { name: 'Community stories', share: 15 }], tag: 'One big idea a week, cut into reels, carousels, stories and email' },
      },
    ],
  },
  'website-strategy': {
    promise: 'A website that’s fast, clear and turns visitors into enquiries.',
    simple: 'We plan every page around one question: what should the visitor do next?',
    demo: 'wireframe',
    makeover: 'website',
    steps: [
      {
        title: 'Map',
        plain: 'We plan the pages and the path visitors take through them.',
        why: 'If visitors can’t find it in two clicks, for them it doesn’t exist.',
        example: { label: 'Example sitemap — max two clicks to anything', flow: { idea: 'Home', outputs: ['Services → 6 pages', 'Work → project pages', 'About & team', 'Contact & quote'] } },
      },
      {
        title: 'Wireframe',
        plain: 'Simple grey boxes first, so we agree on layout before colour.',
        why: 'Eyes scan in a Z or F shape. We put the headline top-left and the main button top-right.',
        example: { label: 'Eye-tracking rules we design to', list: ['Headline top-left, where eyes land first', 'Main button top-right, end of the Z', 'Short lines and bold first words for F-scanning', 'One primary action per screen'] },
      },
      {
        title: 'Design',
        plain: 'Your brand applied to every screen, desktop and mobile.',
        why: 'The five-second test: can a stranger say what you do and what to click?',
        example: { label: 'Example five-second test (illustrative)', scores: [{ name: 'Knew what we do', before: 30, after: 90 }, { name: 'Found the main button', before: 25, after: 95 }, { name: 'Trusted the brand', before: 40, after: 80 }] },
      },
      {
        title: 'Build',
        plain: 'Clean, fast code on a platform your team can update.',
        why: 'Every extra second of loading loses visitors. Speed is a design feature.',
        example: { label: 'Example speed budget (illustrative)', ab: [{ name: 'Old site — page weight', value: 8.2 }, { name: 'New site — page weight', value: 1.4 }], unit: 'MB per page', tag: 'Images compressed to WebP, code split by page' },
      },
      {
        title: 'Launch & grow',
        plain: 'Go live, measure, improve. Most sites launch in 4–6 weeks.',
        why: 'Launch is the start. Small monthly changes to buttons and headlines keep results climbing.',
        example: { label: 'Example button rewrite', before: 'Submit', after: 'Get my free quote in 24 hours' },
      },
    ],
  },
  'interior-design': {
    promise: 'Spaces that feel like your brand the moment people walk in.',
    simple: 'We handle everything from the first drawing to the day we hand you the keys.',
    demo: 'interior',
    showWork: false,
    steps: [
      { title: 'Brief', plain: 'Your space, budget, brand and how people will use it.', why: 'The first ten seconds in a space shape how people feel about the whole brand.', example: { label: 'Questions we ask', list: ['What should a visitor feel in the first ten seconds?', 'Where do people wait, meet and buy?', 'What must never change in your brand?'] } },
      { title: 'Space plan', plain: 'Layouts and flow — where people enter, wait, meet and buy.', why: 'Good flow quietly guides people to the right place without signs.', example: { label: 'We plan zones', flow: { idea: 'Visitor journey', outputs: ['Arrival & welcome', 'Explore & display', 'Meet & close', 'Exit & remember'] } } },
      { title: '3D render', plain: 'Photo-real images so you see it before it’s built.', why: 'Changes on screen cost nothing. Changes on site cost a lot.', example: { label: 'What you review', list: ['Photo-real renders', 'Material and colour options', 'Walkthrough of the space'] } },
      { title: 'Drawings & approvals', plain: 'Technical, architectural and MEP drawings, plus authority approvals.', why: 'Approvals delay most fit-outs. We handle them early so the build stays on time.', example: { label: 'Handled for you', list: ['Technical & MEP drawings', 'Local authority approvals', 'Material samples & sign-off'] } },
      { title: 'Build & handover', plain: 'Joinery, furniture and fit-out managed to the last detail.', why: 'One team from drawing to handover means no gaps between contractors.', example: { label: 'Our promise', text: 'No shortcuts — only professional, well-tested production and installation.' } },
    ],
  },
  'product-design': {
    promise: 'Packaging and products people want to pick up — and keep.',
    simple: 'We sketch it, render it in 3D, test real samples and manage production.',
    demo: 'journey',
    steps: [
      { title: 'Explore', plain: 'Who it’s for, where it’s sold and the feeling it should give.', why: 'On a shelf you have about three seconds to be noticed.', example: { label: 'Example brief', list: ['Product: 30 ml night serum', 'Buyer: women 25–40', 'Shelf: pharmacy & online', 'Feeling: calm, clinical, natural'] } },
      { title: 'Sketch', plain: 'Fast hand sketches of shapes, caps and labels.', why: 'Sketching 20 ideas in an hour beats perfecting one too early.', example: { label: 'What we explore', list: ['Bottle shape & grip', 'Dropper, pump or spray', 'Label layout', 'Unboxing moment'] } },
      { title: '3D render', plain: 'The best idea built in 3D — turn it, try colours and finishes.', why: 'You approve the look before any money goes into moulds and print.', example: { label: 'Try it below', text: 'Spin the 3D bottle, switch the finish, press for a dose.' } },
      { title: 'Prototype', plain: 'Real samples to check size, finish and feel.', why: 'Colours print differently on glass, card and plastic. Samples catch it early.', example: { label: 'We check', list: ['Print colour on the real material', 'Cap fit and dropper flow', 'Box size and protection'] } },
      { title: 'Produce', plain: 'We manage suppliers, print and quality control.', why: 'One team from sketch to shelf keeps the design exactly as approved.', example: { label: 'From our work: Lucky Bay', text: 'Boxes, bottles, bags and cards — designed and produced as one family.' } },
    ],
  },
  events: {
    promise: 'Stands and events people stop for, remember and talk about.',
    simple: 'One team designs it, builds it, runs it and films it — so you only deal with us.',
    demo: 'stand',
    steps: [
      { title: 'Brief', plain: 'Your goal, show, stand size and budget.', why: 'A clear goal decides everything — layout, tech and staffing.', example: { label: 'Example goal', text: '“Get 300 qualified leads at the show — not just badge scans.”' } },
      { title: 'Concept & 3D', plain: 'A stand design you can walk around in 3D before anything is built.', why: 'Seeing it in 3D avoids surprises on build day.', example: { label: 'Try it', text: 'Move your mouse over the 3D stand above, then press “Explode the build”.' } },
      { title: 'Approvals', plain: 'Organiser drawings, safety and power — handled.', why: 'Missed deadlines with organisers are the #1 cause of last-minute costs.', example: { label: 'Handled for you', list: ['Organiser approval', 'Structural & electrical', 'Rigging permits'] } },
      { title: 'Fabrication', plain: 'Built in our workshop, tested, then shipped.', why: 'Pre-building in the workshop means a fast, calm install at the venue.', example: { label: 'Made in-house', list: ['Carpentry & CNC', 'Large-format print', 'LED & AV'] } },
      { title: 'Show & after', plain: 'Build, staff, guest lists, filming — then dismantle and report.', why: 'The show ends in three days. The content and leads keep working for months.', example: { label: 'You receive', list: ['Photo & video', 'Lead report', 'Reusable stand parts'] } },
    ],
    pipeline: {
      title: 'How an exhibition stand gets built',
      stages: [
        { name: 'Design', items: ['Brief and concept', '3D render and walkthrough', 'Client sign-off'] },
        { name: 'Engineer', items: ['Technical drawings', 'Organiser approvals', 'Power and rigging plan'] },
        { name: 'Fabricate', items: ['Carpentry and CNC cutting', 'Paint and finishes', 'Print, LED and AV'] },
        { name: 'Build', items: ['Transport to venue', 'Overnight installation', 'Final snag check'] },
        { name: 'Show', items: ['Staff and guest lists', 'Photo and video', 'Dismantle and report'] },
      ],
    },
  },
}
