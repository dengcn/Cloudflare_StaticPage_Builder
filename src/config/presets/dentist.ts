import type { SiteConfig } from '../types';

/**
 * Dental & Medical Clinic preset — "Northside Dental Studio"
 *
 * Category features: treatment list, accepted insurance providers, "Meet the
 * Doctors" grid, emergency contact banner, appointment request form.
 */
export const dentistPreset: SiteConfig = {
  category: 'dentist',

  business: {
    name: 'Northside Dental Studio',
    legalName: 'Northside Dental Studio PLLC',
    tagline: 'Calm, careful dentistry for the whole family.',
    description:
      'A modern family dental practice in north Seattle offering preventive care, restorative work, and same-week emergency appointments — with honest estimates before anything begins.',
    logo: '/assets/library/dentist/logo.svg',
    logoAlt: 'Northside Dental Studio logo',
    phone: '(206) 555-0177',
    email: 'hello@northsidedental.com',
    emergencyPhone: '(206) 555-0199',
    address: {
      street: '1830 NE 82nd Street',
      city: 'Seattle',
      region: 'WA',
      postalCode: '98115',
      country: 'US',
    },
    geo: { latitude: 47.6759, longitude: -122.3181 },
    hours: [
      { days: ['Monday', 'Tuesday', 'Wednesday'], opens: '08:00', closes: '17:00' },
      { days: ['Thursday'], opens: '09:00', closes: '19:00' },
      { days: ['Friday'], opens: '08:00', closes: '14:00' },
      { days: ['Saturday'], opens: '09:00', closes: '13:00', note: 'Hygiene appointments only' },
      { days: ['Sunday'], closed: true },
    ],
    social: [
      { label: 'Instagram', href: 'https://instagram.com/northsidedental', icon: 'globe' },
    ],
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=-122.3290%2C47.6700%2C-122.3070%2C47.6818&layer=mapnik&marker=47.6759%2C-122.3181',
    priceRange: '$$',
    founded: '2011',
  },

  theme: {
    primary: '#0f766e',
    secondary: '#115e59',
    accent: '#0ea5e9',
    background: '#f9fdfc',
    foreground: '#0b2b28',
    muted: '#e8f6f4',
    border: '#cfe8e4',
    headingFont:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    bodyFont:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    radius: '1rem',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Treatments', href: '/services' },
    { label: 'Our Doctors', href: '/about' },
    { label: 'Appointments', href: '/contact' },
  ],

  cta: { label: 'Request an appointment', href: '/contact' },

  seo: {
    title: 'Northside Dental Studio — Family Dentist in North Seattle',
    description:
      'Preventive, restorative, and emergency dentistry in north Seattle. Same-week appointments, most insurance accepted, honest estimates before treatment.',
    ogImage: '/assets/library/dentist/og.svg',
    keywords: [
      'dentist north Seattle',
      'family dentist Seattle',
      'emergency dental care Seattle',
      'teeth whitening Seattle',
    ],
  },

  forms: {
    title: 'Request an appointment',
    description:
      'Send us your preferred day and time and we will confirm by email or text. New patients welcome — no referral needed.',
    subjects: [
      'New patient exam & cleaning',
      'Hygiene appointment',
      'Tooth pain or emergency',
      'Cosmetic consultation',
      'Insurance or billing question',
    ],
    successMessage:
      'Thank you — your request is in. Our front desk will confirm your appointment within one business day.',
    privacyNote:
      'Please don’t include medical details in this form; we’ll collect your health history securely before your visit.',
    submitLabel: 'Request appointment',
  },

  home: {
    title: 'Home',
    description: 'Family and cosmetic dentistry in north Seattle.',
    sections: [
      {
        type: 'hero',
        eyebrow: 'North Seattle · Wedgwood',
        title: 'Dentistry that doesn’t feel like dentistry.',
        description:
          'Gentle preventive care, careful restorative work, and a team that explains the cost before it explains the treatment.',
        image: '/assets/library/dentist/hero.svg',
        cta: { label: 'Request an appointment', href: '/contact' },
        secondaryCta: { label: 'See our treatments', href: '/services' },
      },
      {
        type: 'services',
        eyebrow: 'Treatments',
        title: 'Care for every stage of a tooth',
        description:
          'From a routine cleaning to a full restoration, everything happens under one roof — with the same two doctors who will know your name.',
        limit: 6,
        cta: { label: 'All treatments', href: '/services' },
      },
      {
        type: 'stats',
        background: 'muted',
        stats: [
          { value: '4,200+', label: 'Patients cared for' },
          { value: '15', label: 'Years in Wedgwood' },
          { value: '4.9', label: 'Average patient rating' },
          { value: 'Same week', label: 'Emergency openings' },
        ],
      },
      {
        type: 'team',
        eyebrow: 'Your dentists',
        title: 'Meet the doctors',
        description:
          'Two dentists, one hygienist team, and a front desk that answers the phone.',
        limit: 2,
        cta: { label: 'More about the team', href: '/about' },
      },
      {
        type: 'insurance',
        eyebrow: 'Insurance',
        title: 'Most plans accepted',
        description:
          'We are in network with the major carriers below and file claims for you. If your plan is not listed, call — we can usually still help.',
        background: 'muted',
      },
      {
        type: 'testimonials',
        eyebrow: 'Patient reviews',
        title: 'Why families stay with us',
        testimonials: [
          {
            quote:
              'I have avoided dentists for a decade. Dr. Osei walked me through every step and I actually fell asleep during a filling.',
            author: 'Rachel M.',
            role: 'Patient since 2022',
            rating: 5,
          },
          {
            quote:
              'They found a cracked tooth on a Friday, got me in that afternoon, and gave me the price before they started. Rare and appreciated.',
            author: 'Tom B.',
            role: 'Emergency patient',
            rating: 5,
          },
          {
            quote:
              'Our four-year-old asks when she gets to go back. That is the whole review.',
            author: 'Priya S.',
            role: 'Family of four',
            rating: 5,
          },
        ],
      },
      {
        type: 'hours',
        eyebrow: 'Visit us',
        title: 'Hours & location',
        background: 'muted',
      },
      {
        type: 'cta',
        title: 'New patients are welcome this month.',
        description: 'Same-week hygiene openings and emergency slots held daily.',
        cta: { label: 'Request an appointment', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  about: {
    title: 'Our Doctors',
    description:
      'Meet the dentists of Northside Dental Studio — education, memberships, and how we practise.',
    eyebrow: 'About the practice',
    paragraphs: [
      'Northside Dental Studio opened in 2011 with two chairs and a simple idea: patients should never be surprised by a bill or a diagnosis. Fifteen years later we have six chairs, four thousand patients, and the same rule.',
      'Dr. Amara Osei and Dr. Nathan Brooks met in residency at the University of Washington and built the practice around conservative dentistry — keeping natural tooth structure wherever it is safe to do so, and saying so plainly when a crown is genuinely the better option.',
      'We are a fully digital practice: intraoral scanning instead of impressions, same-day crowns for most posterior teeth, and low-dose imaging. Every treatment plan comes with a written estimate before we pick up an instrument.',
    ],
    image: '/assets/library/dentist/about.svg',
    values: [
      {
        title: 'No surprise billing',
        description:
          'A written estimate before treatment, and a call if anything changes mid-procedure.',
        icon: 'shield',
      },
      {
        title: 'Conservative by default',
        description:
          'We keep natural tooth structure whenever it is clinically sound to do so.',
        icon: 'heart',
      },
      {
        title: 'Anxiety-aware care',
        description:
          'Numbing that works, breaks on request, headphones, and no lectures about flossing.',
        icon: 'users',
      },
    ],
    sections: [
      {
        type: 'team',
        eyebrow: 'The team',
        title: 'Doctors & hygienists',
        background: 'muted',
      },
      {
        type: 'faq',
        eyebrow: 'Good to know',
        title: 'Common questions from new patients',
        faqs: [
          {
            question: 'Are you accepting new patients?',
            answer:
              'Yes. New patient exams usually book within a week, and we hold emergency slots open each day for people in pain.',
          },
          {
            question: 'Do you take my insurance?',
            answer:
              'We are in network with most major plans and file claims on your behalf. If we are out of network we will tell you the expected out-of-pocket cost before treatment.',
          },
          {
            question: 'What happens at a first visit?',
            answer:
              'A full exam, low-dose X-rays if needed, a hygiene appointment, and a written plan for anything we find. About 60 minutes.',
          },
          {
            question: 'I am nervous about dental work. Can you help?',
            answer:
              'Yes. Tell us when you book. We offer longer appointments, nitrous oxide, and a stop-signal system so you are always in control.',
          },
        ],
      },
      {
        type: 'resources',
        eyebrow: 'Paperwork',
        title: 'Save time before your visit',
        resources: [
          {
            title: 'New patient information form',
            description:
              'Print and complete this before your first appointment to shorten check-in.',
            file: '/assets/library/dentist/new-patient-forms.pdf',
            type: 'PDF form',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Ready when you are.',
        description: 'Book online in under a minute, or call the front desk.',
        cta: { label: 'Request an appointment', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  servicesPage: {
    title: 'Treatments',
    description:
      'Preventive, restorative, cosmetic, and emergency dentistry — all in one practice.',
    eyebrow: 'What we do',
    sections: [
      {
        type: 'services',
        variant: 'grid',
        title: 'Every treatment we offer',
        description:
          'Eight services, one team, one set of records — so nothing gets lost between providers.',
      },
      {
        type: 'insurance',
        title: 'Insurance we accept',
        description:
          'In-network with the plans below. Out of network? We will still file for you and quote your share up front.',
        background: 'muted',
      },
      {
        type: 'faq',
        eyebrow: 'Cost & coverage',
        title: 'Billing questions',
        faqs: [
          {
            question: 'Do you offer payment plans?',
            answer:
              'Yes. Treatment over $500 can be split into interest-free monthly payments through our financing partner.',
          },
          {
            question: 'Is a cleaning covered every six months?',
            answer:
              'Most plans cover two hygiene visits per year. If your plan differs, we will check before you book.',
          },
          {
            question: 'What if I do not have insurance?',
            answer:
              'We publish a transparent self-pay fee schedule and offer a membership plan that includes two cleanings, exams, and a discount on other treatment.',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Let’s get you on the schedule.',
        cta: { label: 'Request an appointment', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  contactPage: {
    title: 'Appointments',
    description:
      'Request an appointment at Northside Dental Studio in Seattle, or call for a same-day emergency.',
    eyebrow: 'Book a visit',
    sections: [
      { type: 'contact', title: 'Request an appointment' },
      { type: 'map', title: 'Find the practice', background: 'muted' },
      { type: 'hours', title: 'Opening hours' },
    ],
  },

  services: [
    {
      title: 'Hygiene & preventive care',
      description:
        'Cleanings, exams, fluoride, and sealants — plus a honest conversation about what your home care is doing well.',
      icon: 'shield',
      price: 'From $129',
      features: ['Two cleanings a year', 'Low-dose digital X-rays', 'Oral cancer screening'],
    },
    {
      title: 'Fillings & same-day crowns',
      description:
        'Tooth-coloured composite fillings and digitally milled crowns, usually finished in a single visit.',
      icon: 'sparkles',
      price: 'From $210',
      features: ['Mercury-free', 'Same-day crowns', 'Intraoral scanning'],
    },
    {
      title: 'Root canal therapy',
      description:
        'Modern, virtually painless endodontics with rotary instruments and effective anaesthesia.',
      icon: 'heart',
      price: 'From $850',
      features: ['Single-visit most cases', 'Microscope-assisted', 'Sedation available'],
    },
    {
      title: 'Teeth whitening',
      description:
        'In-office and take-home options, with a shade check before and after so you know what to expect.',
      icon: 'star',
      price: 'From $340',
      features: ['In-office session', 'Custom take-home trays', 'Sensitivity-safe gel'],
    },
    {
      title: 'Aligners & orthodontics',
      description:
        'Clear aligner treatment for adults and teens, planned digitally and reviewed at every stage.',
      icon: 'check',
      price: 'From $3,900',
      features: ['Clear aligners', 'Digital treatment preview', 'Retainers included'],
    },
    {
      title: 'Emergency dentistry',
      description:
        'Same-day appointments for pain, swelling, or a broken tooth — held open every weekday.',
      icon: 'phone',
      price: 'Call for today',
      features: ['Same-day triage', 'After-hours line', 'Direct billing to insurance'],
    },
    {
      title: 'Children’s dentistry',
      description:
        'Gentle first visits, sealants, and a team that celebrates a good check-up with the patient, not just the parent.',
      icon: 'users',
      price: 'From $95',
      features: ['Ages 1+', 'Cavity-risk assessment', 'No-lecture approach'],
    },
    {
      title: 'Implants & bridges',
      description:
        'Replacing missing teeth with planning that starts from the bite, not the gap.',
      icon: 'briefcase',
      price: 'From $2,400',
      features: ['CBCT planning', 'Guided placement', 'Restorative follow-up'],
    },
  ],

  team: [
    {
      name: 'Dr. Amara Osei',
      role: 'Dentist & Co-Owner',
      bio: 'Amara focuses on restorative and cosmetic dentistry and is the person patients ask for when they are nervous. She teaches part-time at the UW School of Dentistry.',
      image: '/assets/library/dentist/team-1.svg',
      credentials: [
        'DDS, University of Washington',
        'Fellow, Academy of General Dentistry',
        'Invisalign certified provider',
      ],
      specialties: ['Restorative', 'Cosmetic', 'Anxiety-aware care'],
      email: 'amara@northsidedental.com',
    },
    {
      name: 'Dr. Nathan Brooks',
      role: 'Dentist & Co-Owner',
      bio: 'Nathan handles endodontics and implant planning, and is the practice’s same-day crown specialist. He is happiest with a microscope and a difficult canal.',
      image: '/assets/library/dentist/team-2.svg',
      credentials: [
        'DDS, University of Washington',
        'Advanced education in general dentistry, UW',
        'Member, American Association of Endodontists',
      ],
      specialties: ['Endodontics', 'Implants', 'Same-day crowns'],
      email: 'nathan@northsidedental.com',
    },
    {
      name: 'Lena Park, RDH',
      role: 'Lead Hygienist',
      bio: 'Lena has been with the practice for nine years and is the reason many patients describe a cleaning here as relaxing. She leads our periodontal programme.',
      image: '/assets/library/dentist/team-3.svg',
      credentials: ['RDH, Lake Washington Institute of Technology', 'Local anaesthesia endorsement'],
      specialties: ['Periodontal care', 'Preventive hygiene'],
    },
  ],

  insurance: [
    { name: 'Delta Dental', note: 'PPO plans' },
    { name: 'Premera Blue Cross', note: 'In network' },
    { name: 'Regence BlueShield', note: 'In network' },
    { name: 'Cigna Dental', note: 'PPO plans' },
    { name: 'Aetna', note: 'PPO plans' },
    { name: 'MetLife', note: 'PPO plans' },
    { name: 'Guardian', note: 'In network' },
    { name: 'United Concordia', note: 'In network' },
    { name: 'Washington Medicaid', note: 'Adults & children' },
  ],

  stats: [
    { value: '4,200+', label: 'Patients cared for' },
    { value: '15', label: 'Years in Wedgwood' },
    { value: '4.9', label: 'Average patient rating' },
    { value: 'Same week', label: 'Emergency openings' },
  ],

  testimonials: [
    {
      quote:
        'I have avoided dentists for a decade. Dr. Osei walked me through every step and I actually fell asleep during a filling.',
      author: 'Rachel M.',
      role: 'Patient since 2022',
      rating: 5,
    },
    {
      quote:
        'They found a cracked tooth on a Friday, got me in that afternoon, and gave me the price before they started. Rare and appreciated.',
      author: 'Tom B.',
      role: 'Emergency patient',
      rating: 5,
    },
    {
      quote: 'Our four-year-old asks when she gets to go back. That is the whole review.',
      author: 'Priya S.',
      role: 'Family of four',
      rating: 5,
    },
  ],

  faqs: [
    {
      question: 'Are you accepting new patients?',
      answer:
        'Yes. New patient exams usually book within a week, and we hold emergency slots open each day for people in pain.',
    },
    {
      question: 'Do you take my insurance?',
      answer:
        'We are in network with most major plans and file claims on your behalf. If we are out of network we will tell you the expected out-of-pocket cost before treatment.',
    },
    {
      question: 'What happens at a first visit?',
      answer:
        'A full exam, low-dose X-rays if needed, a hygiene appointment, and a written plan for anything we find. About 60 minutes.',
    },
    {
      question: 'I am nervous about dental work. Can you help?',
      answer:
        'Yes. Tell us when you book. We offer longer appointments, nitrous oxide, and a stop-signal system so you are always in control.',
    },
  ],

  resources: [
    {
      title: 'New patient information form',
      description: 'Print and complete this before your first appointment to shorten check-in.',
      file: '/assets/library/dentist/new-patient-forms.pdf',
      type: 'PDF form',
    },
  ],

  footerNote:
    'Northside Dental Studio is a fictional practice created for this template. Doctors, reviews, and insurance participation are placeholders — verify all clinical claims before launch.',
};

export default dentistPreset;