import type { SiteConfig } from '../types';

/**
 * Veterinary Clinic & Animal Hospital preset — "Cedar Creek Animal Hospital"
 *
 * Category features: service menu with price bands, pet insurance list,
 * "Meet the Veterinarians" grid, species list, emergency contact banner,
 * appointment request form with pet name and species fields.
 */
export const veterinarianPreset: SiteConfig = {
  category: 'veterinarian',

  business: {
    name: 'Cedar Creek Animal Hospital',
    legalName: 'Cedar Creek Animal Hospital PLLC',
    tagline: 'Unhurried, gentle care for every member of the family.',
    description:
      'A full-service companion-animal hospital in Boise’s North End offering wellness, surgery, dentistry and urgent care for dogs, cats and small mammals, with a Fear Free approach.',
    logo: '/assets/site/logo.svg',
    logoAlt: 'Cedar Creek Animal Hospital logo',
    phone: '(208) 555-0142',
    email: 'hello@cedarcreekvet.com',
    emergencyPhone: '(208) 555-0190',
    address: {
      street: '418 N Juniper Street',
      city: 'Boise',
      region: 'ID',
      postalCode: '83702',
      country: 'US',
    },
    geo: { latitude: 43.626, longitude: -116.205 },
    hours: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Friday'], opens: '07:30', closes: '18:00' },
      { days: ['Thursday'], opens: '07:30', closes: '20:00', note: 'Late clinic' },
      {
        days: ['Saturday'],
        opens: '08:00',
        closes: '13:00',
        note: 'Wellness & urgent visits',
      },
      { days: ['Sunday'], closed: true },
    ],
    social: [
      { label: 'Instagram', href: 'https://instagram.com/cedarcreekvet', icon: 'globe' },
    ],
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=-116.2160%2C43.6200%2C-116.1940%2C43.6320&layer=mapnik&marker=43.6260%2C-116.2050',
    priceRange: '$$',
    founded: '2009',
  },

  theme: {
    primary: '#2f4b8a',
    secondary: '#1e3361',
    accent: '#f4a340',
    background: '#fbfaf7',
    foreground: '#1a2233',
    muted: '#f1efe8',
    border: '#e2ddd0',
    headingFont: "'Nunito', ui-rounded, system-ui, sans-serif",
    bodyFont:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&display=swap',
    radius: '1.25rem',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Our Team', href: '/about' },
    { label: 'Appointments', href: '/contact' },
  ],

  cta: { label: 'Book a visit', href: '/contact' },

  seo: {
    title: 'Cedar Creek Animal Hospital — Veterinarian in Boise’s North End',
    description:
      'Gentle, Fear Free vet care in Boise’s North End: wellness, surgery, dental cleanings and same-day urgent visits for dogs, cats and small pets.',
    ogImage: '/assets/site/og.svg',
    keywords: [
      'veterinarian Boise',
      'animal hospital Boise',
      'emergency vet Boise',
      'cat-friendly vet Boise',
      'pet dental cleaning Boise',
    ],
  },

  forms: {
    title: 'Book a visit',
    description:
      'Tell us your pet’s name and species, your preferred day, and what is going on. We will confirm by phone or email. New clients welcome.',
    subjects: [
      'New client / first wellness exam',
      'Annual wellness & vaccines',
      'Sick pet or urgent concern',
      'Dental cleaning consult',
      'Surgery or spay/neuter consult',
      'Records or insurance question',
    ],
    successMessage:
      'Thank you — we will confirm within one business hour. If your pet is in distress, call (208) 555-0190 now.',
    privacyNote:
      'Please don’t include detailed medical records in this form; we’ll collect your pet’s history securely before the visit.',
    submitLabel: 'Request appointment',
  },

  home: {
    title: 'Home',
    description: 'Veterinary care for dogs, cats and small pets in Boise’s North End.',
    sections: [
      {
        type: 'hero',
        eyebrow: 'Boise · North End',
        title: 'Vet visits your pet won’t dread.',
        description:
          'Wellness, surgery, dental care and urgent visits, delivered calmly and explained clearly before anything begins.',
        image: '/assets/site/hero.svg',
        cta: { label: 'Book a visit', href: '/contact' },
        secondaryCta: { label: 'Our services', href: '/services' },
      },
      {
        type: 'services',
        eyebrow: 'Care',
        title: 'Everything from first shots to senior care',
        limit: 6,
        cta: { label: 'All services', href: '/services' },
      },
      {
        type: 'stats',
        background: 'muted',
      },
      {
        type: 'team',
        eyebrow: 'Your vets',
        title: 'Meet the doctors',
        limit: 3,
        cta: { label: 'More about the team', href: '/about' },
      },
      {
        type: 'insurance',
        eyebrow: 'Pet insurance',
        title: 'We work with every major pet insurer',
        background: 'muted',
      },
      {
        type: 'testimonials',
        eyebrow: 'Pet parent reviews',
        title: 'Why Boise pets come back',
      },
      {
        type: 'hours',
        eyebrow: 'Visit us',
        title: 'Hours & location',
        background: 'muted',
      },
      {
        type: 'cta',
        title: 'New clients welcome — first exam this week.',
        description: 'Same-week wellness appointments and same-day sick visits held daily.',
        cta: { label: 'Book a visit', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  about: {
    title: 'Our Team',
    description:
      'Meet the veterinarians and nurses of Cedar Creek Animal Hospital — training, interests, and how we practice.',
    eyebrow: 'About the hospital',
    paragraphs: [
      'Cedar Creek Animal Hospital opened in 2009 with one exam room and a simple promise: every pet is treated like family, and every owner hears the plan before the bill. Seventeen years later we have a surgical suite, a dental suite and a team that still knows most of our clients by name.',
      'We practice Fear Free veterinary medicine. That means quiet exam rooms, a dedicated cat-only room, treats and gentle handling, and pausing when a patient is stressed. Our goal is an exam that feels calm to your pet and clear to you.',
      'Our in-house lab and digital X-ray let us answer many questions the same day. Our dental suite handles cleanings, extractions and soft-tissue surgery, and every treatment plan comes with a written estimate before anything starts.',
    ],
    image: '/assets/site/about.svg',
    values: [
      {
        title: 'Fear Free handling',
        description:
          'Calm rooms, treats, gentle restraint, and breaks whenever your pet needs one.',
        icon: 'heart',
      },
      {
        title: 'Estimates before treatment',
        description:
          'You receive a written plan and estimate first, and a call if anything changes.',
        icon: 'shield',
      },
      {
        title: 'Whole-family care',
        description:
          'Dogs, cats, rabbits, guinea pigs and ferrets, from puppy visits to senior care.',
        icon: 'users',
      },
    ],
    sections: [
      {
        type: 'team',
        eyebrow: 'The team',
        title: 'Veterinarians & nurses',
        background: 'muted',
      },
      {
        type: 'faq',
        eyebrow: 'Good to know',
        title: 'Questions from new clients',
      },
      {
        type: 'resources',
        eyebrow: 'Paperwork',
        title: 'Save time before your first visit',
        resources: [
          {
            title: 'New client & pet history form',
            description:
              'Complete this before your first appointment so check-in takes minutes, not a wait in the lobby.',
            file: '/assets/site/new-client-pet-form.pdf',
            type: 'PDF form',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Ready when your pet is.',
        description: 'Book online in under a minute, or call the front desk.',
        cta: { label: 'Book a visit', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  servicesPage: {
    title: 'Services',
    description:
      'Wellness, surgery, dental, urgent and senior care for dogs, cats and small pets — all under one roof.',
    eyebrow: 'What we do',
    sections: [
      {
        type: 'services',
        variant: 'grid',
        title: 'Every service we offer',
      },
      {
        type: 'industries',
        eyebrow: 'Species',
        title: 'Who we treat',
      },
      {
        type: 'process',
        eyebrow: 'First visit',
        title: 'What happens at your first appointment',
      },
      {
        type: 'insurance',
        title: 'Pet insurance we help you claim with',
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
              'Yes. Larger treatment plans can be split into monthly payments through our financing partner. Ask the front desk for details.',
          },
          {
            question: 'Do you give estimates?',
            answer:
              'Yes. You receive a written estimate before any non-emergency treatment, and we call you before anything changes mid-procedure.',
          },
          {
            question: 'What if I do not have pet insurance?',
            answer:
              'We publish a self-pay fee schedule and offer a wellness plan that bundles exams, vaccines and a discount on dental cleanings.',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Let’s get your pet on the schedule.',
        cta: { label: 'Book a visit', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  contactPage: {
    title: 'Appointments',
    description:
      'Book a visit at Cedar Creek Animal Hospital in Boise, or call us for a same-day sick pet or an urgent concern.',
    eyebrow: 'Book a visit',
    sections: [
      { type: 'contact', title: 'Book a visit' },
      { type: 'map', title: 'Find the hospital', background: 'muted' },
      { type: 'hours', title: 'Opening hours' },
    ],
  },

  services: [
    {
      title: 'Wellness exams & vaccines',
      description:
        'Annual and senior wellness exams, core vaccines, parasite prevention and a clear plan for your pet’s year ahead.',
      icon: 'heart',
      price: 'From $68',
      features: ['Nose-to-tail exam', 'Vaccine schedule', 'Parasite prevention plan'],
    },
    {
      title: 'Puppy & kitten care',
      description:
        'A friendly start for new pets: series vaccines, deworming, nutrition guidance and house-training or litter tips.',
      icon: 'sparkles',
      price: 'From $75',
      features: ['Vaccine series', 'Nutrition guidance', 'Behavior and training tips'],
    },
    {
      title: 'Dental cleaning & oral surgery',
      description:
        'Professional dental cleanings under anesthesia with dental X-rays, extractions and soft-tissue care when needed.',
      icon: 'tooth',
      price: 'From $350',
      features: ['Dental X-rays', 'Pre-anesthetic bloodwork', 'Extractions when needed'],
    },
    {
      title: 'Spay, neuter & soft-tissue surgery',
      description:
        'Routine and advanced soft-tissue surgery in a dedicated surgical suite, with pain control and careful recovery monitoring.',
      icon: 'shield',
      price: 'From $220',
      features: ['Pain control protocol', 'Monitored recovery', 'Follow-up check included'],
    },
    {
      title: 'Urgent & same-day sick visits',
      description:
        'Same-day appointments for vomiting, limping, injuries and other concerns. Call our urgent line when your pet needs us now.',
      icon: 'clock',
      price: 'Call for today',
      features: ['Same-day triage', 'Late clinic until 20:00 on Thursdays', 'After-hours referral partner'],
    },
    {
      title: 'In-house lab & digital X-ray',
      description:
        'Results during your visit for blood, urine and many diagnostics, with digital X-rays that are easy to share with specialists.',
      icon: 'chart',
      price: 'From $95',
      features: ['In-house blood work', 'Digital X-ray', 'Results same visit'],
    },
    {
      title: 'Senior pet care',
      description:
        'Twice-yearly checks for older pets, with bloodwork, blood pressure and pain management tailored to comfort and quality of life.',
      icon: 'star',
      price: 'From $110',
      features: ['Senior bloodwork panel', 'Blood pressure checks', 'Comfort and pain plans'],
    },
    {
      title: 'Microchipping & travel certificates',
      description:
        'Microchip placement, registration help and health certificates for travel within the US and abroad.',
      icon: 'globe',
      price: 'From $55',
      features: ['Microchip and registration', 'Health certificates', 'Travel paperwork support'],
    },
  ],

  team: [
    {
      name: 'Dr. Maya Lindqvist',
      role: 'Medical Director & Owner',
      bio: 'Maya founded the hospital in 2009 and still sees patients every week. She has a special interest in feline medicine and in helping anxious pets feel safe in the exam room.',
      image: '/assets/site/team-1.svg',
      credentials: [
        'DVM, Washington State University',
        'Fear Free Certified Professional',
        'Cat Friendly Practice lead',
      ],
      specialties: ['Feline medicine', 'Internal medicine', 'Fear Free handling'],
      email: 'maya@cedarcreekvet.com',
    },
    {
      name: 'Dr. Andre Okafor',
      role: 'Associate Veterinarian',
      bio: 'Andre leads our surgical and dental work and is the clinic’s go-to for soft-tissue procedures. He is happiest when a difficult dental case ends with a comfortable patient going home.',
      image: '/assets/site/team-2.svg',
      credentials: [
        'DVM, Colorado State University',
        'Advanced training in veterinary dentistry',
        'Member, Idaho Veterinary Medical Association',
      ],
      specialties: ['Surgery', 'Dentistry', 'Pain management'],
      email: 'andre@cedarcreekvet.com',
    },
    {
      name: 'Jess Romero, CVT',
      role: 'Lead Veterinary Technician',
      bio: 'Jess has been with the hospital for nine years and runs our anesthesia and nursing team. She is the reason many pets settle in during their first visit.',
      image: '/assets/site/team-3.svg',
      credentials: [
        'CVT, Boise State University',
        'Fear Free Certified Technician',
        'Dental radiography certified',
      ],
      specialties: ['Anesthesia monitoring', 'Dental radiography', 'Behavior-friendly handling'],
    },
  ],

  insurance: [
    { name: 'Trupanion', note: 'Direct pay' },
    { name: 'Nationwide Pet', note: 'Claims help' },
    { name: 'Healthy Paws', note: 'Claims help' },
    { name: 'Embrace', note: 'Claims help' },
    { name: 'Pets Best', note: 'Claims help' },
    { name: 'ASPCA Pet Health Insurance', note: 'Claims help' },
    { name: 'Lemonade Pet', note: 'Claims help' },
    { name: 'Figo', note: 'Claims help' },
  ],

  industries: [
    { name: 'Dogs', description: 'Puppies, adults and seniors, with wellness and surgery care.', icon: 'heart' },
    { name: 'Cats', description: 'Cat-only exam room, low-stress handling and feline medicine.', icon: 'star' },
    { name: 'Rabbits & guinea pigs', description: 'Exotic-friendly exams and preventive care.', icon: 'users' },
    { name: 'Ferrets', description: 'Vaccines, dental care and routine health checks.', icon: 'shield' },
    { name: 'Senior pets', description: 'Twice-yearly senior checks and comfort-focused plans.', icon: 'clock' },
    { name: 'Puppies & kittens', description: 'Vaccine series, microchipping and first-year guidance.', icon: 'sparkles' },
  ],

  process: [
    {
      title: 'Send records & the new-client form',
      description:
        'Fill out the new client and pet history form and send any previous records from your last clinic.',
      duration: '5 min',
    },
    {
      title: 'Arrival & Fear Free check-in',
      description:
        'We greet you at the door or in a quiet room, so your pet is not held in a busy waiting area.',
    },
    {
      title: 'Nose-to-tail exam',
      description:
        'A full physical exam, with weight, vitals and any tests your vet recommends, explained as we go.',
    },
    {
      title: 'Written plan & estimate',
      description:
        'You leave with a written plan, a price estimate, and a schedule for follow-up care.',
    },
  ],

  stats: [
    { value: '6,500+', label: 'Pets cared for' },
    { value: '17', label: 'Years in the North End' },
    { value: '4.9', label: 'Average rating' },
    { value: 'Same-day', label: 'Sick visits' },
  ],

  testimonials: [
    {
      quote:
        'Our cat used to hide for hours before a vet visit. The team let her explore the room first, and she walked in on her own this time.',
      author: 'Maren K.',
      role: 'Pet parent to Juniper, 6',
      rating: 5,
    },
    {
      quote:
        'Our dog got into something on a Saturday morning. They saw him within the hour, explained the options and gave us a clear estimate before starting.',
      author: 'Derek L.',
      role: 'Pet parent to Scout, 3',
      rating: 5,
    },
    {
      quote:
        'Biscuit is eleven and has needed more care every year. The team keeps a close eye on his bloodwork and never rushes us.',
      author: 'Anita R.',
      role: 'Pet parent to Biscuit, 11',
      rating: 5,
    },
  ],

  faqs: [
    {
      question: 'Are you accepting new clients?',
      answer:
        'Yes. New client wellness exams usually book within a week, and we keep same-day sick visit openings each day for pets who need us.',
    },
    {
      question: 'What if it’s after hours?',
      answer:
        'Our urgent and same-day sick visits run during opening hours, with late clinic until 20:00 on Thursdays. For after-hours emergencies, call our 24/7 partner, Treasure Valley Pet ER, at (208) 555-0199.',
    },
    {
      question: 'Is pet insurance accepted?',
      answer:
        'Most pet insurers reimburse you after the visit; we send records and complete claim forms for you. Trupanion can pay us directly at checkout.',
    },
    {
      question: 'How can the visit be less stressful?',
      answer:
        'Tell us when you book. We can offer a cat-only room, a quieter appointment time, carriers you can leave open, and treats for your pet before the exam.',
    },
  ],

  resources: [
    {
      title: 'New client & pet history form',
      description:
        'Complete this before your first appointment so check-in takes minutes, not a wait in the lobby.',
      file: '/assets/site/new-client-pet-form.pdf',
      type: 'PDF form',
    },
  ],

  footerNote:
    'Cedar Creek Animal Hospital is a fictional practice created for this template. Veterinarians, reviews, and insurer relationships are placeholders — verify all clinical, pricing and legal claims before launch.',
};

export default veterinarianPreset;
