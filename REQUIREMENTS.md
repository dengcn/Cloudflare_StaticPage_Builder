
Project Requirements: Small Business Static Website Template Platform

1. Project Overview

The goal of this project is to build a fast, lightweight, easily customizable, and extendable static website generator/template system tailored for small businesses. The platform is designed to be hosted exclusively on Cloudflare Pages (leveraging Cloudflare Registrar, Cloudflare Workers/Functions for forms, and Cloudflare R2/Assets for media).

As the service provider, I need a modular architecture where I can spin up a new client site in minutes by selecting a business category, swapping out a centralized configuration file, and dropping client images into a structured asset library—all without needing a traditional database.

2. Tech Stack & Hosting Architecture

Framework: Astro (Preferred for zero-JS-by-default static output, component islands, and content collections) OR Next.js (Static Export output: 'export'). Agent: Please use Astro with Tailwind CSS for maximum performance and clean static HTML/CSS generation.

Hosting & Edge: Cloudflare Pages.

Form Handling (Serverless): Cloudflare Pages Functions (/functions/api/contact.ts) integrated with Resend, Mailchannels, or Turnstile (CAPTCHA) so contact forms work without a backend database.

Data Management: Local JSON/YAML/Markdown files (No SQL/NoSQL database). Business details, menus, services, and hours must be driven by a single site.config.json (or .ts) file per client.

Asset Management: Structured local /public/assets/ directory (easily swappable or extendable to Cloudflare R2 later).

3. Target Business Categories & Specific Features

The system must include a base core layout and 7 distinct, pre-configured business category templates. Each category must have its own theme preset (colors/typography) and specialized feature modules:

Restaurant & Cafe

Key Features: Interactive digital menu (categorized by Appetizers, Mains, Drinks, etc. via JSON), downloadable PDF menu button, dietary tags (Vegan, GF), opening hours widget, and table reservation/inquiry link.

Law Firm / Legal Services

Key Features: Practice areas breakdown, attorney profile cards (credentials, bar admissions), trust badges/case results summary, and a confidential consultation request form.

Dental & Medical Clinic

Key Features: Treatments/services list, accepted insurance providers section, "Meet the Doctors" grid, emergency contact banner, and appointment request form.

Accountant & Financial Advisor

Key Features: Tax & bookkeeping service tiers, downloadable tax-prep checklists (PDF), client trust indicators, and consultation booking form.

Marketing & Creative Agency

Key Features: Filterable portfolio/case study grid, client logo marquee, service packages, and lead-generation project inquiry form.

Small Retail / Local Boutique

Key Features: Product showcase gallery (static catalog without complex cart/checkout), store location map embed, seasonal lookbook, and "Inquire to Hold" or store hours display.

Consulting Firm (B2B/Management)

Key Features: Methodology/process timeline, industry verticals served, whitepaper/resource download section, and executive inquiry form.

4. Directory & Extendable Resource Structure

Please scaffold the repository so that adding new templates, swapping client data, and managing media libraries is completely standardized:

/
├── functions/                  # Cloudflare Pages Functions
│   └── api/
│       └── contact.ts          # Serverless form handler + Cloudflare Turnstile verification
├── public/
│   ├── assets/
│   │   ├── shared/             # Common icons, placeholders, badges
│   │   └── library/            # Categorized stock/client image library
│   │       ├── restaurant/     # hero.jpg, dish-1.jpg, interior.jpg, menu.pdf
│   │       ├── lawyer/
│   │       ├── dentist/
│   │       ├── accountant/
│   │       ├── marketing/
│   │       ├── retail/
│   │       └── consulting/
├── src/
│   ├── config/                 # Client-specific configuration files
│   │   ├── active-client.ts    # Exports the currently active business config
│   │   └── presets/            # Default configs for all 7 categories
│   ├── components/
│   │   ├── common/             # Navbar, Footer, Hero, ContactForm, MapEmbed, SEOHead
│   │   └── modules/            # Category-specific widgets
│   │       ├── MenuDisplay.tsx # Interactive menu + PDF download (Restaurant)
│   │       ├── TeamGrid.tsx    # Doctors/Lawyers/Consultants profiles
│   │       ├── Portfolio.tsx   # Filterable gallery (Marketing/Retail)
│   │       └── ServiceList.tsx # Structured services/pricing
│   ├── layouts/
│   │   └── BaseLayout.astro    # Dynamic CSS variables for client brand colors & fonts
│   └── pages/
│       ├── index.astro         # Dynamically renders sections based on active-client config
│       ├── about.astro
│       ├── services.astro      # Or Menu/Portfolio depending on category
│       └── contact.astro
├── wrangler.toml               # Cloudflare Pages configuration
├── package.json
└── README.md                   # Instructions on how to onboard a new client


5. Core Functional Requirements

A. Single-Config Customization (active-client.ts)

Changing a client's entire website must only require editing one configuration file and replacing images in /public/assets/library/[category]/.

The config file must control:

Business Name, Tagline, Logo path, Phone, Email, Physical Address.

Theme Colors (primary, secondary, accent, background) injected via CSS variables.

Active Category (restaurant | lawyer | dentist | accountant | marketing | retail | consulting).

Navigation links & Call-To-Action (CTA) button text.

Category-specific data arrays (e.g., menuItems, practiceAreas, portfolioItems).

B. Serverless Contact Form (Cloudflare Integration)

Build a reusable <ContactForm /> component with fields: Name, Email, Phone, Service/Subject dropdown (populated dynamically from the config), Message, and a honeypot field for basic spam protection.

Create a Cloudflare Pages Function (functions/api/contact.ts) that validates the POST request, verifies an optional Cloudflare Turnstile token, and formats an email payload (ready to connect to Resend or Mailchannels API via environment variables).

C. SEO & Performance Standards

Target 99–100 Lighthouse score across Performance, Accessibility, Best Practices, and SEO.

Auto-generate JSON-LD LocalBusiness schema markup in <SEOHead /> using the address, phone, and opening hours from the client config.

Automatic image optimization and lazy loading.

6. Execution Plan for OpenCode

Please execute this project in the following phases:

Phase 1: Scaffold & Core Engine. Initialize the Astro + Tailwind project, set up wrangler.toml, create the BaseLayout with dynamic CSS theme variables, and build the SEOHead + ContactForm + Cloudflare Function.

Phase 2: Feature Modules. Build the modular components (MenuDisplay with PDF download, TeamGrid, Portfolio, ServiceList, HoursAndLocation).

Phase 3: Category Presets & Asset Structure. Create the 7 preset configuration files with realistic placeholder copy and populate the /public/assets/library/ folder structure with placeholder images/SVGs so every category renders cleanly out of the box.

Phase 4: Documentation. Write a clear ONBOARDING.md guide explaining how to clone a preset, sw