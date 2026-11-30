// Insights articles. Written in-house from the sources listed at the end of each article (researched November 2026).
// Every statistic links back to where it came from — keep it that way when editing.

export const articles = [
  {
    slug: 'vibe-coding-for-brands',
    category: 'Website Strategy',
    title: 'Vibe coding: build in a weekend, ship with care',
    dek: 'Describing software in plain English and letting AI write the code has gone from a joke tweet to a dictionary word. Here’s where it shines for brands, and where it quietly breaks.',
    date: 'November 2026',
    readTime: 3,
    cover: { glyph: '</>', tone: 'lime' },
    stats: [
      { value: '2025', label: 'Collins Dictionary’s Word of the Year: “vibe coding”' },
      { value: '25%', label: 'Of Y Combinator’s Winter 2025 startups had codebases 95%+ written by AI' },
      { value: '45%', label: 'Of AI-generated code samples failed security tests in Veracode’s 2025 report' },
    ],
    takeaways: [
      'Vibe coding is perfect for prototypes, landing pages and internal tools.',
      'Speed isn’t the risk. Shipping code nobody has read is.',
      'Use AI to build fast, then have a human review, test and secure it before it goes live.',
    ],
    sections: [
      {
        id: 'what',
        heading: 'From tweet to dictionary in nine months',
        key: 'Vibe coding means telling AI what you want in plain language, and letting it write the code.',
        body: [
          'On 2 February 2025, AI researcher Andrej Karpathy described “a new kind of coding” where you “fully give in to the vibes” and “forget that the code even exists.” He was talking about weekend projects, built by chatting with an AI and accepting whatever it wrote.',
          'The name stuck. By November, Collins Dictionary had made “vibe coding” its Word of the Year, defining it as using AI prompted by natural language to help write computer code. Collins put it neatly: programming by vibes, not variables.',
        ],
      },
      {
        id: 'why',
        heading: 'Why brands should care',
        key: 'Ideas that used to need a developer and a month can now be tested in an afternoon.',
        body: [
          'Marketing teams no longer have to wait in a dev queue to see an idea working. A campaign microsite, a product configurator, a quiz or a calculator can be clickable the same day, and you can put it in front of real customers before spending real money.',
          'Startups have gone all in: a quarter of Y Combinator’s Winter 2025 batch had codebases that were 95% or more AI-generated.',
        ],
      },
      {
        id: 'risk',
        heading: 'The catch: it works until it doesn’t',
        key: 'Nearly half of AI-generated code failed basic security tests.',
        body: [
          'Veracode tested more than 100 AI models on 80 coding tasks and found 45% of the code samples failed security tests against the OWASP Top 10, the industry’s list of the most common web vulnerabilities.',
          'The problems are growing as more vibe-coded apps go live. Georgia Tech researchers tracking security flaws linked to AI tools found 35 in March 2026 alone — more than in all of 2025. Their advice: review AI output the way you’d review a junior developer’s work.',
        ],
      },
      {
        id: 'how',
        heading: 'How to vibe code without the bad vibes',
        list: [
          ['Vibe the prototype, engineer the product', 'Use AI to explore ideas fast. Rebuild or harden anything that will handle real customers.'],
          ['Ask for production-ready code', 'Tell the AI about security, accessibility and performance up front, not after.'],
          ['Never paste secrets into code', 'API keys and passwords belong in secure settings, not in files the AI writes.'],
          ['Have a human read it', 'Someone who understands the code reviews every change before it ships.'],
          ['Test what matters', 'Forms, payments, logins and personal data get tested, every time.'],
        ],
      },
    ],
    sources: [
      { title: 'Collins’ Word of the Year for 2025 revealed — Shropshire Star (PA)', url: 'https://www.shropshirestar.com/showbiz/2025/11/06/collins-word-of-the-year-for-2025-revealed' },
      { title: '‘Vibe coding’ named Collins Dictionary’s Word of the Year — CNN', url: 'https://keyt.com/news/money-and-business/cnn-business-consumer/2025/11/06/vibe-coding-named-collins-dictionarys-word-of-the-year' },
      { title: 'Is vibe coding secure? — Snyk', url: 'https://snyk.io/articles/is-vibe-coding-secure/' },
      { title: 'Vibe Coding Security Debt — Cloud Security Alliance', url: 'https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-codegen-vulnerability-debt-20260406-csa/' },
      { title: 'Bad Vibes: AI-Generated Code is Vulnerable, Researchers Warn — Georgia Tech', url: 'https://hg.gatech.edu/node/689636' },
    ],
  },
  {
    slug: 'the-50-millisecond-first-impression',
    category: 'Website Strategy',
    title: 'You have 50 milliseconds. Here’s how to use them.',
    dek: 'Visitors judge your website before they read a single word. The good news: the things that win that first glance are simple and fixable.',
    date: 'November 2026',
    readTime: 3,
    cover: { glyph: '50ms', tone: 'lime' },
    stats: [
      { value: '50ms', label: 'Time people need to judge a web page’s visual appeal (Lindgaard et al., 2006)' },
      { value: '232', label: 'Users in the NN/g eyetracking study that found the F-pattern' },
      { value: 'F', label: 'The shape people scan in when a page gives them no better path' },
    ],
    takeaways: [
      'First impressions form in about 50 milliseconds and colour everything that follows.',
      'People scan, they don’t read. Put meaning in the first two words of every line.',
      'One clear headline, one clear action, fast loading. That’s most of the battle.',
    ],
    sections: [
      {
        id: 'blink',
        heading: 'The blink test',
        key: 'If the first glance fails, your great content never gets a chance.',
        body: [
          'In 2006, researchers at Carleton University flashed web pages at people for just 50 milliseconds and asked them to rate the visual appeal. Their snap verdicts matched the ratings people gave after looking for much longer.',
          'Psychologists call what happens next the halo effect. If people like what they see, they look for reasons to keep liking it, and they forgive small faults. If they don’t, they look for reasons to leave.',
        ],
      },
      {
        id: 'scan',
        heading: 'Nobody reads. Everybody scans.',
        key: 'Start headings, paragraphs and buttons with the words that carry the meaning.',
        body: [
          'Nielsen Norman Group’s eyetracking research found that people often scan in an F shape: across the top, across again a bit lower, then down the left edge. Their follow-up study found the pattern is still there on mobile, and mirrored in Arabic.',
          'The F-pattern isn’t a goal, it’s a warning sign. It happens when a page gives people no better path, so they skip whatever sits on the right.',
        ],
      },
      {
        id: 'fix',
        heading: 'Five fixes you can make this week',
        list: [
          ['Lead with the outcome', '“Exhibition stands that pull a crowd” beats “Welcome to our company”.'],
          ['One primary button', 'Same words, same colour, everywhere. Choices slow people down.'],
          ['Front-load every line', 'The first two words of a heading do most of the work.'],
          ['Show real proof early', 'A recognisable client logo or a real number above the fold.'],
          ['Make it fast', 'A slow page loses people before they even see your design.'],
        ],
      },
    ],
    sources: [
      { title: 'Web users judge sites in the blink of an eye — Nature (2006)', url: 'https://www.nature.com/news/2006/060109/full/news060109-13.html' },
      { title: 'F-Shaped Pattern For Reading Web Content — Nielsen Norman Group', url: 'https://nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/' },
      { title: 'F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant — Nielsen Norman Group', url: 'https://nngroup.com/articles/f-shaped-pattern-reading-web-content/' },
    ],
  },
  {
    slug: 'your-logo-is-not-your-brand',
    category: 'Creative Strategy',
    title: 'Your logo is not your brand. Your memory structures are.',
    dek: 'Brands grow by being easy to recognise, not by being beautiful. What marketing science says about the colours, shapes and sounds people actually remember.',
    date: 'November 2026',
    readTime: 3,
    cover: { glyph: 'Aa', tone: 'ink' },
    stats: [
      { value: '65%', label: 'Brands using assets unlikely to signal the brand on their own (JKR & Ipsos, 2023)' },
      { value: '15%', label: 'Companies doing a great job with their distinctive assets (same study)' },
      { value: '1', label: 'Message per ad works best, according to Ehrenberg-Bass research' },
    ],
    takeaways: [
      'Distinctive assets (colour, shape, type, sound, character) exist to trigger recognition, fast.',
      'Fame comes first: an asset only works if lots of buyers link it to you.',
      'Change assets slowly. A redesign that follows trends can erase years of memory.',
    ],
    sections: [
      {
        id: 'memory',
        heading: 'Branding is memory-making',
        key: 'If people have to think about whether it’s your brand, the asset isn’t working.',
        body: [
          'The Ehrenberg-Bass Institute calls them distinctive brand assets: the specific visual, audio or sensory cues that tell people something comes from you. A logo is one. So are a colour, a font, a character, a sound or even a smell.',
          'Their job isn’t to look good. It’s to make your brand easier to notice and remember in a busy feed or on a crowded shelf.',
        ],
      },
      {
        id: 'mistakes',
        heading: 'Most brands get this wrong',
        key: 'Only 15% of companies were found to be doing a great job with their assets.',
        body: [
          'Joint research by JKR and Ipsos found that 65% of brands were using assets that, seen on their own, probably wouldn’t signal the brand at all. Only 15% were doing a great job.',
          'The same research points to an untapped opportunity: characters and audio drive attention well, yet most brands barely use them.',
        ],
      },
      {
        id: 'build',
        heading: 'How to build assets that stick',
        list: [
          ['Pick a few and commit', 'One colour, one shape, one type style. Use them everywhere, every time.'],
          ['Show them with your name', 'Until people know them well, always pair assets with your brand name.'],
          ['Test fame without prompts', 'Show the asset alone and ask what brand it is. Prompted tests can overstate it by about 20 points.'],
          ['One message per execution', 'Build a richer brand over many ads, not by cramming one.'],
          ['Evolve, don’t revolutionise', 'Refresh the craft and keep the cues people already know.'],
        ],
      },
    ],
    sources: [
      { title: 'Are you comfortable defining DBAs? Most marketers aren’t — Mini MBA', url: 'https://minimba.com/articles/are-you-comfortable-defining-dbas-most-marketers-arent' },
      { title: 'Your brand assets may be working against you — Marketing Architects (with Jenni Romaniuk)', url: 'https://www.marketingarchitects.com/blog/v41-n3-your-brand-assets-may-be-working-against-you' },
      { title: 'Ehrenberg-Bass Professor on fame scores — Mumbrella', url: 'https://mumbrella.com.au/mumbrella360-ehrenberg-bass-professor-says-youre-poorly-branding-if-youre-focusing-on-assets-over-your-brand-832843' },
    ],
  },
  {
    slug: 'design-your-packaging-for-the-thumbnail',
    category: 'Product Design',
    title: 'Design your packaging for the thumbnail first',
    dek: 'Most product sales now start on a phone, where your beautiful pack becomes a blurry square the size of a stamp. Here’s how the best brands design for that moment.',
    date: 'November 2026',
    readTime: 2,
    cover: { glyph: '4W', tone: 'paper' },
    stats: [
      { value: '+24%', label: 'Magnum sales lift in an 8-week A/B test of mobile-ready hero images (Unilever)' },
      { value: '80+', label: 'Retailers in 40+ countries that adopted mobile-ready hero images' },
      { value: '4W', label: 'Brand, product type, variant and size: what a thumbnail must show' },
    ],
    takeaways: [
      'On a phone, small pack copy turns into an unreadable blur.',
      'A mobile-ready hero image shows the 4 Ws: brand, type, variant, size.',
      'Design the pack so it still reads at stamp size, and the shelf takes care of itself.',
    ],
    sections: [
      {
        id: 'blur',
        heading: 'The shelf moved to your pocket',
        key: 'Shoppers scroll fast, skip product titles and judge by the picture.',
        body: [
          'On a real shelf, size and shape tell you a lot. On a phone they disappear, and tiny pack text becomes a smudge. Unilever saw shoppers scrolling quickly, ignoring product titles and struggling to see detail.',
          'So it worked with the University of Cambridge’s Inclusive Design team on “mobile-ready hero images”: simplified product images built to read at thumbnail size.',
        ],
      },
      {
        id: 'proof',
        heading: 'It moves sales',
        key: 'In an eight-week A/B test, Magnum’s hero images lifted sales by 24%.',
        body: [
          'Unilever reported that Magnum hero images lifted sales by 24% in an eight-week A/B test with a retailer. The idea spread to more than 80 retailers in over 40 countries, and GS1 turned it into a global guideline.',
        ],
      },
      {
        id: 'how',
        heading: 'Design for the 4 Ws',
        list: [
          ['Brand', 'Big and simple. Your distinctive colour and shape do the heavy lifting.'],
          ['Product type', 'Say what it is, plainly: “Serum”, “Juice”, “Shampoo”.'],
          ['Variant', 'Flavour, scent or skin type in one bold word or colour cue.'],
          ['Size', 'Show the quantity clearly, because scale is invisible on a screen.'],
          ['Then run the squint test', 'Shrink your design to 150 pixels wide. If you can’t tell all four things in a second, nor can your customer.'],
        ],
      },
    ],
    sources: [
      { title: 'Improving the shopping experience on mobiles — University of Cambridge, Department of Engineering', url: 'https://www.eng.cam.ac.uk/node/4335' },
      { title: 'Unilever’s eCommerce journey on Mobile Ready Hero Image design — Greenbook', url: 'https://greenbook.org/insights/insights-that-work/unilevers-ecommerce-journey-with-skim-on-mobile-ready-hero-image-design' },
      { title: 'Mobile Ready Hero Images — GS1 Sweden', url: 'https://gs1.se/en/standards-and-services/mobile-ready-hero-images/' },
    ],
  },
  {
    slug: 'make-video-that-works-on-mute',
    category: 'Digital Strategy',
    title: 'Make video that works on mute',
    dek: 'Most people watch with the sound off, especially in public. If your story only works with audio, most of your audience never hears it.',
    date: 'November 2026',
    readTime: 3,
    cover: { glyph: 'Mute', tone: 'ink' },
    stats: [
      { value: '69%', label: 'Watch video with the sound off in public places (Verizon Media & Publicis Media)' },
      { value: '80%', label: 'Say they’re more likely to finish a video when captions are available' },
      { value: '80%', label: 'Of caption users have no hearing impairment' },
    ],
    takeaways: [
      'Plan every video to be understood with no sound at all.',
      'Captions aren’t just accessibility: they keep people watching.',
      'Hook with a visual and on-screen words in the first second.',
    ],
    sections: [
      {
        id: 'silent',
        heading: 'The silent majority',
        key: '69% of people watch with the sound off when they’re in public.',
        body: [
          'A Verizon Media and Publicis Media survey of over 5,600 US consumers found 69% watch video with the sound off in public, and a quarter do so even in private. The most common reasons: being somewhere quiet, having no headphones or waiting in line.',
          'Captions aren’t a niche need either. 80% of people who use them have no hearing impairment.',
        ],
      },
      {
        id: 'captions',
        heading: 'Captions keep people watching',
        key: '80% say they’re more likely to watch to the end when captions are on.',
        body: [
          'In the same study, 80% said they’re more likely to finish a video with captions, and over a third said captions actually made them turn the sound on, because they got interested.',
          'That makes captions a growth lever, not a compliance chore.',
        ],
      },
      {
        id: 'playbook',
        heading: 'A mute-first checklist',
        list: [
          ['Hook in one second', 'Open on movement, a face or a bold line of text, not a slow logo.'],
          ['Burn in captions', 'Big, high-contrast, two lines at most, inside the safe area.'],
          ['Show, then say', 'Every key point should be visible: product, result, price, action.'],
          ['Brand early and often', 'Use your colours and logo in the first few seconds, not only at the end.'],
          ['End with one action', '“Book a visit” or “Shop now”, on screen, not just in the voiceover.'],
        ],
      },
    ],
    sources: [
      { title: 'Verizon Media and Publicis Media find viewers want captions — 3Play Media', url: 'https://www.3playmedia.com/?p=15231' },
      { title: '80% of video caption users aren’t hearing impaired, finds Verizon — Streaming Media', url: 'https://www.streamingmedia.com/Articles/News/Online-Video-News/80-of-Video-Caption-Users-Arent-Hearing-Impaired-Finds-Verizon-131860.aspx' },
      { title: 'Verizon Media survey on captions — MarketingCharts', url: 'https://www.marketingcharts.com/digital/video-108656/page/2?et_blog' },
    ],
  },
  {
    slug: 'aieo-get-your-brand-recommended-by-ai',
    category: 'Digital Strategy',
    title: 'AIEO: how to get your brand recommended by AI',
    dek: 'Buyers now ask ChatGPT, Gemini and Perplexity before they ever see a search results page. AI engine optimisation is how you make sure your name is in the answer.',
    date: 'November 2026',
    readTime: 7,
    cover: { glyph: 'AI', tone: 'lime' },
    stats: [
      { value: '25%', label: 'Forecast drop in traditional search volume by end of 2026 (Gartner)' },
      { value: '6.5×', label: 'More likely to be cited via third-party sources than your own site' },
      { value: '2028', label: 'When AI search visitors are projected to overtake organic traffic (Semrush)' },
    ],
    takeaways: [
      'AIEO (also called GEO or AEO) is about being cited inside AI answers, not just ranking a link.',
      'AI engines lean heavily on third-party validation — reviews, press and industry listings.',
      'Write for questions, add original data, and structure pages so machines can lift clean answers.',
      'Measure AI share of voice alongside rankings and traffic.',
    ],
    sections: [
      {
        id: 'what-changed',
        heading: 'What changed',
        body: [
          'For twenty years, being found online meant ranking on page one of Google. That is no longer the whole story. A growing share of buyers now ask an AI assistant — ChatGPT, Google AI Overviews, Gemini, Perplexity, Copilot or Claude — and get a written answer with a shortlist of recommendations, often without clicking a single link.',
          'The numbers behind the shift are hard to ignore. Gartner forecasts that traditional search volume will fall 25% by the end of 2026, and Semrush projects that visitors arriving from AI search will outnumber traditional organic visitors by early 2028. McKinsey goes further, projecting that AI-assisted search will influence 60% of purchase decisions by 2027.',
        ],
      },
      {
        id: 'seo-aeo-geo',
        heading: 'SEO, AEO, GEO, AIEO — what’s the difference?',
        body: [
          'The acronyms are still settling, but the idea is consistent. SEO gets your page ranked so a person clicks through. AEO (answer engine optimisation) grew out of featured snippets and voice search. GEO (generative engine optimisation) — what we call AIEO — is the next layer: structuring your brand’s content and reputation so that AI systems cite, quote and recommend you inside the answer itself.',
          'AIEO does not replace SEO. Many AI tools still lean on search indexes to find sources, so strong SEO remains the foundation. The difference is the goal: not a blue link, but a mention in the sentence the buyer actually reads.',
        ],
      },
      {
        id: 'how-ai-chooses',
        heading: 'How AI decides who to recommend',
        body: [
          'Generative engines don’t show ten links and let people choose. They synthesise an answer — often a shortlist with trade-offs — from sources they consider authoritative and easy to extract from.',
          'Two patterns stand out. First, third-party validation matters enormously: one analysis found brands are 6.5 times more likely to be cited through third-party sources than through their own websites, and some engines, including ChatGPT and Claude, appear especially weighted towards earned media. Second, every engine builds its own information ecosystem, so being visible in one does not guarantee visibility in another.',
        ],
      },
      {
        id: 'playbook',
        heading: 'A practical AIEO playbook',
        list: [
          ['Write for real questions', 'Turn headings into the questions buyers ask — “Which agency builds exhibition stands in Dubai?” beats “Our Services”. Conversational queries match conversational headings.'],
          ['Add information gain', 'AI systems favour content with something new: original data, frameworks and first-hand perspectives that aren’t repeated in every other article.'],
          ['Structure for extraction', 'Comparison tables, pros and cons, clear value propositions and explicit trade-offs give engines clean passages to lift.'],
          ['Earn third-party mentions', 'Press coverage, directories, reviews, awards and partner pages are where engines look for proof. Map which sources each engine trusts in your category.'],
          ['Fix the technical layer', 'Fast, crawlable pages with clean structured data. AIEO is as much a technical problem as a content one.'],
          ['Refresh and measure', 'Update key pages regularly and track AI share of voice — how often, and how accurately, AI mentions you versus competitors.'],
        ],
      },
      {
        id: 'where-to-start',
        heading: 'Where to start this month',
        body: [
          'Ask the major AI assistants the ten questions your best customers ask before buying. Note who gets recommended, which sources are cited, and whether what’s said about you is accurate. That gap analysis becomes your roadmap: which pages to restructure, which data to publish, and which publications and platforms to earn a place in.',
          'The brands that move first build a compounding advantage — once an engine trusts you as a source in your category, it tends to keep coming back.',
        ],
      },
    ],
    sources: [
      { title: 'Search Engine Optimization in 2026: Why SEO Alone Won’t Save Your Brand — Big Eye Agency', url: 'https://www.bigeyeagency.com/insights/search-engine-optimization-in-2026-why-seo-alone-wont-save-your-brand-and-what-will' },
      { title: 'What Is Generative Engine Optimization and Why Your Brand Needs It in 2026 — Magnet', url: 'https://magnet.co/articles/what-is-generative-engine-optimization-and-why-your-brand-needs-it-in-2026' },
      { title: 'Generative Engine Optimization in 2026 — EMARKETER', url: 'https://www.emarketer.com/content/generative-engine-optimization-2026' },
      { title: 'Generative Engine Optimization: A Guide for Brands in 2026 — Brandi AI', url: 'https://mybrandi.ai/?p=4213' },
    ],
  },
  {
    slug: 'ai-influence-on-content-and-branding',
    category: 'Creative Strategy',
    title: 'How AI is reshaping content and branding',
    dek: 'Almost every marketing team now creates with AI. The winners are not the ones producing the most — they are the ones whose brand still feels human, consistent and worth trusting.',
    date: 'November 2026',
    readTime: 8,
    cover: { glyph: 'Aa', tone: 'paper' },
    stats: [
      { value: '87%', label: 'Of marketers use generative AI in at least one workflow, up from 51% in 2024 (Salesforce)' },
      { value: '45%', label: 'Would trust a brand less if its ads were made mainly with AI (YouGov Australia)' },
      { value: '74%', label: 'Say brands have a duty to disclose AI use in advertising (Cint)' },
    ],
    takeaways: [
      'AI has made content cheap and fast — which makes generic content worthless.',
      'Consumers are wary of AI-made ads, but the damage comes from undisclosed or soulless work, not AI itself.',
      '“AI-assisted, human-led” is the positioning audiences trust most.',
      'A strong brand system — voice, visuals, rules — is what keeps AI output on-brand.',
    ],
    sections: [
      {
        id: 'machine-speed',
        heading: 'Content at machine speed',
        body: [
          'In two years, generative AI went from experiment to default. Salesforce’s State of Marketing survey found 87% of marketers now use it in at least one workflow, up from 51% in 2024, and HubSpot reports that 96% of content marketers have AI in their core workflow. Budgets are following: Gartner’s 2026 CMO Spend Survey found marketing leaders allocating an average of 15.3% of their budget to AI, while overall budgets stayed flat.',
          'Creative work is no exception. An IAB report in early 2026 found 83% of advertising executives say their companies use AI in the creative process, up from 60% in 2024. The payoff is real — three-quarters of organisations using generative AI tell Adobe it has increased their content volume.',
        ],
      },
      {
        id: 'sameness',
        heading: 'The sameness problem',
        body: [
          'When everyone can produce unlimited content, volume stops being an advantage. The same tools, trained on the same internet, tend to produce the same safe, polished, forgettable work. Marketers feel it: in HubSpot’s 2026 State of Marketing survey, 62.7% said more unique, human-centred content is needed to compete with AI-generated content.',
          'There is evidence that brand personality is what gets lost. A study by the Brand Science Institute at the University of Hamburg compared AI-written and copywriter-written content and found the human copy produced a more consistent, authentic perception of brand personality — one that matched the brand’s actual identity. As one branding studio puts it: without a clear brand system behind the prompts, the output is generic no matter how clever the prompt.',
        ],
      },
      {
        id: 'trust',
        heading: 'The trust question',
        body: [
          'Audiences are paying attention. In YouGov research from May 2026, 45% of Australians said they would trust a brand less if they discovered its advertising was made mainly with AI, and 48% said AI-generated ads made them feel uneasy or sceptical about the brand. A separate YouGov study for Meltwater found 32% of consumers would trust a brand less if they knew its content was AI-generated, against only 15% who would trust it more.',
          'But the picture is more nuanced than “AI bad”. Cint’s 2026 research in the UK and US found that knowing an ad was made by AI didn’t significantly shift most people’s view of the brand — the largest group stayed neutral. What does move trust is honesty: 74% said brands have a duty to disclose AI use, and 44% said discovering undisclosed AI advertising would reduce their trust.',
        ],
      },
      {
        id: 'disclosure',
        heading: 'Disclosure done right',
        body: [
          'How you say it matters as much as whether you say it. Researchers at Linnaeus University found that using AI didn’t damage trust in itself — clumsy disclosure, or ads that felt like they had no human presence, did. Young viewers trusted ads labelled “created with AI assistance and human supervision” more than ones labelled “fully AI-generated”, which they described as cheap and lazy.',
          'Context matters too. Disclosure hurts most when the product’s value is human craft — handmade goods, for example — and least when the brand is selling efficiency. Consumers are generally more relaxed about AI in entertainment and marketing than in news or high-trust categories, and people who understand how AI works are noticeably less sceptical of it.',
        ],
      },
      {
        id: 'identity',
        heading: 'What AI changes for brand identity',
        body: [
          'For brand identity, AI is less a replacement than a multiplier. Identity systems are becoming living systems: modular logos, adaptive layouts and personalised assets that flex across every channel, generated within rules a brand team sets. Brand voice can be held consistent across thousands of pieces of content — but only if the voice is properly defined first.',
          'AI also helps protect brands, monitoring channels for misuse and keeping campaigns consistent as they scale. And there’s a practical reason to keep humans in the loop: purely AI-generated content is generally not copyrightable, so the work a brand actually owns is the work with meaningful human authorship.',
        ],
      },
      {
        id: 'playbook',
        heading: 'A playbook for AI-era brands',
        list: [
          ['Build the brand system first', 'Codify voice, visual rules, messaging pillars and examples of what’s on- and off-brand. This is what turns AI from a generic generator into your generator.'],
          ['AI for drafts, humans for meaning', 'Use AI for research, variations, resizing and first drafts. Keep strategy, ideas, final copy and craft with people who know the brand.'],
          ['Disclose with confidence', 'Be upfront, and frame it accurately: AI-assisted, human-led. Never hide it, and never let it feel like no one cared.'],
          ['Protect the human signals', 'Real faces, real stories, founder voices, behind-the-scenes and craft details are now differentiators — invest in them.'],
          ['Own your assets', 'Make sure the work that matters most — identity, campaigns, flagship content — has clear human authorship you can protect.'],
          ['Measure trust, not just output', 'Track sentiment, brand consistency and quality alongside volume and cost savings.'],
        ],
      },
      {
        id: 'bottom-line',
        heading: 'The bottom line',
        body: [
          'AI has made content abundant. That makes the things it can’t fake — a point of view, taste, consistency and honesty — more valuable than ever. The brands that win will use AI to move faster while making sure every piece still sounds unmistakably like them.',
        ],
      },
    ],
    sources: [
      { title: 'AI Marketing Statistics 2026 (Salesforce State of Marketing data) — 16best', url: 'https://16best.net/ai-marketing-statistics/' },
      { title: 'The 2026 State of AI Adoption in B2B Marketing (HubSpot, Gartner data) — Emulent', url: 'https://emulent.com/wp-content/uploads/2026/08/The-2026-State-of-AI-Adoption-in-B2B-Marketing.pdf' },
      { title: 'AI marketing statistics (Adobe data) — Supermetrics', url: 'https://supermetrics.com/blog/ai-marketing-statistics' },
      { title: 'AI content marketing statistics (HubSpot 2026 State of Marketing) — Shno', url: 'https://www.shno.co/marketing-statistics/ai-content-marketing-statistics' },
      { title: 'AI-generated ads raise consumer trust concerns (Cint, IAB data) — Dealership Guy', url: 'https://news.dealershipguy.com/p/ai-generated-ads-raise-consumer-trust-concerns-as-more-dealerships-embrace-the-technology' },
      { title: 'AI: friend or foe? Exploring the impact of AI on ads — Cint', url: 'https://www.cint.com/knowledge-center/ai-friend-or-foe-exploring-the-impact-of-ai-on-ads/' },
      { title: 'Many Australians lose brand trust when they know they are seeing AI-generated ads — AdNews', url: 'https://www.adnews.com.au/news/many-australians-lose-brand-trust-when-they-know-they-are-seeing-ai-generated-ads' },
      { title: 'Trust in the Age of AI (YouGov) — Meltwater', url: 'https://www.meltwater.com/en/blog/generative-ai-trust-yougov' },
      { title: 'AI disclosure: when it does and doesn’t hurt brands — MediaCat', url: 'https://mediacat.uk/?p=45222' },
      { title: 'Consumer Trust in AI-Generated Advertisements — Journal of Communication Studies and Society', url: 'https://journal.undiknas.ac.id/index.php/commusty/article/view/7734' },
      { title: 'One-click creation (Brand Science Institute study) — German Design Council', url: 'https://www.german-design-council.de/en/design-perspectives/article-detail/one-click-creation' },
      { title: 'AI Is Changing Branding Whether You’re Ready or Not — Clay', url: 'https://clay.global/blog/brand-strategy-guide/ai-branding' },
      { title: 'How Marketing Leaders Are Using GenAI for Content Creation in 2026 — Skyword', url: 'https://skyword.com/contentstandard/new-research-genai-adoption-insights-for-marketing-leaders' },
    ],
  },
  {
    slug: 'new-tech-reshaping-exhibition-stands',
    category: 'Events',
    title: 'The new tech reshaping exhibition stands',
    dek: 'AI hosts, holographic focal points, hands-on demos and real measurement. What actually earns attention on the show floor in 2026 — and what’s just expensive decoration.',
    date: 'November 2026',
    readTime: 6,
    cover: { glyph: '3D', tone: 'ink' },
    stats: [
      { value: '91%', label: 'Of exhibition companies now use AI (UFI Global Exhibition Barometer, July 2026)' },
      { value: '61%', label: 'Of attendees define “immersive” as hands-on product interaction (Freeman)' },
      { value: '40m+', label: 'Distance a 2×3m LED wall can draw attention from' },
    ],
    takeaways: [
      'AI is running the stand’s back office: lead scoring, meeting matchmaking and follow-ups.',
      'Hands-on interaction beats spectacle — design one rehearsed “peak moment” per stand.',
      'Replace badge counts with stop rate, dwell time and qualified conversations.',
      'Modular, reusable stands are winning on both sustainability and cost.',
    ],
    sections: [
      {
        id: 'ai-backoffice',
        heading: 'AI moves into the stand',
        body: [
          'The exhibition industry has adopted AI faster than most: UFI’s July 2026 Global Exhibition Barometer reports that 91% of companies now use it. On the stand, the biggest impact is quiet and operational — scoring leads while the conversation is still happening, matching visitors to meetings before the show, and drafting personalised follow-ups the same evening.',
          'More visible are AI hosts: avatars or holographic presenters that greet visitors in their own language, ask a couple of qualifying questions and hand warm leads to your team. Done well, they free staff for the conversations that matter. If you use a real person’s likeness, contract the rights before production.',
        ],
      },
      {
        id: 'hands-on',
        heading: 'Hands-on beats spectacle',
        body: [
          'Immersive doesn’t have to mean multi-sensory décor. In Freeman’s research, 61% of attendees defined an immersive experience as hands-on interaction with the product. Visitors who have a genuine peak moment are 85% more likely to return — yet only 40% say they had one.',
          'The fix is to design for it: one scheduled, rehearsed moment per stand — a reveal, a live demo, a product you can pick up — supported by compact “micro-experience” zones where a single visitor can explore a simulation or personalised content for 60 to 90 seconds.',
        ],
      },
      {
        id: 'focal-points',
        heading: 'Focal points that stop the aisle',
        body: [
          'A single holographic display — a fan or a HoloBox — has become an affordable way to stop foot traffic, with screens nearby carrying the detail. LED walls are now appearing even on small stands: a 2×3m wall creates movement that’s visible from more than 40 metres away.',
          'Content needs its own brief. Aisle-native loops work best at 20–30 seconds, on dark backgrounds, with one subject and no fine print — and they double as social clips after the show.',
        ],
      },
      {
        id: 'measurement',
        heading: 'Measurement grows up',
        body: [
          'Badge scans alone no longer justify the budget. Stands now combine badge scanning, NFC tap stations, QR-triggered forms and footfall heatmapping to track what matters: stop rate, dwell time, interactions and qualified conversations. Set a baseline against the previous edition, and name the metric for every piece of tech before the show opens.',
          'Venues are becoming data partners too. Organisers increasingly publish footfall patterns and sector reports — Dubai World Trade Centre’s annual impact assessments are one example — so ask for last edition’s traffic data before you sign a floor plan.',
        ],
      },
      {
        id: 'modular',
        heading: 'Modular and reusable by default',
        body: [
          'Modular stands dominated EuroShop 2026, and procurement teams are following: reusable frames, rented technology and digital 3D assets replace builds that used to be reprinted and binned after three days. Printing has improved too, with larger seamless fabric graphics — and new processes in Europe can recycle printed exhibition fabric into other textiles, furnishings and even footwear.',
        ],
      },
      {
        id: 'checklist',
        heading: 'A stand checklist for your next show',
        list: [
          ['One goal', 'Leads, launches, awareness or press — pick the primary objective and let it decide the tech budget.'],
          ['One peak moment', 'Schedule it, rehearse it, and staff the spot where people stop.'],
          ['One focal point', 'A hologram or LED wall to stop the aisle; screens for the detail.'],
          ['Aisle-native content', '20–30 second loops, built for distance, reusable on social.'],
          ['Real metrics', 'Stop rate, dwell time and qualified conversations, benchmarked against last year.'],
          ['Reusable build', 'Modular structure and rented tech, designed to travel to the next show.'],
        ],
      },
    ],
    sources: [
      { title: 'Exhibition stand design trends 2026 — Adam Expo Stand', url: 'https://adamexpostand.com/exhibition-stand-design-trends-2026/' },
      { title: 'Exhibition stand design trends at IFEMA Madrid 2026 — Adam Expo Stand', url: 'https://adamexpostand.com/exhibition-stand-design-trends-ifema-madrid-2026/' },
      { title: 'Top Exhibition Stand Design Trends 2026 — Adam Expo Stand', url: 'https://adamexpostand.com/?p=5939' },
      { title: 'EuroShop highlights 5 trends for exhibition stands — Bizcommunity', url: 'https://www.bizcommunity.com/article/euroshop-highlights-5-trends-for-exhibition-stands-170786a' },
    ],
  },
]
