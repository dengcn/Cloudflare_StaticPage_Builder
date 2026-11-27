import type { SiteConfig } from '../types';

/**
 * Small Retail / Boutique preset — "Fern & Field"
 *
 * Category features: product showcase gallery (no cart), store location map,
 * seasonal lookbook, "Inquire to Hold" CTA, and store hours.
 */
export const retailPreset: SiteConfig = {
  category: 'retail',

  business: {
    name: 'Fern & Field',
    legalName: 'Fern & Field Boutique LLC',
    tagline: 'Considered clothing and home goods, chosen slowly.',
    description:
      'A small boutique in Portland’s Alberta Arts District stocking natural-fibre clothing, hand-thrown ceramics, and gifts from forty independent makers. New pieces arrive weekly and nothing is restocked once it sells out.',
    logo: '/assets/library/retail/logo.svg',
    logoAlt: 'Fern & Field logo',
    phone: '(503) 555-0121',
    email: 'hello@fernandfield.shop',
    address: {
      street: '2926 NE Alberta Street',
      city: 'Portland',
      region: 'OR',
      postalCode: '97211',
      country: 'US',
    },
    geo: { latitude: 45.5591, longitude: -122.6354 },
    hours: [
      { days: ['Monday', 'Tuesday'], closed: true },
      { days: ['Wednesday', 'Thursday', 'Friday'], opens: '11:00', closes: '18:00' },
      { days: ['Saturday'], opens: '10:00', closes: '18:00' },
      { days: ['Sunday'], opens: '11:00', closes: '16:00', note: 'Market days — closed some Sundays' },
    ],
    social: [
      { label: 'Instagram', href: 'https://instagram.com/fernandfield', icon: 'globe' },
      { label: 'Pinterest', href: 'https://pinterest.com/fernandfield', icon: 'star' },
    ],
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=-122.6460%2C45.5540%2C-122.6250%2C45.5643&layer=mapnik&marker=45.5591%2C-122.6354',
    founded: '2018',
    priceRange: '$$',
  },

  theme: {
    primary: '#9d174d',
    secondary: '#831843',
    accent: '#c2410c',
    background: '#fffcf9',
    foreground: '#2b0a16',
    muted: '#fbeee9',
    border: '#eddbd2',
    headingFont: 'Georgia, Times New Roman, serif',
    bodyFont:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    radius: '0.25rem',
  },

  nav: [
    { label: 'Shop', href: '/' },
    { label: 'Collection', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Visit', href: '/contact' },
  ],

  cta: { label: 'Inquire to hold an item', href: '/contact' },

  seo: {
    title: 'Fern & Field — Boutique Clothing & Home Goods in Portland',
    description:
      'A small Portland boutique stocking natural-fibre clothing, ceramics, and gifts from independent makers. New arrivals weekly, holds by phone or message.',
    ogImage: '/assets/library/retail/og.svg',
    keywords: [
      'Portland boutique Alberta Arts',
      'natural fibre clothing Portland',
      'independent makers gifts',
      'ceramics shop Portland',
    ],
  },

  forms: {
    title: 'Inquire about an item',
    description:
      'We hold pieces for 48 hours. Tell us what caught your eye and we will confirm availability, sizing, and pickup times.',
    subjects: [
      'Hold an item (48 hours)',
      'Sizing or fit question',
      'Special order',
      'Gift wrapping & local delivery',
      'General question',
    ],
    successMessage:
      'Thanks — we have your note. We reply during shop hours, usually within a few hours.',
    privacyNote:
      'Holds are free and last 48 hours. We do not take card details online.',
    submitLabel: 'Send inquiry',
  },

  home: {
    title: 'Shop',
    description: 'New arrivals and seasonal picks from Fern & Field.',
    sections: [
      {
        type: 'hero',
        eyebrow: 'Alberta Arts District · Portland, OR',
        title: 'Fewer things, chosen better.',
        description:
          'Natural fibres, small makers, and a shop small enough that we know what arrived this week. Open Wednesday through Sunday.',
        image: '/assets/library/retail/hero.svg',
        cta: { label: 'Inquire to hold an item', href: '/contact' },
        secondaryCta: { label: 'See the collection', href: '/services' },
      },
      {
        type: 'portfolio',
        eyebrow: 'New in store',
        title: 'This week’s arrivals',
        description:
          'A rotating selection. If something catches your eye, message us and we will hold it for 48 hours.',
        limit: 6,
        cta: { label: 'See the full collection', href: '/services' },
      },
      {
        type: 'about',
        eyebrow: 'The shop',
        title: 'A small store with a long memory',
        description:
          'We opened in 2018 with one rack, two shelves, and a list of makers we had been buying from for years.',
        paragraphs: [
          'Fern & Field is run by Nora Bell and two part-time staff who all actually wear the clothes. We buy in small runs — usually six to twelve pieces per style — so the shop changes every week and nothing hangs around long enough to go stale.',
          'Our clothing is cotton, linen, wool, or silk. Our ceramics come from four studios within an hour of Portland. We can tell you who made almost anything in the room, and we would rather sell you one thing you keep for a decade than five you replace next spring.',
        ],
        image: '/assets/library/retail/about.svg',
        cta: { label: 'More about us', href: '/about' },
      },
      {
        type: 'resources',
        eyebrow: 'Lookbook',
        title: 'Spring lookbook',
        description:
          'Four outfits, photographed in the shop and on the street. Print it, or browse it on your phone.',
        background: 'muted',
        resources: [
          {
            title: 'Spring lookbook',
            description: 'Soft tailoring, washed linen, and one very good straw hat.',
            file: '/assets/library/retail/lookbook-spring.pdf',
            type: 'PDF lookbook',
          },
        ],
      },
      {
        type: 'testimonials',
        eyebrow: 'Kind words',
        title: 'From people who shop here',
        testimonials: [
          {
            quote:
              'I have bought three things here and kept all three. That is a better record than any shop in town.',
            author: 'Simone R.',
            role: 'Regular since 2019',
            rating: 5,
          },
          {
            quote:
              'They held a jacket for me while I drove across town, then talked me out of a size that would have been wrong. Good people.',
            author: 'Alex D.',
            role: 'First-time visitor',
            rating: 5,
          },
          {
            quote:
              'The ceramics shelf is dangerous. I have bought four mugs and I regret none of them.',
            author: 'Hana K.',
            role: 'Local',
            rating: 5,
          },
        ],
      },
      {
        type: 'hours',
        eyebrow: 'Visit',
        title: 'Hours & location',
        background: 'muted',
      },
      {
        type: 'cta',
        title: 'Something caught your eye?',
        description: 'Message us and we will hold it for 48 hours, no deposit needed.',
        cta: { label: 'Inquire to hold', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  about: {
    title: 'About the Shop',
    description:
      'How Fern & Field buys, who makes the things we sell, and why the shop changes every week.',
    eyebrow: 'Our story',
    paragraphs: [
      'Fern & Field opened on Alberta Street in the spring of 2018. Nora had spent eight years buying for a larger retailer and wanted to run a shop where the person behind the counter could tell you where the wool came from.',
      'We buy from roughly forty makers, about half of them within a day’s drive of Portland. Runs are small on purpose: six to twelve pieces per style, which keeps the floor changing and means we can pay makers properly instead of negotiating them down.',
      'We also repair. Bring in a hem, a lost button, or a jumper with a pulled thread, and we will fix it in the back room for free if we sold it to you.',
    ],
    image: '/assets/library/retail/about.svg',
    values: [
      {
        title: 'Small runs',
        description:
          'Six to twelve pieces per style. When it sells out, it is gone — and the makers get paid fairly.',
        icon: 'tag',
      },
      {
        title: 'Natural fibres',
        description:
          'Cotton, linen, wool, silk. No mystery blends, and the label always says who made it.',
        icon: 'heart',
      },
      {
        title: 'We fix what we sell',
        description:
          'Free repairs for life on anything bought here. Bring it in, we will sort it.',
        icon: 'check',
      },
    ],
    sections: [
      {
        type: 'faq',
        eyebrow: 'Good to know',
        title: 'Shopping with us',
        background: 'muted',
        faqs: [
          {
            question: 'Can you hold an item for me?',
            answer:
              'Yes — 48 hours, free, no deposit. Message or call with the piece you want and we will put your name on it.',
          },
          {
            question: 'Do you ship?',
            answer:
              'We ship within the US for a flat $9, and free over $150. Message us with the item and your address for a total.',
          },
          {
            question: 'What is your return policy?',
            answer:
              'Unworn clothing and unused home goods can be returned within 30 days with a receipt. Sale items are final.',
          },
          {
            question: 'Are you open on Mondays?',
            answer:
              'No — the shop is closed Monday and Tuesday. We are in the back room restocking, photographing, and repairing.',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Come by and touch the wool.',
        description: 'We are on Alberta between 29th and 30th, next to the bakery.',
        cta: { label: 'Get directions', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  servicesPage: {
    title: 'The Collection',
    description:
      'Clothing, ceramics, and small goods currently on the floor — with room to grow as new pieces arrive.',
    eyebrow: 'In the shop now',
    sections: [
      {
        type: 'portfolio',
        title: 'Shop the floor',
        description:
          'Filter by category. Message us about anything you see and we will hold it for 48 hours.',
        cta: { label: 'Inquire about an item', href: '/contact' },
      },
      {
        type: 'resources',
        eyebrow: 'Lookbook',
        title: 'Seasonal lookbook',
        description: 'Four outfits, photographed in the shop and on the street.',
        background: 'muted',
        resources: [
          {
            title: 'Spring lookbook',
            description: 'Soft tailoring, washed linen, and one very good straw hat.',
            file: '/assets/library/retail/lookbook-spring.pdf',
            type: 'PDF lookbook',
          },
        ],
      },
      {
        type: 'faq',
        eyebrow: 'Buying',
        title: 'Holds, shipping, and returns',
        faqs: [
          {
            question: 'Can you hold an item for me?',
            answer:
              'Yes — 48 hours, free, no deposit. Message or call with the piece you want and we will put your name on it.',
          },
          {
            question: 'Do you ship?',
            answer:
              'We ship within the US for a flat $9, and free over $150. Message us with the item and your address for a total.',
          },
          {
            question: 'What is your return policy?',
            answer:
              'Unworn clothing and unused home goods can be returned within 30 days with a receipt. Sale items are final.',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Holding something for you.',
        cta: { label: 'Inquire to hold', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  contactPage: {
    title: 'Visit & Inquire',
    description:
      'Find Fern & Field on Alberta Street in Portland, check our hours, or ask us to hold an item.',
    eyebrow: 'Come in',
    sections: [
      { type: 'contact', title: 'Hold an item or ask a question' },
      { type: 'map', title: 'Find the shop', background: 'muted' },
      { type: 'hours', title: 'Shop hours' },
    ],
  },

  portfolio: {
    filters: ['Clothing', 'Ceramics', 'Home', 'Gifts'],
    items: [
      {
        title: 'Washed linen overshirt',
        category: 'Clothing',
        description: 'Heavyweight European linen, boxy cut, two patch pockets. Six in stock, sizes XS–XL.',
        image: '/assets/library/retail/work-1.svg',
        tags: ['$148', 'Linen', 'Made in Portland'],
      },
      {
        title: 'Wide-leg cotton trouser',
        category: 'Clothing',
        description: 'Mid-weight cotton twill with a high waist and a proper pocket. Runs large.',
        image: '/assets/library/retail/work-2.svg',
        tags: ['$132', 'Cotton'],
      },
      {
        title: 'Hand-thrown stoneware mug',
        category: 'Ceramics',
        description: 'Speckled clay, matte oatmeal glaze. Made by a studio in Oregon City.',
        image: '/assets/library/retail/work-3.svg',
        tags: ['$38', 'Stoneware', 'Dishwasher safe'],
      },
      {
        title: 'Pleated poplin skirt',
        category: 'Clothing',
        description: 'Crisp organic poplin, mid-calf, with a hidden side zip.',
        image: '/assets/library/retail/work-4.svg',
        tags: ['$165', 'Organic cotton'],
      },
      {
        title: 'Woven market basket',
        category: 'Home',
        description: 'Hand-woven palm, leather handles, holds a week of groceries.',
        image: '/assets/library/retail/work-1.svg',
        tags: ['$64', 'Fair trade'],
      },
      {
        title: 'Linen tea towel, set of two',
        category: 'Home',
        description: 'Stone-washed linen in faded madder and undyed natural.',
        image: '/assets/library/retail/work-2.svg',
        tags: ['$28', 'Linen'],
      },
      {
        title: 'Beeswax candle',
        category: 'Gifts',
        description: 'Pure local beeswax, cotton wick, 40-hour burn. Smells like a warm kitchen.',
        image: '/assets/library/retail/work-3.svg',
        tags: ['$24', 'Local'],
      },
      {
        title: 'Ceramic serving bowl',
        category: 'Ceramics',
        description: 'Wide, shallow, and slightly irregular in the best way.',
        image: '/assets/library/retail/work-4.svg',
        tags: ['$72', 'Stoneware'],
      },
    ],
  },

  resources: [
    {
      title: 'Spring lookbook',
      description: 'Soft tailoring, washed linen, and one very good straw hat.',
      file: '/assets/library/retail/lookbook-spring.pdf',
      type: 'PDF lookbook',
    },
  ],

  testimonials: [
    {
      quote:
        'I have bought three things here and kept all three. That is a better record than any shop in town.',
      author: 'Simone R.',
      role: 'Regular since 2019',
      rating: 5,
    },
    {
      quote:
        'They held a jacket for me while I drove across town, then talked me out of a size that would have been wrong. Good people.',
      author: 'Alex D.',
      role: 'First-time visitor',
      rating: 5,
    },
    {
      quote:
        'The ceramics shelf is dangerous. I have bought four mugs and I regret none of them.',
      author: 'Hana K.',
      role: 'Local',
      rating: 5,
    },
  ],

  faqs: [
    {
      question: 'Can you hold an item for me?',
      answer:
        'Yes — 48 hours, free, no deposit. Message or call with the piece you want and we will put your name on it.',
    },
    {
      question: 'Do you ship?',
      answer:
        'We ship within the US for a flat $9, and free over $150. Message us with the item and your address for a total.',
    },
    {
      question: 'What is your return policy?',
      answer:
        'Unworn clothing and unused home goods can be returned within 30 days with a receipt. Sale items are final.',
    },
    {
      question: 'Are you open on Mondays?',
      answer:
        'No — the shop is closed Monday and Tuesday. We are in the back room restocking, photographing, and repairing.',
    },
  ],

  footerNote:
    'Fern & Field is a fictional shop created for this template. Products, prices, and reviews are placeholders.',
};

export default retailPreset;