import type { SiteConfig } from '../types';

/**
 * Restaurant & Cafe preset — "Ember & Oak"
 *
 * This is the seed preset used while the core engine is built. Phase 3 adds the
 * remaining six category presets and fills the shared asset library.
 */
export const restaurantPreset: SiteConfig = {
  category: 'restaurant',

  business: {
    name: 'Ember & Oak',
    legalName: 'Ember & Oak Bistro LLC',
    tagline: 'Wood-fired cooking, natural wine, and a seat by the window.',
    description:
      'Ember & Oak is a neighbourhood bistro in Portland’s Pearl District serving seasonal, wood-fired plates, fresh pasta, and a thoughtful list of natural wines.',
    logo: '/assets/library/restaurant/logo.svg',
    logoAlt: 'Ember & Oak monogram',
    phone: '(503) 555-0148',
    email: 'hello@emberandoak.com',
    address: {
      street: '214 NW Couch Street',
      city: 'Portland',
      region: 'OR',
      postalCode: '97209',
      country: 'US',
    },
    geo: { latitude: 45.5239, longitude: -122.6746 },
    hours: [
      { days: ['Tuesday', 'Wednesday', 'Thursday'], opens: '17:00', closes: '22:00' },
      { days: ['Friday', 'Saturday'], opens: '17:00', closes: '23:00', note: 'Bar until late' },
      { days: ['Sunday'], opens: '16:00', closes: '21:00' },
      { days: ['Monday'], closed: true },
    ],
    social: [
      { label: 'Instagram', href: 'https://instagram.com/emberandoak', icon: 'globe' },
      { label: 'Facebook', href: 'https://facebook.com/emberandoak', icon: 'globe' },
    ],
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=-122.6810%2C45.5205%2C-122.6680%2C45.5275&layer=mapnik&marker=45.5239%2C-122.6746',
    priceRange: '$$',
    founded: '2016',
  },

  theme: {
    primary: '#9a3412',
    secondary: '#7c2d12',
    accent: '#d97706',
    background: '#fffbf5',
    foreground: '#1c1917',
    muted: '#f6ece0',
    border: '#e8d8c3',
    headingFont: 'Georgia, Times New Roman, serif',
    bodyFont:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    radius: '0.5rem',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/services' },
    { label: 'Our Story', href: '/about' },
    { label: 'Visit', href: '/contact' },
  ],

  cta: { label: 'Book a table', href: '/contact' },

  seo: {
    title: 'Ember & Oak — Wood-Fired Bistro in Portland, OR',
    description:
      'Seasonal wood-fired plates, handmade pasta, and natural wine in Portland’s Pearl District. Book a table at Ember & Oak.',
    ogImage: '/assets/library/restaurant/og.svg',
    keywords: ['wood-fired restaurant Portland', 'Pearl District bistro', 'natural wine Portland'],
  },

  forms: {
    title: 'Book a table or ask us anything',
    description:
      'Reservations are confirmed by email within one business day. For parties of six or more, please tell us a little about the occasion.',
    subjects: [
      'Table reservation',
      'Private dining & events',
      'Catering enquiry',
      'General question',
      'Feedback',
    ],
    successMessage:
      'Thank you — your message is on its way. We’ll reply within one business day.',
    privacyNote: 'We only use your details to respond to this enquiry. No mailing lists, ever.',
    submitLabel: 'Send request',
  },

  home: {
    title: 'Home',
    description: 'Wood-fired bistro in Portland, Oregon.',
    sections: [
      {
        type: 'hero',
        eyebrow: 'Pearl District · Portland, OR',
        title: 'Cooked over fire. Served with care.',
        description:
          'A neighbourhood bistro built around a wood-fired oven, local farms, and a wine list that changes with the weather.',
        image: '/assets/library/restaurant/hero.svg',
        cta: { label: 'Book a table', href: '/contact' },
        secondaryCta: { label: 'View the menu', href: '/services' },
      },
      {
        type: 'about',
        eyebrow: 'Our story',
        title: 'A small kitchen with a long memory',
        description:
          'Ember & Oak opened in 2016 with twelve seats and one oven. We still cook the same way: simply, over fire, with ingredients that had a short trip to get here.',
        paragraphs: [
          'Chef Marisol Vega grew up cooking alongside her grandmother in Oaxaca, where smoke, citrus, and patience did most of the work. That philosophy shapes every plate that leaves our kitchen.',
          'We work with a dozen farms within 60 miles, change the menu monthly, and keep a standing table for regulars who have been with us since the beginning.',
        ],
        image: '/assets/library/restaurant/about.svg',
        cta: { label: 'More about us', href: '/about' },
      },
      {
        type: 'menu',
        eyebrow: 'This month’s menu',
        title: 'What’s coming off the fire',
        description:
          'Our menu shifts with the seasons. Dietary tags are listed on every dish — please tell your server about any allergy.',
        limit: 4,
        showPdf: true,
        cta: { label: 'See the full menu', href: '/services' },
      },
      {
        type: 'stats',
        background: 'muted',
        stats: [
          { value: '2016', label: 'Opened in the Pearl District' },
          { value: '12', label: 'Local farm partners' },
          { value: '4.8', label: 'Average guest rating' },
          { value: '38', label: 'Natural wines by the glass' },
        ],
      },
      {
        type: 'testimonials',
        eyebrow: 'Kind words',
        title: 'What our guests say',
        testimonials: [
          {
            quote:
              'The best meal we’ve had in Portland in years. The ember-roasted carrots alone are worth the trip.',
            author: 'Dana R.',
            role: 'Google review',
            rating: 5,
          },
          {
            quote:
              'Warm room, thoughtful wine list, and a team that treats you like a regular on your first visit.',
            author: 'Marcus T.',
            role: 'OpenTable guest',
            rating: 5,
          },
          {
            quote:
              'We hosted our anniversary dinner here. Every course was paced perfectly and the staff remembered our names.',
            author: 'Priya & Sam K.',
            role: 'Private dining guests',
            rating: 5,
          },
        ],
      },
      {
        type: 'hours',
        eyebrow: 'Plan your visit',
        title: 'Hours & location',
        background: 'muted',
      },
      {
        type: 'cta',
        title: 'There’s a seat by the window with your name on it.',
        description: 'Reservations are recommended Thursday through Sunday.',
        cta: { label: 'Book a table', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  about: {
    title: 'Our Story',
    description:
      'Meet the team behind Ember & Oak — a wood-fired bistro in Portland’s Pearl District.',
    eyebrow: 'About Ember & Oak',
    paragraphs: [
      'Ember & Oak began as a pop-up in a friend’s bakery, with a borrowed grill and a hand-written menu. Ten years later, the room is bigger, but the idea hasn’t changed: cook over fire, buy from people we know, and make every guest feel like they found a secret.',
      'Our kitchen is led by Chef Marisol Vega, whose cooking draws on her family’s Oaxacan roots and the bounty of the Pacific Northwest. The dining room is run by co-owner Theo Bennett, who curates a wine list focused on small producers and low-intervention bottles.',
      'We are proud to be a living-wage employer, to compost nearly all of our kitchen waste, and to donate a portion of every private event to the Oregon Food Bank.',
    ],
    image: '/assets/library/restaurant/about.svg',
    values: [
      {
        title: 'Cooked over fire',
        description: 'Our wood-fired oven and grill are the heart of every dish we serve.',
        icon: 'sparkles',
      },
      {
        title: 'Local first',
        description: 'We source from a dozen farms within 60 miles and change the menu with the seasons.',
        icon: 'heart',
      },
      {
        title: 'A seat for everyone',
        description: 'Walk-ins welcome at the bar, thoughtful non-alcoholic pairings, and a kids’ menu.',
        icon: 'users',
      },
    ],
    sections: [
      {
        type: 'team',
        eyebrow: 'The people',
        title: 'Meet the team',
        description: 'The small crew behind the fire.',
        background: 'muted',
      },
      {
        type: 'cta',
        title: 'Come sit with us.',
        description: 'We’d love to cook for you.',
        cta: { label: 'Book a table', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  servicesPage: {
    title: 'Menu',
    description: 'Seasonal wood-fired plates, handmade pasta, desserts, and drinks.',
    eyebrow: 'Food & drink',
    sections: [
      {
        type: 'menu',
        title: 'The full menu',
        description:
          'Menus change monthly and may vary slightly by service. Please let us know about allergies when you book.',
        showPdf: true,
      },
      {
        type: 'hours',
        title: 'Hours & location',
        background: 'muted',
      },
      {
        type: 'cta',
        title: 'Ready when you are.',
        description: 'Book online in under a minute.',
        cta: { label: 'Book a table', href: '/contact' },
        background: 'brand',
      },
    ],
  },

  contactPage: {
    title: 'Visit & Contact',
    description: 'Find Ember & Oak in Portland’s Pearl District, or send us a message.',
    eyebrow: 'Come say hello',
    sections: [
      { type: 'contact', title: 'Book a table', background: 'default' },
      { type: 'map', title: 'Find us', background: 'muted' },
      { type: 'hours', title: 'Hours', background: 'default' },
    ],
  },

  menu: {
    pdf: '/assets/library/restaurant/menu.pdf',
    note: 'Consuming raw or undercooked ingredients may increase your risk of foodborne illness.',
    categories: [
      {
        name: 'Small plates',
        description: 'Made for sharing — or not.',
        items: [
          {
            name: 'Ember-roasted carrots',
            description: 'Charred honey, whipped ricotta, pistachio dukkah.',
            price: '$14',
            tags: ['vegetarian', 'gluten-free'],
            featured: true,
          },
          {
            name: 'Wood-fired sourdough',
            description: 'Cultured butter, smoked salt, olive oil.',
            price: '$9',
            tags: ['vegetarian'],
          },
          {
            name: 'Charred octopus',
            description: 'Romesco, fingerling potato, lemon aioli.',
            price: '$19',
            tags: ['gluten-free'],
            featured: true,
          },
          {
            name: 'Little gem salad',
            description: 'Buttermilk dressing, radish, sunflower seeds, herbs.',
            price: '$13',
            tags: ['vegetarian', 'gluten-free'],
          },
        ],
      },
      {
        name: 'Mains',
        description: 'From the oven and the grill.',
        items: [
          {
            name: 'Wood-fired half chicken',
            description: 'Salsa verde, charred scallion, crushed potatoes.',
            price: '$32',
            tags: ['gluten-free'],
            featured: true,
          },
          {
            name: 'Handmade cavatelli',
            description: 'Fennel sausage, bitter greens, parmesan.',
            price: '$26',
          },
          {
            name: 'Cedar-plank salmon',
            description: 'Spring peas, wild rice, preserved lemon butter.',
            price: '$34',
            tags: ['gluten-free'],
          },
          {
            name: 'Ember mushroom ragout',
            description: 'Polenta, thyme, crispy shallots, aged pecorino.',
            price: '$24',
            tags: ['vegetarian'],
            featured: true,
          },
          {
            name: 'Dry-aged ribeye',
            description: 'For two. Bone marrow butter, watercress, fries.',
            price: '$78',
            tags: ['gluten-free'],
          },
        ],
      },
      {
        name: 'Desserts',
        items: [
          {
            name: 'Burnt honey panna cotta',
            description: 'Poached pear, toasted hazelnut.',
            price: '$11',
            tags: ['vegetarian', 'gluten-free', 'contains-nuts'],
          },
          {
            name: 'Dark chocolate tart',
            description: 'Olive oil, sea salt, crème fraîche.',
            price: '$12',
            tags: ['vegetarian'],
          },
          {
            name: 'Wood-oven apple crisp',
            description: 'Oat crumble, vanilla ice cream.',
            price: '$10',
            tags: ['vegetarian'],
          },
        ],
      },
      {
        name: 'Drinks',
        description: 'Natural wine, local beer, and zero-proof cocktails.',
        items: [
          {
            name: 'Ember Old Fashioned',
            description: 'Rye, smoked maple, orange bitters.',
            price: '$15',
            tags: ['vegan'],
          },
          {
            name: 'Garden spritz',
            description: 'Cucumber, elderflower, soda, mint (zero-proof).',
            price: '$9',
            tags: ['vegan', 'gluten-free'],
          },
          {
            name: 'Glass of skin-contact wine',
            description: 'Ask your server for today’s pour.',
            price: '$14',
            tags: ['vegan'],
          },
          {
            name: 'Local draft beer',
            description: 'Rotating Oregon brewery.',
            price: '$8',
            tags: ['vegan'],
          },
        ],
      },
    ],
  },

  team: [
    {
      name: 'Marisol Vega',
      role: 'Chef & Co-Owner',
      bio: 'Marisol grew up cooking over a comal in Oaxaca and has spent two decades in Pacific Northwest kitchens. She leads the menu, the farm relationships, and the relentless pursuit of better bread.',
      image: '/assets/library/restaurant/team-1.svg',
      credentials: ['Culinary Institute of America', 'James Beard semifinalist, 2023'],
      specialties: ['Wood-fired cooking', 'Oaxacan cuisine', 'Seasonal menus'],
    },
    {
      name: 'Theo Bennett',
      role: 'Wine Director & Co-Owner',
      bio: 'Theo built the wine list around small growers and low-intervention bottles. He is happiest when he is pouring something nobody has heard of and explaining why it works.',
      image: '/assets/library/restaurant/team-2.svg',
      credentials: ['Court of Master Sommeliers, Level 2'],
      specialties: ['Natural wine', 'Pairings', 'Private events'],
    },
    {
      name: 'Nadia Okafor',
      role: 'General Manager',
      bio: 'Nadia keeps the dining room running with warmth and precision. If you have a special request, she is the person who will make it happen.',
      image: '/assets/library/restaurant/team-3.svg',
      credentials: ['Hospitality Management, PSU'],
      specialties: ['Guest experience', 'Team development'],
    },
  ],

  stats: [
    { value: '2016', label: 'Opened in the Pearl District' },
    { value: '12', label: 'Local farm partners' },
    { value: '4.8', label: 'Average guest rating' },
    { value: '38', label: 'Natural wines by the glass' },
  ],

  testimonials: [
    {
      quote:
        'The best meal we’ve had in Portland in years. The ember-roasted carrots alone are worth the trip.',
      author: 'Dana R.',
      role: 'Google review',
      rating: 5,
    },
    {
      quote:
        'Warm room, thoughtful wine list, and a team that treats you like a regular on your first visit.',
      author: 'Marcus T.',
      role: 'OpenTable guest',
      rating: 5,
    },
    {
      quote:
        'We hosted our anniversary dinner here. Every course was paced perfectly and the staff remembered our names.',
      author: 'Priya & Sam K.',
      role: 'Private dining guests',
      rating: 5,
    },
  ],

  footerNote:
    'Ember & Oak is a fictional business created for this template. Replace the config and assets to make it yours.',
};

export default restaurantPreset;
