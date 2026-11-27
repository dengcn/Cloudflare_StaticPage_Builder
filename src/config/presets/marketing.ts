import type { SiteConfig } from '../types';

/**
 * Marketing & Creative Agency preset — "Momentum Studio"
 *
 * Category features: filterable portfolio, client logo marquee, service
 * packages, and a lead-generation project inquiry form.
 */
export const marketingPreset: SiteConfig = {
  category: 'marketing',

  business: {
    name: 'Momentum Studio',
    legalName: 'Momentum Studio LLC',
    tagline: 'Brand and demand, built to compound.',
    description:
      'A twelve-person brand and growth studio in Austin working with founder-led companies between Series A and Series C. We build the identity, the site, and the demand engine — then hand you the keys.',
    logo: '/assets/library/marketing/logo.svg',
    logoAlt: 'Momentum Studio logo',
    phone: '(512) 555-0134',
    email: 'projects@momentumstudio.co',
    address: {
      street: '1108 East 6th Street, Studio 4',
      city: 'Austin',
      region: 'TX',
      postalCode: '78702',
      country: 'US',
    },
    geo: { latitude: 30.2642, longitude: -97.7315 },
    hours: [
      {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      { days: ['Saturday', 'Sunday'], closed: true },
    ],
    social: [
      { label: 'Instagram', href: 'https://instagram.com/momentumstudio', icon: 'globe' },
      { label: 'LinkedIn', href: 'https://linkedin.com/company/momentumstudio', icon: 'briefcase' },
      { label: 'Dribbble', href: 'https://dribbble.com/momentumstudio', icon: 'star' },
    ],
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=-97.7420%2C30.2585%2C-97.7210%2C30.2699&layer=mapnik&marker=30.2642%2C-97.7315',
    founded: '2017',
    priceRange: '$$$',
  },

  theme: {
    primary: '#6d28d9',
    secondary: '#4c1d95',
    accent: '#db2777',
    background: '#fdfcff',
    foreground: '#1b1233',
    muted: '#f4efff',
    border: '#e6dcfb',
    headingFont:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    bodyFont:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    radius: '1rem',
  },

  nav: [
    { label: 'Work', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Studio', href: '/about' },
    { label: 'Start a project', href: '/contact' },
  ],

  cta: { label: 'Start a project', href: '/contact' },

  seo: {
    title: 'Momentum Studio — Brand & Growth Studio in Austin, TX',
    description:
      'Brand identity, websites, and demand generation for founder-led companies. A twelve-person studio in Austin, shipping work that compounds.',
    ogImage: '/assets/library/marketing/og.svg',
    keywords: [
      'brand studio Austin',
      'B2B website design',
      'demand generation agency',
      'startup branding',
    ],
  },

  forms: {
    title: 'Start a project',
    description:
      'Tell us what you are building and what is not working yet. We reply within two business days with a point of view — not a brochure.',
    subjects: [
      'Brand identity',
      'Website design & build',
      'Demand generation',
      'Design retainer',
      'Something else',
    ],
    successMessage:
      'Got it — your brief is with our studio lead. Expect a reply within two business days.',
    privacyNote: 'No newsletters, no sequences. One human replies, then we talk.',
    submitLabel: 'Send project brief',
  },

  home: {
    title: 'Work',
    description: 'Brand, web, and demand work from Momentum Studio.',
    sections: [
      {
        type: 'hero',
        eyebrow: 'Austin, Texas · Est. 2017',
        title: 'Work that keeps working after launch.',
        description:
          'We build brands, websites, and demand engines for companies that have found product-market fit and now need to be understood.',
        image: '/assets/library/marketing/hero.svg',
        cta: { label: 'Start a project', href: '/contact' },
        secondaryCta: { label: 'See the work', href: '/services' },
      },
      {
        type: 'logos',
        background: 'muted',
        eyebrow: 'Clients',
        title: 'Teams we have shipped with',
        description: 'A selection of the companies we have partnered with — logos are placeholders.',
        logos: [
          { name: 'Northbeam' },
          { name: 'Cadence' },
          { name: 'Fieldnote' },
          { name: 'Halcyon' },
          { name: 'Trellis' },
          { name: 'Orbit Labs' },
        ],
      },
      {
        type: 'portfolio',
        eyebrow: 'Selected work',
        title: 'Recent projects',
        description:
          'Filter by discipline. Every project below is a placeholder — replace with real case studies and images.',
        limit: 6,
      },
      {
        type: 'stats',
        stats: [
          { value: '68', label: 'Brands launched' },
          { value: '3.4×', label: 'Median pipeline lift' },
          { value: '12', label: 'People in the studio' },
          { value: '94%', label: 'Clients return for phase two' },
        ],
      },
      {
        type: 'services',
        eyebrow: 'What we do',
        title: 'Three ways to work together',
        description:
          'A project, a sprint, or a standing seat on your team. Most clients start with one and stay for the others.',
        limit: 3,
        cta: { label: 'Services in detail', href: '/services' },
      },
      {
        type: 'testimonials',
        eyebrow: 'Client words',
        title: 'What partners say',
        testimonials: [
          {
            quote:
              'They rebuilt our positioning in three weeks and our sales team stopped improvising on calls. That alone was worth the fee.',
            author: 'Elena Vasquez',
            role: 'CMO, Northbeam',
            rating: 5,
          },
          {
            quote:
              'The site launched in six weeks and our demo requests doubled in the first quarter. No drama, no missed dates.',
            author: 'Jonah Price',
            role: 'Founder, Fieldnote',
            rating: 5,
          },
          {
            quote:
              'Most agencies hand over a deck. Momentum handed over a design system our team still uses daily.',
            author: 'Amara Diallo',
            role: 'Head of Product, Cadence',
            rating: 5,
          },
        ],
      },
      {
        type: 'process',
        eyebrow: 'How we work',
        title: 'A studio process, not an agency funnel',
        description:
          'Six weeks from kickoff to launch is normal. Here is what those weeks look like.',
        background: 'muted',
      },
      {
        type: 'cta',
        title: 'Have a project in mind?',
        description: 'We take on six to eight engagements a year. Tell us about yours.',
        cta: { label: 'Start a project', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  about: {
    title: 'The Studio',
    description:
      'Twelve people in Austin building brands and demand engines for founder-led companies.',
    eyebrow: 'About Momentum',
    paragraphs: [
      'Momentum started in 2017 as two designers and a strategist in a shared office on East 6th. We had one rule that has not changed: no work we would not put in the portfolio.',
      'Today we are twelve — strategy, design, engineering, and a small growth team that stays on after launch. We work with six to eight clients a year, which is the number that lets every project have a senior lead from kickoff to handover.',
      'We are deliberately not a full-service agency. No media buying, no PR retainers, no content mill. If a project needs those, we will introduce you to people who do them well and stay in our lane.',
    ],
    image: '/assets/library/marketing/about.svg',
    values: [
      {
        title: 'Strategy before pixels',
        description:
          'Every project opens with a positioning sprint. Design decisions get easier once the argument is clear.',
        icon: 'sparkles',
      },
      {
        title: 'Ship, then sharpen',
        description:
          'We launch in weeks, not quarters, then improve with real traffic instead of opinions.',
        icon: 'arrow-right',
      },
      {
        title: 'Handover is the deliverable',
        description:
          'Design systems, docs, and a working site your team can run without calling us.',
        icon: 'briefcase',
      },
    ],
    sections: [
      {
        type: 'team',
        eyebrow: 'People',
        title: 'Who you will work with',
        background: 'muted',
      },
      {
        type: 'cta',
        title: 'Come see the studio.',
        description: 'We are on East 6th, coffee is good, and the door is usually open.',
        cta: { label: 'Start a project', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  servicesPage: {
    title: 'Work & Services',
    description:
      'Brand identity, website design and build, and demand generation — plus the packages we run them in.',
    eyebrow: 'Selected work',
    sections: [
      {
        type: 'portfolio',
        title: 'Case studies',
        description: 'Filter by discipline. Placeholder projects until real case studies are added.',
      },
      {
        type: 'pricing',
        eyebrow: 'Packages',
        title: 'How engagements are priced',
        description:
          'Fixed scope, fixed fee. Every package includes strategy, design, build, and a two-week launch support window.',
        background: 'muted',
      },
      {
        type: 'faq',
        eyebrow: 'Working together',
        title: 'Practical questions',
        faqs: [
          {
            question: 'How long does a project take?',
            answer:
              'Brand identity runs four to six weeks. Website design and build runs six to ten weeks depending on scope. Retainers start the month after.',
          },
          {
            question: 'Who owns the work?',
            answer:
              'You do, on final payment. That includes source files, the design system, and the repository.',
          },
          {
            question: 'Do you work with early-stage startups?',
            answer:
              'Usually we work with companies past Series A — there is enough signal to build on. We make exceptions for exceptional teams.',
          },
          {
            question: 'Can you work with our in-house team?',
            answer:
              'Yes, and it is our favourite way to work. We plug into your rituals and hand over as we go rather than at the end.',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Tell us what you are building.',
        cta: { label: 'Start a project', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  contactPage: {
    title: 'Start a Project',
    description:
      'Send Momentum Studio a project brief and we will reply within two business days.',
    eyebrow: 'New business',
    sections: [
      { type: 'contact', title: 'Project inquiry' },
      { type: 'hours', title: 'Studio hours', background: 'muted' },
      { type: 'map', title: 'Find the studio' },
    ],
  },

  services: [
    {
      title: 'Brand identity',
      description:
        'Positioning, naming, visual identity, and the messaging system that keeps it consistent after we leave.',
      icon: 'sparkles',
      price: 'From $28k',
      features: [
        'Positioning sprint',
        'Identity system + guidelines',
        'Messaging architecture',
        'Launch assets',
      ],
      href: '/contact',
    },
    {
      title: 'Website design & build',
      description:
        'Marketing sites and product surfaces built in your stack, measured on conversion rather than compliments.',
      icon: 'globe',
      price: 'From $42k',
      features: [
        'UX and content design',
        'Front-end build',
        'CMS handover',
        'Analytics & QA',
      ],
      href: '/contact',
    },
    {
      title: 'Demand generation',
      description:
        'Paid, organic, and lifecycle programmes with a measurement layer that survives a CFO review.',
      icon: 'chart',
      price: 'From $9k/mo',
      features: [
        'Channel strategy',
        'Campaign creative',
        'Landing page system',
        'Reporting dashboard',
      ],
      href: '/contact',
    },
    {
      title: 'Design retainer',
      description:
        'A senior designer and a strategist on your team, in your tools, on a predictable monthly cadence.',
      icon: 'users',
      price: 'From $12k/mo',
      features: ['Two active workstreams', 'Weekly working sessions', '48-hour turnaround'],
      href: '/contact',
    },
    {
      title: 'Product marketing',
      description:
        'Launch narratives, sales enablement, and the pitch deck that stops the room from scrolling.',
      icon: 'briefcase',
      price: 'From $18k',
      features: ['Launch plan', 'Sales deck & one-pager', 'Competitive positioning'],
      href: '/contact',
    },
    {
      title: 'Content systems',
      description:
        'Editorial strategy and a production system your team can sustain — not a content calendar that dies in month two.',
      icon: 'quote',
      price: 'From $7k/mo',
      features: ['Editorial strategy', 'Templates & briefs', 'Monthly production'],
      href: '/contact',
    },
  ],

  portfolio: {
    filters: ['Brand', 'Website', 'Campaign', 'Retail'],
    items: [
      {
        title: 'Northbeam — repositioning a data platform',
        category: 'Brand',
        description:
          'A new category narrative and identity system for a analytics company moving upmarket.',
        image: '/assets/library/marketing/work-1.svg',
        tags: ['Positioning', 'Identity', 'Messaging'],
        href: '/contact',
      },
      {
        title: 'Fieldnote — marketing site rebuild',
        category: 'Website',
        description:
          'Six-week rebuild that doubled demo requests and cut page weight by 62%.',
        image: '/assets/library/marketing/work-2.svg',
        tags: ['Design', 'Build', 'CMS'],
        href: '/contact',
      },
      {
        title: 'Cadence — launch campaign',
        category: 'Campaign',
        description:
          'Integrated launch across paid, lifecycle, and events for a new product line.',
        image: '/assets/library/marketing/work-3.svg',
        tags: ['Campaign', 'Paid media', 'Creative'],
        href: '/contact',
      },
      {
        title: 'Halcyon — retail brand system',
        category: 'Retail',
        description:
          'Packaging, in-store signage, and a shop site that finally matched the product.',
        image: '/assets/library/marketing/work-4.svg',
        tags: ['Packaging', 'Signage', 'E-commerce'],
        href: '/contact',
      },
      {
        title: 'Trellis — design system',
        category: 'Website',
        description:
          'A component library and documentation set that let a five-person team ship weekly.',
        image: '/assets/library/marketing/work-1.svg',
        tags: ['Design system', 'Documentation'],
        href: '/contact',
      },
      {
        title: 'Orbit Labs — brand refresh',
        category: 'Brand',
        description:
          'A quieter identity for a company that had outgrown its first logo.',
        image: '/assets/library/marketing/work-2.svg',
        tags: ['Identity', 'Guidelines'],
        href: '/contact',
      },
    ],
  },

  pricing: [
    {
      name: 'Brand Sprint',
      price: '$28k',
      description: 'For teams whose story no longer matches the product.',
      features: [
        'Two-week positioning sprint',
        'Full identity system',
        'Messaging guide',
        'Launch-ready asset kit',
        'Two revision rounds',
      ],
      cta: { label: 'Start a brand sprint', href: '/contact' },
    },
    {
      name: 'Site Build',
      price: '$42k',
      description: 'For companies whose website is the bottleneck.',
      features: [
        'UX and content design',
        'Front-end build in your stack',
        'CMS setup and training',
        'Analytics and QA',
        'Two-week launch support',
      ],
      highlighted: true,
      cta: { label: 'Scope a build', href: '/contact' },
    },
    {
      name: 'Growth Retainer',
      price: '$9k',
      period: 'month',
      description: 'For teams with a site and no pipeline.',
      features: [
        'Channel strategy and execution',
        'Campaign creative',
        'Landing page system',
        'Monthly reporting',
        'Quarterly strategy session',
      ],
      cta: { label: 'Talk retainers', href: '/contact' },
    },
  ],

  team: [
    {
      name: 'Maya Ellison',
      role: 'Founder & Strategy',
      bio: 'Maya leads positioning work and has a useful habit of asking what the company would say if it could only say one thing.',
      image: '/assets/library/marketing/team-1.svg',
      credentials: ['Previously Head of Brand, Fathom', 'BA, Rice University'],
      specialties: ['Positioning', 'Naming', 'Messaging'],
      email: 'maya@momentumstudio.co',
    },
    {
      name: 'Dev Raman',
      role: 'Creative Director',
      bio: 'Dev runs design across brand and web. He has strong opinions about type and no interest in trends that date in eighteen months.',
      image: '/assets/library/marketing/team-2.svg',
      credentials: ['Awwwards jury, 2023–2025', 'Previously at Instrument'],
      specialties: ['Identity', 'Art direction', 'Design systems'],
      email: 'dev@momentumstudio.co',
    },
    {
      name: 'Priya Shah',
      role: 'Head of Growth',
      bio: 'Priya builds the measurement layer first, then the campaigns. She will tell you when a channel is not working.',
      image: '/assets/library/marketing/team-3.svg',
      credentials: ['Ex-Growth Lead, Cadence', 'Google Ads certified'],
      specialties: ['Paid media', 'Lifecycle', 'Analytics'],
      email: 'priya@momentumstudio.co',
    },
  ],

  process: [
    {
      title: 'Kickoff & positioning',
      description:
        'Two workshops, one week. We leave with an argument, an audience, and a page-by-page plan.',
      duration: 'Week 1',
    },
    {
      title: 'Design in the open',
      description:
        'Weekly reviews in Figma, not big reveals. You see the work at 40% and can steer it.',
      duration: 'Weeks 2–4',
    },
    {
      title: 'Build & QA',
      description:
        'Front-end build in your stack, content loaded, accessibility and performance checked before launch.',
      duration: 'Weeks 4–6',
    },
    {
      title: 'Launch & handover',
      description:
        'We ship together, then train your team and stay on call for two weeks.',
      duration: 'Week 6',
    },
  ],

  logos: [
    { name: 'Northbeam' },
    { name: 'Cadence' },
    { name: 'Fieldnote' },
    { name: 'Halcyon' },
    { name: 'Trellis' },
    { name: 'Orbit Labs' },
  ],

  stats: [
    { value: '68', label: 'Brands launched' },
    { value: '3.4×', label: 'Median pipeline lift' },
    { value: '12', label: 'People in the studio' },
    { value: '94%', label: 'Clients return for phase two' },
  ],

  testimonials: [
    {
      quote:
        'They rebuilt our positioning in three weeks and our sales team stopped improvising on calls. That alone was worth the fee.',
      author: 'Elena Vasquez',
      role: 'CMO, Northbeam',
      rating: 5,
    },
    {
      quote:
        'The site launched in six weeks and our demo requests doubled in the first quarter. No drama, no missed dates.',
      author: 'Jonah Price',
      role: 'Founder, Fieldnote',
      rating: 5,
    },
    {
      quote:
        'Most agencies hand over a deck. Momentum handed over a design system our team still uses daily.',
      author: 'Amara Diallo',
      role: 'Head of Product, Cadence',
      rating: 5,
    },
  ],

  faqs: [
    {
      question: 'How long does a project take?',
      answer:
        'Brand identity runs four to six weeks. Website design and build runs six to ten weeks depending on scope. Retainers start the month after.',
    },
    {
      question: 'Who owns the work?',
      answer:
        'You do, on final payment. That includes source files, the design system, and the repository.',
    },
    {
      question: 'Do you work with early-stage startups?',
      answer:
        'Usually we work with companies past Series A — there is enough signal to build on. We make exceptions for exceptional teams.',
    },
    {
      question: 'Can you work with our in-house team?',
      answer:
        'Yes, and it is our favourite way to work. We plug into your rituals and hand over as we go rather than at the end.',
    },
  ],

  resources: [
    {
      title: 'Capabilities overview',
      description: 'What we do, how we price it, and who does the work.',
      file: '/assets/library/marketing/capabilities-deck.pdf',
      type: 'PDF deck',
    },
  ],

  footerNote:
    'Momentum Studio is a fictional studio created for this template. Projects, clients, and results are placeholders.',
};

export default marketingPreset;