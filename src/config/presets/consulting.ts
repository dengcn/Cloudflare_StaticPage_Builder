import type { SiteConfig } from '../types';

/**
 * Consulting Firm preset — "Northwind Advisory"
 *
 * Category features: methodology timeline, industry verticals, whitepaper
 * downloads, and an executive inquiry form.
 */
export const consultingPreset: SiteConfig = {
  category: 'consulting',

  business: {
    name: 'Northwind Advisory',
    legalName: 'Northwind Advisory Partners LLC',
    tagline: 'Operating clarity for companies at an inflection point.',
    description:
      'A nine-partner advisory firm in Chicago working with mid-market leadership teams on pricing, operating model, and post-acquisition integration. Engagements are small, senior, and measured in quarters — not billable hours.',
    logo: '/assets/library/consulting/logo.svg',
    logoAlt: 'Northwind Advisory logo',
    phone: '(312) 555-0188',
    email: 'engage@northwindadvisory.com',
    address: {
      street: '200 West Madison Street, Suite 2100',
      city: 'Chicago',
      region: 'IL',
      postalCode: '60606',
      country: 'US',
    },
    geo: { latitude: 41.8819, longitude: -87.6354 },
    hours: [
      {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      { days: ['Saturday', 'Sunday'], closed: true },
    ],
    social: [
      { label: 'LinkedIn', href: 'https://linkedin.com/company/northwind-advisory', icon: 'briefcase' },
    ],
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=-87.6460%2C41.8765%2C-87.6250%2C41.8873&layer=mapnik&marker=41.8819%2C-87.6354',
    founded: '2012',
    priceRange: '$$$$',
  },

  theme: {
    primary: '#1e293b',
    secondary: '#0f172a',
    accent: '#0891b2',
    background: '#fcfdfe',
    foreground: '#0b1220',
    muted: '#eef2f6',
    border: '#dbe3ec',
    headingFont: 'Georgia, Times New Roman, serif',
    bodyFont:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    radius: '0.375rem',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'The Firm', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],

  cta: { label: 'Request a conversation', href: '/contact' },

  seo: {
    title: 'Northwind Advisory — Operating & Pricing Strategy for Mid-Market Firms',
    description:
      'Chicago advisory firm for mid-market leadership teams: pricing strategy, operating model design, and post-acquisition integration. Nine partners, senior-only teams.',
    ogImage: '/assets/library/consulting/og.svg',
    keywords: [
      'mid-market consulting Chicago',
      'pricing strategy consulting',
      'post-merger integration advisory',
      'operating model design',
    ],
  },

  forms: {
    title: 'Request a conversation',
    description:
      'Tell us the decision in front of you. A partner replies within one business day — not an associate, and not a marketing sequence.',
    subjects: [
      'Pricing & packaging',
      'Operating model redesign',
      'Post-acquisition integration',
      'Growth strategy',
      'Board or investor request',
      'General inquiry',
    ],
    successMessage:
      'Thank you. A partner will reply within one business day to arrange a short introductory call.',
    privacyNote:
      'We treat every enquiry as confidential. Nothing you send here is shared outside the partnership.',
    submitLabel: 'Send executive inquiry',
  },

  home: {
    title: 'Home',
    description: 'Operating and pricing advisory for mid-market firms.',
    sections: [
      {
        type: 'hero',
        eyebrow: 'Chicago · New York · Remote',
        title: 'The decisions that change the next three years.',
        description:
          'Pricing, operating model, and integration work for companies between $50M and $750M — delivered by partners who have run the functions they advise.',
        image: '/assets/library/consulting/hero.svg',
        cta: { label: 'Request a conversation', href: '/contact' },
        secondaryCta: { label: 'Our services', href: '/services' },
      },
      {
        type: 'stats',
        background: 'muted',
        stats: [
          { value: '120+', label: 'Engagements delivered' },
          { value: '9', label: 'Partners, no associates' },
          { value: '14', label: 'Years in practice' },
          { value: '82%', label: 'Clients repeat within 3 years' },
        ],
      },
      {
        type: 'services',
        eyebrow: 'What we do',
        title: 'Three questions we are usually hired to answer',
        description:
          'Each engagement starts with a decision the leadership team has already postponed once.',
        limit: 3,
        cta: { label: 'All services', href: '/services' },
      },
      {
        type: 'process',
        eyebrow: 'Methodology',
        title: 'How an engagement runs',
        description:
          'Twelve weeks is our standard unit of work. Long enough to change something real, short enough to keep the team engaged.',
      },
      {
        type: 'industries',
        eyebrow: 'Industries',
        title: 'Where we have earned the right to advise',
        description:
          'We only take work in sectors where a partner has operated or advised for at least five years.',
        background: 'muted',
      },
      {
        type: 'testimonials',
        eyebrow: 'Client perspective',
        title: 'What leadership teams say',
        testimonials: [
          {
            quote:
              'They spent the first two weeks proving our pricing assumption wrong, then rebuilt the model with us. Margin is up nine points and nobody had to be sold on it.',
            author: 'Chief Executive',
            role: 'Industrial distributor, $210M revenue',
            rating: 5,
          },
          {
            quote:
              'The integration plan was honest about what would hurt. That is why it worked — the plant managers trusted it.',
            author: 'COO',
            role: 'PE-backed manufacturer',
            rating: 5,
          },
          {
            quote:
              'No juniors, no 80-slide decks. Four partners around a table making decisions with us. Worth every dollar.',
            author: 'Managing Partner',
            role: 'Business services firm',
            rating: 5,
          },
        ],
      },
      {
        type: 'logos',
        eyebrow: 'Clients & affiliations',
        title: 'Selected relationships',
        description: 'Placeholder marks until the firm supplies approved logos.',
        logos: [
          { name: 'Meridian Group' },
          { name: 'Harborline' },
          { name: 'Cedar & Co.' },
          { name: 'Kestrel Partners' },
          { name: 'Lattice Capital' },
        ],
      },
      {
        type: 'resources',
        eyebrow: 'Thinking',
        title: 'Whitepapers & frameworks',
        description:
          'The methods we use, written down. No email gate — take them and use them.',
        background: 'muted',
        resources: [
          {
            title: 'Operational resilience in mid-market firms',
            description:
              'Why firms that map critical processes recover three times faster, and a ninety-day plan to build the map.',
            file: '/assets/library/consulting/whitepaper-operational-resilience.pdf',
            type: 'PDF whitepaper',
          },
          {
            title: 'Pricing strategy for B2B services',
            description:
              'The three pricing models that work, packaging without discounting, and how to handle procurement.',
            file: '/assets/library/consulting/whitepaper-pricing-strategy.pdf',
            type: 'PDF whitepaper',
          },
        ],
      },
      {
        type: 'cta',
        title: 'If the decision is already overdue, call us.',
        description: 'A 30-minute call with a partner, at no cost, to see if we are the right help.',
        cta: { label: 'Request a conversation', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  about: {
    title: 'The Firm',
    description:
      'Nine partners, no associates, and a deliberate limit on how much work we take.',
    eyebrow: 'About Northwind',
    paragraphs: [
      'Northwind was founded in 2012 by four operators who had spent their careers being advised badly. The firm was built around a simple constraint: every engagement is staffed by partners who have run the function, and we take no more work than the nine of us can personally deliver.',
      'That constraint shapes everything. We decline roughly two-thirds of the enquiries we receive, usually because the problem is not yet well enough defined to solve in twelve weeks. When we do take an engagement, the partner who takes your first call is the partner in the room for the whole twelve.',
      'We publish our methods because they are not the moat. The moat is judgement, and judgement does not scale by hiring more juniors.',
    ],
    image: '/assets/library/consulting/about.svg',
    values: [
      {
        title: 'Partners do the work',
        description:
          'No leverage model, no associate churn. The people you meet are the people who deliver.',
        icon: 'users',
      },
      {
        title: 'Twelve-week units',
        description:
          'Every engagement has a decision, a deadline, and a defined end. No open-ended retainers.',
        icon: 'calendar',
      },
      {
        title: 'Say the uncomfortable thing',
        description:
          'Our value is candour delivered early, not validation delivered politely.',
        icon: 'scale',
      },
    ],
    sections: [
      {
        type: 'team',
        eyebrow: 'Partners',
        title: 'The people you will work with',
        background: 'muted',
      },
      {
        type: 'cta',
        title: 'Start with a conversation.',
        description: 'Thirty minutes, a partner, no deck.',
        cta: { label: 'Request a conversation', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  servicesPage: {
    title: 'Services',
    description:
      'Pricing, operating model, integration, and growth work — scoped in twelve-week units.',
    eyebrow: 'Engagements',
    sections: [
      {
        type: 'services',
        variant: 'list',
        title: 'Where we are most useful',
        description:
          'Six practices, each led by a partner who has run the function inside a business.',
      },
      {
        type: 'process',
        eyebrow: 'Methodology',
        title: 'The twelve-week method',
        background: 'muted',
      },
      {
        type: 'industries',
        eyebrow: 'Sectors',
        title: 'Industry experience',
      },
      {
        type: 'faq',
        eyebrow: 'Engaging us',
        title: 'Practical questions',
        faqs: [
          {
            question: 'What does an engagement cost?',
            answer:
              'Most twelve-week engagements fall between $120k and $260k depending on scope and travel. We quote a fixed fee before work begins.',
          },
          {
            question: 'Do you work with PE portfolio companies?',
            answer:
              'Frequently, both pre- and post-close. We are happy to speak with sponsors, and we are equally happy to be the ones who tell the board the thesis needs adjusting.',
          },
          {
            question: 'Will you sign an NDA?',
            answer:
              'Yes, and we treat everything shared before one is signed as confidential too.',
          },
          {
            question: 'How quickly can you start?',
            answer:
              'Typically two to four weeks. If the situation is urgent, tell us — we hold one slot per quarter for time-sensitive work.',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Tell us the decision in front of you.',
        cta: { label: 'Request a conversation', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  contactPage: {
    title: 'Contact',
    description:
      'Request a conversation with a Northwind partner about pricing, operating model, or integration work.',
    eyebrow: 'Executive inquiry',
    sections: [
      { type: 'contact', title: 'Request a conversation' },
      { type: 'map', title: 'Our office', background: 'muted' },
      { type: 'hours', title: 'Office hours' },
    ],
  },

  services: [
    {
      title: 'Pricing & packaging',
      description:
        'Rebuilding how you price when the current model was inherited rather than chosen. Typically a nine-point margin conversation.',
      icon: 'tag',
      price: '12 weeks',
      features: [
        'Willingness-to-pay research',
        'Package architecture',
        'Sales enablement',
        'Discount governance',
      ],
      href: '/contact',
    },
    {
      title: 'Operating model design',
      description:
        'Who decides what, where, and with which numbers — for companies that have outgrown the org chart they started with.',
      icon: 'briefcase',
      price: '12 weeks',
      features: [
        'Decision-rights mapping',
        'Span-and-layer review',
        'KPI architecture',
        'Transition plan',
      ],
      href: '/contact',
    },
    {
      title: 'Post-acquisition integration',
      description:
        'The first hundred days after close, planned before close. We work alongside both management teams.',
      icon: 'users',
      price: '12–24 weeks',
      features: [
        'Synergy validation',
        'Day-one readiness',
        'Integration office',
        'Culture risk mapping',
      ],
      href: '/contact',
    },
    {
      title: 'Growth strategy',
      description:
        'Where the next $50M comes from, tested against unit economics before it becomes a plan.',
      icon: 'chart',
      price: '8–12 weeks',
      features: ['Market sizing', 'Segment prioritisation', 'Business case modelling'],
      href: '/contact',
    },
    {
      title: 'Operational resilience',
      description:
        'Mapping critical processes before a disruption finds them, and building the ninety-day recovery plan.',
      icon: 'shield',
      price: '8 weeks',
      features: ['Process mapping', 'Single-point-of-failure review', 'Recovery playbook'],
      href: '/contact',
    },
    {
      title: 'Board & investor advisory',
      description:
        'Independent counsel for boards facing a strategic decision, a management transition, or a challenged plan.',
      icon: 'scale',
      price: 'Retained',
      features: ['Board presentations', 'Independent review', 'Management assessment'],
      href: '/contact',
    },
  ],

  process: [
    {
      title: 'Frame',
      description:
        'Two weeks with the leadership team to agree the decision, the evidence that would settle it, and what success looks like in numbers.',
      duration: 'Weeks 1–2',
    },
    {
      title: 'Diagnose',
      description:
        'Interviews, data, and one uncomfortable finding. We test the assumption everyone has been treating as fact.',
      duration: 'Weeks 3–6',
    },
    {
      title: 'Decide',
      description:
        'A working session with the people who can commit resources. Options costed, risks named, one path chosen.',
      duration: 'Week 7',
    },
    {
      title: 'Deliver',
      description:
        'We stay through implementation — the pricing rollout, the reorg, the integration office — until the change holds without us.',
      duration: 'Weeks 8–12',
    },
  ],

  industries: [
    {
      name: 'Industrial & distribution',
      description:
        'Pricing complexity, branch economics, and acquisition roll-ups in distribution-heavy businesses.',
      icon: 'briefcase',
    },
    {
      name: 'Business services',
      description:
        'Professional and outsourced services firms moving from project work to recurring revenue.',
      icon: 'users',
    },
    {
      name: 'Healthcare services',
      description:
        'Multi-site clinics and provider groups navigating payer mix, staffing models, and platform expansion.',
      icon: 'heart',
    },
    {
      name: 'Software & technology',
      description:
        'Post-Series B pricing and packaging, plus operating model changes for companies scaling past 200 people.',
      icon: 'chart',
    },
    {
      name: 'Private equity portfolios',
      description:
        'Pre-close diligence, hundred-day plans, and value-creation work with portfolio leadership.',
      icon: 'scale',
    },
    {
      name: 'Financial services',
      description:
        'Regional banks, insurers, and wealth managers facing margin pressure and consolidation.',
      icon: 'lock',
    },
  ],

  team: [
    {
      name: 'Katherine Reyes',
      role: 'Founding Partner · Pricing',
      bio: 'Katherine spent eleven years running pricing for a $1.4B industrial distributor before founding Northwind. She has priced everything from fasteners to legal services.',
      image: '/assets/library/consulting/team-1.svg',
      credentials: ['MBA, University of Chicago Booth', 'Former VP Pricing, Meridian Group'],
      specialties: ['Pricing', 'Packaging', 'Commercial strategy'],
      email: 'kreyes@northwindadvisory.com',
      phone: '(312) 555-0189',
    },
    {
      name: 'Daniel Osei',
      role: 'Founding Partner · Operating Model',
      bio: 'Daniel has led three operating model transformations as an executive and advised on a dozen more. He is direct about which reorganisations are worth the disruption.',
      image: '/assets/library/consulting/team-2.svg',
      credentials: ['Former COO, Harborline Logistics', 'BA, Morehouse College'],
      specialties: ['Operating model', 'Org design', 'Performance management'],
      email: 'dosei@northwindadvisory.com',
    },
    {
      name: 'Marta Lindqvist',
      role: 'Partner · Integration',
      bio: 'Marta runs post-acquisition integration work, usually starting before close. She has taken eleven deals from letter of intent to a functioning combined business.',
      image: '/assets/library/consulting/team-3.svg',
      credentials: ['Former Integration Lead, Kestrel Partners', 'MSc, Stockholm School of Economics'],
      specialties: ['M&A integration', 'Synergy validation', 'Change management'],
      email: 'mlindqvist@northwindadvisory.com',
    },
  ],

  resources: [
    {
      title: 'Operational resilience in mid-market firms',
      description:
        'Why firms that map critical processes recover three times faster, and a ninety-day plan to build the map.',
      file: '/assets/library/consulting/whitepaper-operational-resilience.pdf',
      type: 'PDF whitepaper',
    },
    {
      title: 'Pricing strategy for B2B services',
      description:
        'The three pricing models that work, packaging without discounting, and how to handle procurement.',
      file: '/assets/library/consulting/whitepaper-pricing-strategy.pdf',
      type: 'PDF whitepaper',
    },
  ],

  stats: [
    { value: '120+', label: 'Engagements delivered' },
    { value: '9', label: 'Partners, no associates' },
    { value: '14', label: 'Years in practice' },
    { value: '82%', label: 'Clients repeat within 3 years' },
  ],

  testimonials: [
    {
      quote:
        'They spent the first two weeks proving our pricing assumption wrong, then rebuilt the model with us. Margin is up nine points and nobody had to be sold on it.',
      author: 'Chief Executive',
      role: 'Industrial distributor, $210M revenue',
      rating: 5,
    },
    {
      quote:
        'The integration plan was honest about what would hurt. That is why it worked — the plant managers trusted it.',
      author: 'COO',
      role: 'PE-backed manufacturer',
      rating: 5,
    },
    {
      quote:
        'No juniors, no 80-slide decks. Four partners around a table making decisions with us. Worth every dollar.',
      author: 'Managing Partner',
      role: 'Business services firm',
      rating: 5,
    },
  ],

  logos: [
    { name: 'Meridian Group' },
    { name: 'Harborline' },
    { name: 'Cedar & Co.' },
    { name: 'Kestrel Partners' },
    { name: 'Lattice Capital' },
  ],

  faqs: [
    {
      question: 'What does an engagement cost?',
      answer:
        'Most twelve-week engagements fall between $120k and $260k depending on scope and travel. We quote a fixed fee before work begins.',
    },
    {
      question: 'Do you work with PE portfolio companies?',
      answer:
        'Frequently, both pre- and post-close. We are happy to speak with sponsors, and we are equally happy to be the ones who tell the board the thesis needs adjusting.',
    },
    {
      question: 'Will you sign an NDA?',
      answer: 'Yes, and we treat everything shared before one is signed as confidential too.',
    },
    {
      question: 'How quickly can you start?',
      answer:
        'Typically two to four weeks. If the situation is urgent, tell us — we hold one slot per quarter for time-sensitive work.',
    },
  ],

  footerNote:
    'Northwind Advisory is a fictional firm created for this template. Partners, results, and client names are placeholders.',
};

export default consultingPreset;