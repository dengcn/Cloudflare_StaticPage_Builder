/**
 * Central type definitions for the whole platform.
 *
 * Every client site is described by a single `SiteConfig` object (see
 * `src/config/active-client.ts`). Components never hard-code business data;
 * they read from this config so that a new client only requires a new preset.
 */

/* -------------------------------------------------------------------------- */
/*  Categories                                                                */
/* -------------------------------------------------------------------------- */

export type Category =
  | 'restaurant'
  | 'lawyer'
  | 'dentist'
  | 'accountant'
  | 'marketing'
  | 'retail'
  | 'consulting'
  | 'veterinarian';

export const CATEGORIES: Category[] = [
  'restaurant',
  'lawyer',
  'dentist',
  'accountant',
  'marketing',
  'retail',
  'consulting',
  'veterinarian',
];

/** Human readable label + default image folder for each category. */
export const CATEGORY_META: Record<
  Category,
  { label: string; assetFolder: string; schemaType: string }
> = {
  restaurant: {
    label: 'Restaurant & Cafe',
    assetFolder: 'restaurant',
    schemaType: 'Restaurant',
  },
  lawyer: {
    label: 'Law Firm',
    assetFolder: 'lawyer',
    schemaType: 'LegalService',
  },
  dentist: {
    label: 'Dental & Medical Clinic',
    assetFolder: 'dentist',
    schemaType: 'Dentist',
  },
  accountant: {
    label: 'Accountant & Financial Advisor',
    assetFolder: 'accountant',
    schemaType: 'AccountingService',
  },
  marketing: {
    label: 'Marketing & Creative Agency',
    assetFolder: 'marketing',
    schemaType: 'ProfessionalService',
  },
  retail: {
    label: 'Small Retail & Boutique',
    assetFolder: 'retail',
    schemaType: 'Store',
  },
  consulting: {
    label: 'Consulting Firm',
    assetFolder: 'consulting',
    schemaType: 'ProfessionalService',
  },
  veterinarian: {
    label: 'Veterinary Clinic & Animal Hospital',
    assetFolder: 'veterinarian',
    schemaType: 'VeterinaryCare',
  },
};

/* -------------------------------------------------------------------------- */
/*  Business & theme                                                          */
/* -------------------------------------------------------------------------- */

export interface PostalAddress {
  street: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

/**
 * Opening hours for a group of days. Day names are the full English names
 * (`Monday` … `Sunday`) so they can be emitted as schema.org `dayOfWeek`
 * values. Use `closed: true` for days that are closed.
 */
export interface OpeningHours {
  days: string[];
  opens?: string; // "11:00" (24h)
  closes?: string; // "21:30" (24h)
  note?: string; // e.g. "Kitchen closes 21:00"
  closed?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  icon?: IconName;
}

export interface Business {
  name: string;
  legalName?: string;
  tagline: string;
  description: string;
  logo?: string;
  logoAlt?: string;
  phone: string;
  email: string;
  address: PostalAddress;
  geo?: GeoPoint;
  hours?: OpeningHours[];
  emergencyPhone?: string;
  social?: SocialLink[];
  mapEmbedUrl?: string;
  founded?: string;
  priceRange?: string;
  license?: string;
}

export interface Theme {
  /** Hex colours. Injected as CSS custom properties by BaseLayout. */
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
  muted?: string;
  border?: string;
  /** CSS font-family stacks. */
  headingFont: string;
  bodyFont: string;
  /** Optional Google Fonts stylesheet URL for the two families above. */
  fontUrl?: string;
  /** Border radius token, e.g. "0.75rem". */
  radius?: string;
}

/* -------------------------------------------------------------------------- */
/*  Navigation & SEO                                                          */
/* -------------------------------------------------------------------------- */

export interface NavLink {
  label: string;
  href: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  /** Absolute URL of the deployed site, used for canonical + OG tags. */
  siteUrl?: string;
  ogImage?: string;
  twitterHandle?: string;
  keywords?: string[];
}

export interface FormConfig {
  title?: string;
  description?: string;
  /** Options for the "Service / Subject" dropdown. */
  subjects: string[];
  successMessage?: string;
  privacyNote?: string;
  /** Cloudflare Turnstile site key. When set, the widget is rendered. */
  turnstileSiteKey?: string;
  /** Optional label for the submit button. */
  submitLabel?: string;
}

/* -------------------------------------------------------------------------- */
/*  Content data                                                              */
/* -------------------------------------------------------------------------- */

export type DietaryTag =
  | 'vegan'
  | 'vegetarian'
  | 'gluten-free'
  | 'dairy-free'
  | 'spicy'
  | 'contains-nuts'
  | 'halal';

export interface MenuItem {
  name: string;
  description?: string;
  price: string;
  tags?: DietaryTag[];
  featured?: boolean;
}

export interface MenuCategory {
  name: string;
  description?: string;
  items: MenuItem[];
}

export interface Menu {
  categories: MenuCategory[];
  /** Path to a downloadable PDF menu, e.g. /assets/site/menu.pdf */
  pdf?: string;
  note?: string;
}

export interface Service {
  title: string;
  description: string;
  icon?: IconName;
  price?: string;
  features?: string[];
  href?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image?: string;
  credentials?: string[];
  barAdmissions?: string[];
  specialties?: string[];
  email?: string;
  phone?: string;
}

export interface PortfolioItem {
  title: string;
  category: string;
  description?: string;
  image: string;
  tags?: string[];
  href?: string;
}

export interface Portfolio {
  items: PortfolioItem[];
  /** Optional explicit filter order; otherwise derived from item categories. */
  filters?: string[];
}

export interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description?: string;
  features: string[];
  highlighted?: boolean;
  cta?: Cta;
}

