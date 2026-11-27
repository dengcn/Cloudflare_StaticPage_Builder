import type { SiteConfig } from '../types';

/**
 * Law Firm preset — "Whitmore & Hale LLP"
 *
 * Category features: practice areas, attorney profiles with credentials and
 * bar admissions, trust badges + case-results summary, and a confidential
 * consultation request form.
 */
export const lawyerPreset: SiteConfig = {
  category: 'lawyer',

  business: {
    name: 'Whitmore & Hale LLP',
    legalName: 'Whitmore & Hale LLP',
    tagline: 'Measured counsel for consequential decisions.',
    description:
      'Whitmore & Hale is a 14-attorney firm in downtown Minneapolis representing businesses and families in employment, estate, and commercial disputes. We take a small number of matters each year and prepare every one as if it will be tried.',
    logo: '/assets/library/lawyer/logo.svg',
    logoAlt: 'Whitmore & Hale monogram',
    phone: '(612) 555-0192',
    email: 'intake@whitmorehale.com',
    address: {
      street: '420 Marquette Avenue South, Suite 1800',
      city: 'Minneapolis',
      region: 'MN',
      postalCode: '55401',
      country: 'US',
    },
    geo: { latitude: 44.9778, longitude: -93.265 },
    hours: [
      {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:30',
        closes: '17:30',
      },
      { days: ['Saturday', 'Sunday'], closed: true },
    ],
    social: [
      { label: 'LinkedIn', href: 'https://linkedin.com/company/whitmore-hale', icon: 'briefcase' },
    ],
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=-93.2760%2C44.9730%2C-93.2540%2C44.9826&layer=mapnik&marker=44.9778%2C-93.2650',
    founded: '1998',
    license: 'Minnesota Bar No. 0271845',
  },

  theme: {
    primary: '#1e3a5f',
    secondary: '#14263d',
    accent: '#b08d57',
    background: '#fbfaf7',
    foreground: '#121c2b',
    muted: '#f2eee6',
    border: '#e2dacb',
    headingFont: 'Georgia, Times New Roman, serif',
    bodyFont:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    radius: '0.375rem',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Practice Areas', href: '/services' },
    { label: 'Our Firm', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],

  cta: { label: 'Request a consultation', href: '/contact' },

  seo: {
    title: 'Whitmore & Hale LLP — Business & Family Law in Minneapolis',
    description:
      'Minneapolis law firm for employment, estate, and commercial matters. Fourteen attorneys, twenty-five years of measured counsel. Request a confidential consultation.',
    ogImage: '/assets/library/lawyer/og.svg',
    keywords: [
      'Minneapolis business lawyer',
      'employment attorney Minnesota',
      'estate planning firm',
    ],
  },

  forms: {
    title: 'Request a confidential consultation',
    description:
      'Tell us what is happening and we will reply within one business day. Submitting this form does not create an attorney–client relationship.',
    subjects: [
      'Employment matter',
      'Commercial dispute',
      'Estate & succession planning',
      'Contract review or negotiation',
      'General inquiry',
    ],
    successMessage:
      'Thank you. A member of our intake team will reply within one business day. If your matter is urgent, please call us directly.',
    privacyNote:
      'Your message is treated as confidential. Please do not include privileged documents in this form.',
    submitLabel: 'Send confidential request',
  },

  home: {
    title: 'Home',
    description: 'Business and family law in Minneapolis.',
    sections: [
      {
        type: 'hero',
        eyebrow: 'Minneapolis, Minnesota',
        title: 'Counsel you can build a decision on.',
        description:
          'Employment, commercial, and estate matters handled by attorneys who prepare every file as if it will be tried — and settle the ones that should settle.',
        image: '/assets/library/lawyer/hero.svg',
        cta: { label: 'Request a consultation', href: '/contact' },
        secondaryCta: { label: 'Our practice areas', href: '/services' },
      },
      {
        type: 'stats',
        background: 'muted',
        stats: [
          { value: '27', label: 'Years in practice' },
          { value: '640+', label: 'Matters resolved' },
          { value: '$96M', label: 'Recovered for clients' },
          { value: '14', label: 'Attorneys on staff' },
        ],
      },
      {
        type: 'services',
        eyebrow: 'Practice areas',
        title: 'Where we are most useful',
        description:
          'Six focused practices rather than thirty shallow ones. If your matter falls outside them, we will tell you on the first call.',
        limit: 6,
        cta: { label: 'Explore practice areas', href: '/services' },
      },
      {
        type: 'about',
        eyebrow: 'The firm',
        title: 'Small enough to know your file. Old enough to know the courtroom.',
        description:
          'Two partners, twelve associates, and a shared conviction that preparation is the whole job.',
        paragraphs: [
          'We founded Whitmore & Hale in 1998 after a decade at a national firm, convinced that clients were paying for leverage they never needed. Our model is deliberately simple: fewer matters, more senior attention, and a written plan for every step.',
          'That approach has kept us on the opposite side of Fortune 500 employers and across the table from national banks — and it is why 71% of our work now comes from clients we have represented before.',
        ],
        image: '/assets/library/lawyer/about.svg',
        cta: { label: 'Meet our attorneys', href: '/about' },
      },
      {
        type: 'testimonials',
        eyebrow: 'Client perspective',
        title: 'What clients say about working with us',
        testimonials: [
          {
            quote:
              'They told me the case was weaker than I wanted to hear, then built a strategy that got it dismissed. That honesty was worth more than the outcome.',
            author: 'General Counsel',
            role: 'Regional healthcare group',
            rating: 5,
          },
          {
            quote:
              'Clear fees, clear plan, no surprises. I have worked with larger firms that communicated a fraction as well.',
            author: 'Marianne L.',
            role: 'Estate planning client',
            rating: 5,
          },
          {
            quote:
              'During a difficult employment matter, they kept me focused on what actually mattered at each stage. I always knew the next step.',
            author: 'Daniel O.',
            role: 'Operations director',
            rating: 5,
          },
        ],
      },
      {
        type: 'logos',
        background: 'muted',
        eyebrow: 'Recognition',
        title: 'Professional standing',
        description:
          'Peer-rated and admitted where it matters. Badges shown here are placeholders until the client supplies current credentials.',
        logos: [
          { name: 'Super Lawyers' },
          { name: 'Best Lawyers' },
          { name: 'MN State Bar' },
          { name: 'Chambers & Partners' },
          { name: 'AV Preeminent' },
        ],
      },
      {
        type: 'cta',
        title: 'A confidential conversation costs nothing but an hour.',
        description:
          'Tell us what happened. We will tell you plainly whether we can help.',
        cta: { label: 'Request a consultation', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  about: {
    title: 'Our Firm',
    description:
      'Meet the attorneys of Whitmore & Hale — credentials, admissions, and how we work.',
    eyebrow: 'About the firm',
    paragraphs: [
      'Whitmore & Hale was built for clients who want the partner who answers the phone to be the partner who argues the motion. We deliberately stay small: fourteen attorneys, no more than twenty active matters per lawyer, and a standing rule that the attorney who takes your first call stays on your file.',
      'Our practice is concentrated in employment law, commercial litigation, and estate and succession planning for closely held businesses. We do not take mass torts, we do not advertise on billboards, and we do not accept a matter we are not prepared to try.',
      'We are a Minnesota benefit corporation, which means our charter obliges us to weigh clients and staff alongside profit. In practice that looks like transparent fee estimates, capped-fee options for predictable work, and a standing commitment to pro bono representation for veterans.',
    ],
    image: '/assets/library/lawyer/about.svg',
    values: [
      {
        title: 'Preparation over leverage',
        description:
          'Every matter opens with a written plan: the theory of the case, the evidence map, and the budget.',
        icon: 'scale',
      },
      {
        title: 'Plain language',
        description:
          'If we cannot explain the risk in a sentence a client can repeat to their board, we do not understand it yet.',
        icon: 'quote',
      },
      {
        title: 'Fees you can see',
        description:
          'Written estimates, capped-fee options for defined work, and no invoice line a client cannot question.',
        icon: 'shield',
      },
    ],
    sections: [
      {
        type: 'team',
        eyebrow: 'Attorneys',
        title: 'The people who will handle your file',
        description:
          'Credentials and bar admissions are listed for each attorney. Placeholder details — replace with current information before launch.',
        background: 'muted',
      },
      {
        type: 'faq',
        eyebrow: 'Working with us',
        title: 'Questions we are asked before the first meeting',
        faqs: [
          {
            question: 'How does the first consultation work?',
            answer:
              'You will speak with the attorney who would handle your matter, not an intake service. The conversation lasts about 45 minutes and is covered by attorney–client confidentiality even if you do not engage us.',
          },
          {
            question: 'How are your fees structured?',
            answer:
              'Most commercial and employment matters are billed hourly with a written budget at the outset. Defined projects — contract review, policy audits, simple estate plans — are available on capped or flat fees.',
          },
          {
            question: 'Do you take cases on contingency?',
            answer:
              'Contingency is available for a narrow set of plaintiff-side commercial matters. We will tell you in the first conversation whether your case qualifies.',
          },
          {
            question: 'What should I bring to the first meeting?',
            answer:
              'Any documents you have received, a short timeline of events, and a clear sense of what a good outcome looks like. Our consultation guide walks through the rest.',
          },
        ],
      },
      {
        type: 'resources',
        eyebrow: 'Before you call',
        title: 'Preparation guides',
        description: 'Practical documents to help you arrive ready.',
        resources: [
          {
            title: 'Preparing for your consultation',
            description:
              'What to bring, what to expect, and how confidentiality works from the first conversation.',
            file: '/assets/library/lawyer/consultation-guide.pdf',
            type: 'PDF guide',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Speak with an attorney this week.',
        description: 'Initial consultations are confidential and without obligation.',
        cta: { label: 'Request a consultation', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  servicesPage: {
    title: 'Practice Areas',
    description:
      'Employment, commercial litigation, estate and succession planning, and the disputes that sit between them.',
    eyebrow: 'How we help',
    sections: [
      {
        type: 'services',
        variant: 'list',
        title: 'Six focused practices',
        description:
          'Each practice is led by a partner who has tried these matters, not managed them from a distance.',
      },
      {
        type: 'process',
        eyebrow: 'How a matter runs',
        title: 'What working with us looks like',
        background: 'muted',
      },
      {
        type: 'cta',
        title: 'Not sure which practice fits?',
        description: 'Describe the situation and we will route it to the right attorney.',
        cta: { label: 'Request a consultation', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  contactPage: {
    title: 'Contact & Consultation',
    description:
      'Request a confidential consultation with Whitmore & Hale in downtown Minneapolis.',
    eyebrow: 'Start here',
    sections: [
      { type: 'contact', title: 'Confidential consultation request' },
      { type: 'map', title: 'Our office', background: 'muted' },
    ],
  },

  services: [
    {
      title: 'Employment & workplace',
      description:
        'Defending employers in discrimination, wage-and-hour, and retaliation claims, and advising on the decisions that precede them.',
      icon: 'briefcase',
      features: [
        'EEOC and state agency charges',
        'Handbook and policy audits',
        'Executive separations',
        'Restrictive covenants',
      ],
      href: '/contact',
    },
    {
      title: 'Commercial litigation',
      description:
        'Contract, shareholder, and supplier disputes in state and federal court, with an emphasis on matters that can be resolved before trial costs compound.',
      icon: 'scale',
      features: ['Breach of contract', 'Shareholder disputes', 'Injunctive relief', 'Appeals'],
      href: '/contact',
    },
    {
      title: 'Estate & succession planning',
      description:
        'Wills, trusts, and business succession plans built to survive probate, family change, and the tax code.',
      icon: 'users',
      features: [
        'Revocable and irrevocable trusts',
        'Business succession',
        'Probate administration',
        'Guardianship',
      ],
      href: '/contact',
    },
    {
      title: 'Business formation & governance',
      description:
        'Entity structure, operating agreements, and board governance for founders who would rather not litigate later.',
      icon: 'briefcase',
      features: ['LLC and corporation setup', 'Founder agreements', 'Board policies'],
      href: '/contact',
    },
    {
      title: 'Real estate & leasing',
      description:
        'Purchase agreements, commercial leases, and boundary and title disputes for owners and tenants.',
      icon: 'pin',
      features: ['Commercial leases', 'Purchase and sale', 'Title and easement disputes'],
      href: '/contact',
    },
    {
      title: 'Mediation & arbitration',
      description:
        'Neutral facilitation and representation in alternative dispute resolution, often resolving matters in months rather than years.',
      icon: 'shield',
      features: ['Pre-suit mediation', 'Arbitration representation', 'Settlement structuring'],
      href: '/contact',
    },
  ],

  team: [
    {
      name: 'Eleanor Whitmore',
      role: 'Founding Partner · Employment',
      bio: 'Eleanor has defended employers in more than 200 agency charges and tried eleven discrimination cases to verdict. She founded the firm in 1998 after a decade at a national practice.',
      image: '/assets/library/lawyer/team-1.svg',
      credentials: [
        'J.D., University of Minnesota Law School',
        'Listed, Best Lawyers in America (2014–2026)',
        'Fellow, College of Labor & Employment Lawyers',
      ],
      barAdmissions: ['Minnesota', 'U.S. District Court, District of Minnesota', '8th Circuit'],
      specialties: ['Employment', 'Workplace investigations', 'Executive separations'],
      email: 'ewhitmore@whitmorehale.com',
      phone: '(612) 555-0193',
    },
    {
      name: 'Samuel Hale',
      role: 'Founding Partner · Commercial Litigation',
      bio: 'Sam litigates contract and shareholder disputes, with a particular focus on matters where a fast temporary restraining order changes the negotiating position.',
      image: '/assets/library/lawyer/team-2.svg',
      credentials: [
        'J.D., Georgetown University Law Center',
        'Minnesota Super Lawyers (2010–2026)',
        'Past chair, Hennepin County Civil Litigation Section',
      ],
      barAdmissions: ['Minnesota', 'Wisconsin', 'U.S. Supreme Court'],
      specialties: ['Commercial litigation', 'Injunctive relief', 'Appeals'],
      email: 'shale@whitmorehale.com',
      phone: '(612) 555-0194',
    },
    {
      name: 'Priya Raghavan',
      role: 'Partner · Estates & Succession',
      bio: 'Priya builds estate and succession plans for families whose wealth is tied up in a business. She is the person clients call when the plan has to survive a disagreeing sibling.',
      image: '/assets/library/lawyer/team-3.svg',
      credentials: [
        'J.D., William Mitchell College of Law',
        'Certified Specialist, Estate Planning (MN)',
        'Adjunct instructor, estate taxation',
      ],
      barAdmissions: ['Minnesota'],
      specialties: ['Estate planning', 'Business succession', 'Probate'],
      email: 'praghavan@whitmorehale.com',
      phone: '(612) 555-0195',
    },
  ],

  stats: [
    { value: '27', label: 'Years in practice' },
    { value: '640+', label: 'Matters resolved' },
    { value: '$96M', label: 'Recovered for clients' },
    { value: '14', label: 'Attorneys on staff' },
  ],

  testimonials: [
    {
      quote:
        'They told me the case was weaker than I wanted to hear, then built a strategy that got it dismissed. That honesty was worth more than the outcome.',
      author: 'General Counsel',
      role: 'Regional healthcare group',
      rating: 5,
    },
    {
      quote:
        'Clear fees, clear plan, no surprises. I have worked with larger firms that communicated a fraction as well.',
      author: 'Marianne L.',
      role: 'Estate planning client',
      rating: 5,
    },
    {
      quote:
        'During a difficult employment matter, they kept me focused on what actually mattered at each stage. I always knew the next step.',
      author: 'Daniel O.',
      role: 'Operations director',
      rating: 5,
    },
  ],

  logos: [
    { name: 'Super Lawyers' },
    { name: 'Best Lawyers' },
    { name: 'MN State Bar' },
    { name: 'Chambers & Partners' },
    { name: 'AV Preeminent' },
  ],

  process: [
    {
      title: 'Confidential intake',
      description:
        'A 45-minute call with the attorney who would handle the matter. We map the facts, the exposure, and the realistic range of outcomes.',
      duration: 'Week 1',
    },
    {
      title: 'Written case plan',
      description:
        'You receive a memo covering the theory of the case, the evidence we need, the timeline, and a budget with defined assumptions.',
      duration: 'Week 1–2',
    },
    {
      title: 'Strategy in motion',
      description:
        'Filings, negotiations, or both — sequenced deliberately, with a status call at a cadence you choose.',
      duration: 'Weeks 2–12',
    },
    {
      title: 'Resolution and close-out',
      description:
        'Settlement, judgment, or dismissal, followed by a close-out memo and a practical checklist for what comes next.',
      duration: 'As needed',
    },
  ],

  resources: [
    {
      title: 'Preparing for your consultation',
      description:
        'What to bring, what to expect, and how confidentiality works from the first conversation.',
      file: '/assets/library/lawyer/consultation-guide.pdf',
      type: 'PDF guide',
    },
  ],

  faqs: [
    {
      question: 'How does the first consultation work?',
      answer:
        'You will speak with the attorney who would handle your matter, not an intake service. The conversation lasts about 45 minutes and is covered by attorney–client confidentiality even if you do not engage us.',
    },
    {
      question: 'How are your fees structured?',
      answer:
        'Most commercial and employment matters are billed hourly with a written budget at the outset. Defined projects — contract review, policy audits, simple estate plans — are available on capped or flat fees.',
    },
    {
      question: 'Do you take cases on contingency?',
      answer:
        'Contingency is available for a narrow set of plaintiff-side commercial matters. We will tell you in the first conversation whether your case qualifies.',
    },
    {
      question: 'What should I bring to the first meeting?',
      answer:
        'Any documents you have received, a short timeline of events, and a clear sense of what a good outcome looks like. Our consultation guide walks through the rest.',
    },
  ],

  footerNote:
    'Whitmore & Hale LLP is a fictional firm created for this template. Attorney details, results, and credentials are placeholders. This site is not legal advice.',
};

export default lawyerPreset;