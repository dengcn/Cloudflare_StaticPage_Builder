import type { SiteConfig } from '../types';

/**
 * Accountant & Financial Advisor preset — "Ledger & Co."
 *
 * Category features: tax and bookkeeping service tiers, downloadable tax-prep
 * checklists, client trust indicators, and a consultation booking form.
 */
export const accountantPreset: SiteConfig = {
  category: 'accountant',

  business: {
    name: 'Ledger & Co.',
    legalName: 'Ledger & Co. CPA, PLLC',
    tagline: 'Clear books. Calm tax seasons. Better decisions.',
    description:
      'A fifteen-person CPA firm in Charlotte working with owner-operated businesses between $500K and $20M in revenue — monthly bookkeeping, tax planning, and the quarterly conversation that makes both useful.',
    logo: '/assets/library/accountant/logo.svg',
    logoAlt: 'Ledger & Co. logo',
    phone: '(704) 555-0163',
    email: 'hello@ledgerandco.com',
    address: {
      street: '615 South Boulevard, Suite 300',
      city: 'Charlotte',
      region: 'NC',
      postalCode: '28203',
      country: 'US',
    },
    geo: { latitude: 35.2145, longitude: -80.8567 },
    hours: [
      {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '08:30',
        closes: '17:00',
      },
      { days: ['Friday'], opens: '08:30', closes: '15:00' },
      { days: ['Saturday', 'Sunday'], closed: true },
    ],
    social: [
      { label: 'LinkedIn', href: 'https://linkedin.com/company/ledger-and-co', icon: 'briefcase' },
    ],
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=-80.8670%2C35.2090%2C-80.8460%2C35.2200&layer=mapnik&marker=35.2145%2C-80.8567',
    founded: '2009',
    priceRange: '$$',
  },

  theme: {
    primary: '#14532d',
    secondary: '#0f3d22',
    accent: '#ca8a04',
    background: '#fbfdfa',
    foreground: '#0b2517',
    muted: '#eef5ec',
    border: '#d5e3d1',
    headingFont:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    bodyFont:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    radius: '0.625rem',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services & Pricing', href: '/services' },
    { label: 'Our Firm', href: '/about' },
    { label: 'Book a call', href: '/contact' },
  ],

  cta: { label: 'Book a consultation', href: '/contact' },

  seo: {
    title: 'Ledger & Co. — CPA & Bookkeeping for Charlotte Businesses',
    description:
      'Monthly bookkeeping, tax planning, and CFO advisory for owner-operated businesses in Charlotte. Transparent monthly pricing and a real person who answers the phone.',
    ogImage: '/assets/library/accountant/og.svg',
    keywords: [
      'CPA Charlotte NC',
      'small business bookkeeping',
      'tax planning Charlotte',
      'outsourced CFO',
    ],
  },

  forms: {
    title: 'Book a consultation',
    description:
      'Tell us a little about your business and where the pressure is. We will reply within one business day with a few times to talk.',
    subjects: [
      'Bookkeeping & payroll',
      'Tax planning & preparation',
      'CFO / advisory services',
      'Catch-up or clean-up work',
      'Not sure yet — general question',
    ],
    successMessage:
      'Thank you — we have your request. Expect a reply from a CPA (not a scheduler) within one business day.',
    privacyNote:
      'We will never ask for account numbers or Social Security numbers through this form.',
    submitLabel: 'Request a call',
  },

  home: {
    title: 'Home',
    description: 'CPA and bookkeeping services in Charlotte, NC.',
    sections: [
      {
        type: 'hero',
        eyebrow: 'Charlotte, North Carolina',
        title: 'Numbers you can actually use.',
        description:
          'Monthly bookkeeping, proactive tax planning, and a quarterly conversation about what the numbers mean — for businesses between $500K and $20M in revenue.',
        image: '/assets/library/accountant/hero.svg',
        cta: { label: 'Book a consultation', href: '/contact' },
        secondaryCta: { label: 'See pricing', href: '/services' },
      },
      {
        type: 'stats',
        background: 'muted',
        stats: [
          { value: '17', label: 'Years serving Charlotte' },
          { value: '310', label: 'Businesses supported' },
          { value: '$0', label: 'Surprise invoices, ever' },
          { value: '4.9/5', label: 'Client satisfaction' },
        ],
      },
      {
        type: 'services',
        eyebrow: 'What we do',
        title: 'Three things, done properly',
        description:
          'We are deliberately not a full-service firm. Bookkeeping, tax, and advisory — the three areas where a missed detail costs the most.',
        limit: 3,
        cta: { label: 'Services & pricing', href: '/services' },
      },
      {
        type: 'pricing',
        eyebrow: 'Transparent pricing',
        title: 'Monthly plans, published rates',
        description:
          'No hourly surprises. Every plan includes unlimited email support and a monthly review call.',
        limit: 3,
        cta: { label: 'Compare plans in detail', href: '/services' },
      },
      {
        type: 'testimonials',
        eyebrow: 'Client trust',
        title: 'What owners say after a year',
        testimonials: [
          {
            quote:
              'We moved from a firm that billed us for every email. Ledger & Co. answers in hours, and our books close by the fifth of the month, every month.',
            author: 'Dana Whitfield',
            role: 'Owner, Whitfield Interiors',
            rating: 5,
          },
          {
            quote:
              'They found $41,000 in R&D credits we had never claimed. That paid for three years of their fees.',
            author: 'Marcus Ibarra',
            role: 'Founder, Ibarra Manufacturing',
            rating: 5,
          },
          {
            quote:
              'The quarterly call is the part I did not know I needed. It changed how we price our work.',
            author: 'Grace Chen',
            role: 'Managing Partner, Chen Dental',
            rating: 5,
          },
        ],
      },
      {
        type: 'logos',
        background: 'muted',
        eyebrow: 'Credentials & software',
        title: 'Working with the tools you already use',
        logos: [
          { name: 'QuickBooks ProAdvisor' },
          { name: 'Xero Certified' },
          { name: 'Gusto Partner' },
          { name: 'AICPA Member' },
          { name: 'NC Association of CPAs' },
        ],
      },
      {
        type: 'resources',
        eyebrow: 'Free resources',
        title: 'Get organised before we talk',
        description:
          'Two checklists we give every new client. Take them whether or not you hire us.',
        resources: [
          {
            title: 'Tax preparation checklist',
            description:
              'Everything to gather before your first appointment, in the order we actually need it.',
            file: '/assets/library/accountant/tax-preparation-checklist.pdf',
            type: 'PDF checklist',
          },
          {
            title: 'Monthly bookkeeping overview',
            description:
              'Exactly what is reconciled, reviewed, and reported each month on a managed plan.',
            file: '/assets/library/accountant/bookkeeping-services.pdf',
            type: 'PDF overview',
          },
        ],
      },
      {
        type: 'faq',
        eyebrow: 'Before you call',
        title: 'Questions we hear most',
        faqs: [
          {
            question: 'Do you work with businesses outside Charlotte?',
            answer:
              'Yes — about a third of our clients are fully remote across the Southeast. Everything runs on scheduled calls and a shared portal.',
          },
          {
            question: 'Can you take over mid-year?',
            answer:
              'Usually. We start with a catch-up engagement to bring the books current, then move you onto a monthly plan.',
          },
          {
            question: 'Will I work with the same person every month?',
            answer:
              'Yes. Each client has a lead accountant and a backup, both named in your engagement letter.',
          },
          {
            question: 'What if I only need a tax return once a year?',
            answer:
              'We can do that, but we will be honest: without clean books the return is a guess. We will quote a catch-up first if needed.',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Let’s look at your numbers together.',
        description: 'A 30-minute call, no pitch deck, no obligation.',
        cta: { label: 'Book a consultation', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  about: {
    title: 'Our Firm',
    description:
      'Meet Ledger & Co. — a Charlotte CPA firm built around monthly cadence and straight answers.',
    eyebrow: 'About Ledger & Co.',
    paragraphs: [
      'Ledger & Co. started in 2009 in a spare office above a bakery on South Boulevard. Our first client was a landscaping company whose previous accountant had filed three years of returns without ever asking how the business actually made money.',
      'That experience set the pattern. We close books monthly, we talk to clients quarterly, and we treat the tax return as an output rather than the product. Today fifteen people serve just over three hundred businesses, which is as many as we can know properly.',
      'We are a CPA firm, not a franchise. Every engagement is signed by a licensed CPA, every plan is priced in advance, and every client has a named lead who answers their own email.',
    ],
    image: '/assets/library/accountant/about.svg',
    values: [
      {
        title: 'Published pricing',
        description:
          'Plans are priced from a published schedule. If scope changes, you hear it from us before the invoice.',
        icon: 'tag',
      },
      {
        title: 'Monthly, not annually',
        description:
          'Books closed by the fifth. Twelve small conversations beat one panicked one in April.',
        icon: 'calendar',
      },
      {
        title: 'One named human',
        description:
          'A lead accountant and a named backup, both in your engagement letter. No ticket queues.',
        icon: 'users',
      },
    ],
    sections: [
      {
        type: 'team',
        eyebrow: 'The team',
        title: 'Who you will actually work with',
        background: 'muted',
      },
      {
        type: 'cta',
        title: 'Come talk to a CPA.',
        description: 'Not a salesperson. The first call is with the person who would run your file.',
        cta: { label: 'Book a consultation', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  servicesPage: {
    title: 'Services & Pricing',
    description:
      'Bookkeeping, tax, and advisory, priced from a published schedule — plus the checklists we use with every client.',
    eyebrow: 'Plans & pricing',
    sections: [
      {
        type: 'pricing',
        title: 'Monthly plans',
        description:
          'All plans include monthly bookkeeping, a review call, and unlimited email support. Annual tax filing is quoted separately by entity type.',
        cta: { label: 'Book a consultation', href: '/contact' },
      },
      {
        type: 'services',
        variant: 'list',
        eyebrow: 'Included work',
        title: 'What actually happens each month',
        background: 'muted',
      },
      {
        type: 'resources',
        eyebrow: 'Downloads',
        title: 'Checklists & overviews',
        resources: [
          {
            title: 'Tax preparation checklist',
            description:
              'Everything to gather before your first appointment, in the order we actually need it.',
            file: '/assets/library/accountant/tax-preparation-checklist.pdf',
            type: 'PDF checklist',
          },
          {
            title: 'Monthly bookkeeping overview',
            description: 'Exactly what is reconciled, reviewed, and reported each month.',
            file: '/assets/library/accountant/bookkeeping-services.pdf',
            type: 'PDF overview',
          },
        ],
      },
      {
        type: 'faq',
        eyebrow: 'Pricing questions',
        title: 'How billing works',
        faqs: [
          {
            question: 'Is there a minimum engagement?',
            answer:
              'Monthly plans start at $450/month for businesses under $500K in revenue. There is no long-term contract — month to month after the first quarter.',
          },
          {
            question: 'What is not included?',
            answer:
              'Audits, reviews, and litigation support are outside scope. We will refer you and stay involved as needed.',
          },
          {
            question: 'How does onboarding work?',
            answer:
              'Two to four weeks: access, a catch-up period if the books are behind, then your first monthly close.',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Not sure which plan fits?',
        description: 'Tell us your revenue and headcount — we will tell you straight.',
        cta: { label: 'Book a consultation', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  contactPage: {
    title: 'Book a Consultation',
    description:
      'Speak with a CPA at Ledger & Co. about bookkeeping, tax planning, or advisory work in Charlotte.',
    eyebrow: 'Let’s talk',
    sections: [
      { type: 'contact', title: 'Request a call' },
      { type: 'map', title: 'Our office', background: 'muted' },
      { type: 'hours', title: 'Office hours' },
    ],
  },

  services: [
    {
      title: 'Monthly bookkeeping',
      description:
        'Transactions categorised, accounts reconciled, and a clean monthly close by the fifth — with a short summary you can actually read.',
      icon: 'chart',
      price: 'From $450/mo',
      features: [
        'Bank and card reconciliation',
        'Accounts payable & receivable',
        'Monthly P&L, balance sheet, cash flow',
        'Unlimited email support',
      ],
      href: '/contact',
    },
    {
      title: 'Tax planning & preparation',
      description:
        'Federal and state returns plus two planning sessions a year, timed to when decisions can still change the outcome.',
      icon: 'briefcase',
      price: 'From $1,200/yr',
      features: [
        'Entity return + personal returns',
        'Quarterly estimates',
        'R&D credit review',
        'Mid-year projection',
      ],
      href: '/contact',
    },
    {
      title: 'CFO & advisory',
      description:
        'A monthly or quarterly seat at the table: budgeting, pricing, cash-flow forecasting, and lender-ready reporting.',
      icon: 'users',
      price: 'From $1,600/mo',
      features: [
        'Rolling 13-week cash forecast',
        'Budget vs actual review',
        'Board and lender packs',
        'KPI dashboard',
      ],
      href: '/contact',
    },
    {
      title: 'Payroll administration',
      description:
        'Run through Gusto or your existing provider, with us reconciling the liability accounts so nothing drifts.',
      icon: 'check',
      price: 'From $95/mo',
      features: ['New hire setup', 'Multi-state filings', 'Quarterly reconciliations'],
      href: '/contact',
    },
    {
      title: 'Catch-up & clean-up',
      description:
        'Months or years behind? A fixed-fee project to bring the books current, with a written summary of what changed.',
      icon: 'lock',
      price: 'Quoted per project',
      features: ['Fixed-fee scope', 'Prior-year corrections', 'Clean handover'],
      href: '/contact',
    },
    {
      title: 'Entity & owner tax strategy',
      description:
        'S-corp elections, reasonable compensation, owner distributions, and the retirement structures that fit your cash flow.',
      icon: 'scale',
      price: 'From $900',
      features: ['Entity structure review', 'Compensation modelling', 'Retirement plan design'],
      href: '/contact',
    },
  ],

  pricing: [
    {
      name: 'Essentials',
      price: '$450',
      period: 'month',
      description: 'For solo operators and partnerships under $500K in revenue.',
      features: [
        'Up to 150 transactions/month',
        'Monthly bank reconciliation',
        'Monthly P&L and balance sheet',
        'Quarterly review call',
        'Email support, 1 business day',
      ],
      cta: { label: 'Start here', href: '/contact' },
    },
    {
      name: 'Growth',
      price: '$850',
      period: 'month',
      description: 'Our most common plan: 1–10 staff, $500K–$5M revenue.',
      features: [
        'Up to 500 transactions/month',
        'Accounts payable & receivable',
        'Payroll reconciliation',
        'Monthly review call',
        'Tax planning session included',
        'Same-day email support',
      ],
      highlighted: true,
      cta: { label: 'Book a consultation', href: '/contact' },
    },
    {
      name: 'Advisory',
      price: '$1,850',
      period: 'month',
      description: 'Multi-entity or investor-backed businesses needing CFO cover.',
      features: [
        'Unlimited transactions',
        'Multi-entity consolidation',
        '13-week cash forecast',
        'Board-ready reporting',
        'Monthly CFO session',
        'Direct line to your lead CPA',
      ],
      cta: { label: 'Talk to a CPA', href: '/contact' },
    },
  ],

  team: [
    {
      name: 'Claire Bennett, CPA',
      role: 'Managing Partner',
      bio: 'Claire founded the firm in 2009 and still reviews every new engagement personally. She specialises in manufacturing and multi-entity structures.',
      image: '/assets/library/accountant/team-1.svg',
      credentials: ['CPA, North Carolina', 'B.S. Accounting, UNC Charlotte', 'AICPA member'],
      specialties: ['Tax strategy', 'Manufacturing', 'Multi-entity'],
      email: 'claire@ledgerandco.com',
      phone: '(704) 555-0164',
    },
    {
      name: 'Andre Okonkwo, CPA',
      role: 'Partner, Advisory',
      bio: 'Andre runs the CFO practice — forecasting, lender packs, and the pricing conversations that make forecasts worth having.',
      image: '/assets/library/accountant/team-2.svg',
      credentials: ['CPA, North Carolina', 'MBA, Wake Forest University'],
      specialties: ['Forecasting', 'Pricing', 'Lender reporting'],
      email: 'andre@ledgerandco.com',
    },
    {
      name: 'Sofia Marchetti',
      role: 'Client Accounting Manager',
      bio: 'Sofia leads the bookkeeping team and is the person who will email you before the fifth with a question rather than after with a correction.',
      image: '/assets/library/accountant/team-3.svg',
      credentials: ['QuickBooks ProAdvisor', 'Xero Certified'],
      specialties: ['Monthly close', 'Payroll', 'Process design'],
      email: 'sofia@ledgerandco.com',
    },
  ],

  resources: [
    {
      title: 'Tax preparation checklist',
      description:
        'Everything to gather before your first appointment, in the order we actually need it.',
      file: '/assets/library/accountant/tax-preparation-checklist.pdf',
      type: 'PDF checklist',
    },
    {
      title: 'Monthly bookkeeping overview',
      description: 'Exactly what is reconciled, reviewed, and reported each month on a managed plan.',
      file: '/assets/library/accountant/bookkeeping-services.pdf',
      type: 'PDF overview',
    },
  ],

  logos: [
    { name: 'QuickBooks ProAdvisor' },
    { name: 'Xero Certified' },
    { name: 'Gusto Partner' },
    { name: 'AICPA Member' },
    { name: 'NC Association of CPAs' },
  ],

  stats: [
    { value: '17', label: 'Years serving Charlotte' },
    { value: '310', label: 'Businesses supported' },
    { value: '$0', label: 'Surprise invoices, ever' },
    { value: '4.9/5', label: 'Client satisfaction' },
  ],

  testimonials: [
    {
      quote:
        'We moved from a firm that billed us for every email. Ledger & Co. answers in hours, and our books close by the fifth of the month, every month.',
      author: 'Dana Whitfield',
      role: 'Owner, Whitfield Interiors',
      rating: 5,
    },
    {
      quote:
        'They found $41,000 in R&D credits we had never claimed. That paid for three years of their fees.',
      author: 'Marcus Ibarra',
      role: 'Founder, Ibarra Manufacturing',
      rating: 5,
    },
    {
      quote:
        'The quarterly call is the part I did not know I needed. It changed how we price our work.',
      author: 'Grace Chen',
      role: 'Managing Partner, Chen Dental',
      rating: 5,
    },
  ],

  faqs: [
    {
      question: 'Do you work with businesses outside Charlotte?',
      answer:
        'Yes — about a third of our clients are fully remote across the Southeast. Everything runs on scheduled calls and a shared portal.',
    },
    {
      question: 'Can you take over mid-year?',
      answer:
        'Usually. We start with a catch-up engagement to bring the books current, then move you onto a monthly plan.',
    },
    {
      question: 'Will I work with the same person every month?',
      answer:
        'Yes. Each client has a lead accountant and a backup, both named in your engagement letter.',
    },
    {
      question: 'What if I only need a tax return once a year?',
      answer:
        'We can do that, but we will be honest: without clean books the return is a guess. We will quote a catch-up first if needed.',
    },
  ],

  footerNote:
    'Ledger & Co. is a fictional firm created for this template. Pricing, credentials, and client results are placeholders. Nothing here is tax advice.',
};

export default accountantPreset;