export interface Resource {
  title: string;
  description: string;
  /** Public path to the PDF/whitepaper. */
  file: string;
  /** e.g. "PDF checklist" — defaults to "PDF". */
  type?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
  rating?: number;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Logo {
  name: string;
  image?: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  duration?: string;
}

export interface Industry {
  name: string;
  description?: string;
  icon?: IconName;
}

export interface Insurance {
  name: string;
  note?: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Value {
  title: string;
  description: string;
  icon?: IconName;
}

/* -------------------------------------------------------------------------- */
/*  Sections                                                                  */
/* -------------------------------------------------------------------------- */

export type SectionType =
  | 'hero'
  | 'about'
  | 'services'
  | 'menu'
  | 'team'
  | 'portfolio'
  | 'pricing'
  | 'resources'
  | 'process'
  | 'stats'
  | 'testimonials'
  | 'logos'
  | 'insurance'
  | 'industries'
  | 'faq'
  | 'hours'
  | 'map'
  | 'cta'
  | 'contact';

export type SectionBackground = 'default' | 'muted' | 'brand' | 'dark';

/**
 * A section is a small, declarative instruction to the renderer. Modules read
 * their data from the top-level config arrays, so sections stay short.
 */
export interface Section {
  type: SectionType;
  /** Anchor id, defaults to the section type. */
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  variant?: 'grid' | 'list' | 'cards' | 'split' | 'timeline';
  background?: SectionBackground;
  /** Optional CTA rendered by the section (mainly `cta` + `hero`). */
  cta?: Cta;
  /** Secondary link, e.g. "View full menu". */
  secondaryCta?: Cta;
  /**
   * Limit the number of rendered items (e.g. first 3 services, or the first
   * N dishes per menu category on the home page).
   */
  limit?: number;
  /** Rich paragraphs for the `about` section. */
  paragraphs?: string[];
  values?: Value[];
  /** Inline overrides; modules fall back to the top-level arrays. */
  stats?: Stat[];
  testimonials?: Testimonial[];
  faqs?: Faq[];
  resources?: Resource[];
  insurance?: Insurance[];
  logos?: Logo[];
  /** Show the PDF download button in the menu module. */
  showPdf?: boolean;
  image?: string;
  /** Alternate layout direction for split sections. */
  reverse?: boolean;
}

/* -------------------------------------------------------------------------- */
/*  Site config                                                               */
/* -------------------------------------------------------------------------- */

export interface PageContent {
  title: string;
  description: string;
  eyebrow?: string;
  sections: Section[];
}

export interface AboutContent extends PageContent {
  paragraphs: string[];
  values?: Value[];
  image?: string;
}

export interface SiteConfig {
  category: Category;
  business: Business;
  theme: Theme;
  nav: NavLink[];
  cta: Cta;
  seo: SeoConfig;
  forms: FormConfig;

  home: PageContent;
  about: AboutContent;
  servicesPage: PageContent;
  contactPage: PageContent;

  /* Content libraries ----------------------------------------------------- */
  services?: Service[];
  menu?: Menu;
  team?: TeamMember[];
  portfolio?: Portfolio;
  pricing?: PricingTier[];
  resources?: Resource[];
  process?: ProcessStep[];
  stats?: Stat[];
  testimonials?: Testimonial[];
  logos?: Logo[];
  insurance?: Insurance[];
  industries?: Industry[];
  faqs?: Faq[];

  footerNote?: string;
}

/* -------------------------------------------------------------------------- */
/*  Icons                                                                     */
/* -------------------------------------------------------------------------- */

export type IconName =
  | 'phone'
  | 'mail'
  | 'pin'
  | 'clock'
  | 'check'
  | 'arrow-right'
  | 'download'
  | 'star'
  | 'shield'
  | 'users'
  | 'briefcase'
  | 'heart'
  | 'calendar'
  | 'menu'
  | 'close'
  | 'chevron-down'
  | 'external'
  | 'sparkles'
  | 'scale'
  | 'tooth'
  | 'chart'
  | 'tag'
  | 'globe'
  | 'lock'
  | 'quote';
