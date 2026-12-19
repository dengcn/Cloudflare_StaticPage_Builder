/**
 * Generates the placeholder asset library in /library/<category>/ (copied to /public/assets/site/ by use-client).
 *
 * These files exist so every category renders cleanly out of the box. Replace
 * them with real client photography (same file names) and nothing else changes.
 *
 *   node scripts/generate-placeholder-assets.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const LIBRARY = path.join(ROOT, 'library');

const categories = {
  restaurant: {
    name: 'Ember & Oak',
    primary: '#9a3412',
    accent: '#d97706',
    tint: '#f6ece0',
    ink: '#1c1917',
    glyph:
      'M48 22c9 10.6 14.4 17.6 14.4 26.6a14.4 14.4 0 1 1-28.8 0c0-4.4 1.8-8.2 4.7-12.4 1.3 4.1 3.5 6.6 6.6 7.7-1.1-7.2.9-14.7 3.1-21.9Z',
  },
  lawyer: {
    name: 'Whitmore & Hale',
    primary: '#1e3a5f',
    accent: '#b08d57',
    tint: '#f4f1ea',
    ink: '#121c2b',
    glyph:
      'M48 18v60M30 30h36M32 34 20 56h24L32 34Zm32 0L52 56h24L64 34ZM38 78h20',
  },
  dentist: {
    name: 'Northside Dental',
    primary: '#0f766e',
    accent: '#0ea5e9',
    tint: '#effaf8',
    ink: '#0b2b28',
    glyph:
      'M48 26c-7.6-8.4-22-8.4-26.2 5-4.2 14 5 24.5 5 39.3 0 11.4 7.6 19.4 12.7 14.4 3.8-3.8 3.8-12.3 8.5-12.3s4.7 8.5 8.5 12.3c5.1 5 12.7-3 12.7-14.4 0-14.8 9.2-25.3 5-39.3C70 17.6 55.6 17.6 48 26Z',
  },
  accountant: {
    name: 'Ledger & Co.',
    primary: '#14532d',
    accent: '#ca8a04',
    tint: '#f3f8f2',
    ink: '#0b2517',
    glyph: 'M24 76V44M40 76V24M56 76V54M72 76V34M18 80h60',
  },
  marketing: {
    name: 'Momentum Studio',
    primary: '#6d28d9',
    accent: '#db2777',
    tint: '#f7f3ff',
    ink: '#1b1233',
    glyph:
      'M48 16l6.6 17.8L72 40.4l-17.4 6.6L48 64.8 41.4 47 24 40.4l17.4-6.6L48 16Zm22 40 3.3 8.9 8.7 3.3-8.7 3.3L70 80l-3.3-8.5-8.7-3.3 8.7-3.3L70 56Z',
  },
  retail: {
    name: 'Fern & Field',
    primary: '#9d174d',
    accent: '#d97706',
    tint: '#fdf2f5',
    ink: '#2b0a16',
    glyph:
      'M64 36l14 14a4 4 0 0 1 0 5.6L58 75.6a4 4 0 0 1-5.6 0L38 61.2V36h13.2L64 36Z M47 47h.1',
  },
  consulting: {
    name: 'Northwind Advisory',
    primary: '#1e293b',
    accent: '#0891b2',
    tint: '#f1f5f9',
    ink: '#0b1220',
    glyph: 'M48 18a30 30 0 1 0 0 60 30 30 0 0 0 0-60Zm0 0v60M18 48h60M27 30c12 10 30 10 42 0M27 66c12-10 30-10 42 0',
  },
  veterinarian: {
    name: 'Cedar Creek Animal',
    primary: '#2f4b8a',
    accent: '#f4a340',
    tint: '#f4f6fb',
    ink: '#121a2b',
    glyph:
      'M23 40a6 6 0 1 0 12 0 6 6 0 1 0-12 0ZM35 26a6 6 0 1 0 12 0 6 6 0 1 0-12 0ZM49 26a6 6 0 1 0 12 0 6 6 0 1 0-12 0ZM61 40a6 6 0 1 0 12 0 6 6 0 1 0-12 0ZM48 50c-8 0-18 10-18 18 0 6 5 8 10 7 3-.6 5-2 8-2s5 1.4 8 2c5 1 10-1 10-7 0-8-10-18-18-18Z',
  },
};

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

const esc = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Deterministic pseudo-random sequence so regenerating is stable. */
function seeded(seed) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function gradient(id, from, to, diagonal = true) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="${diagonal ? 1 : 0}" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>`;
}

function logo(category, palette) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" role="img" aria-label="${esc(
    palette.name,
  )} logo placeholder">
  <rect width="96" height="96" rx="16" fill="${palette.primary}"/>
  <circle cx="48" cy="48" r="32" fill="none" stroke="${palette.accent}" stroke-width="2" stroke-opacity="0.55"/>
  <path d="${palette.glyph}" fill="none" stroke="${palette.accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;
}

function hero(category, palette) {
  const rand = seeded(category.length * 97);
  const blobs = Array.from({ length: 5 }, (_, index) => {
    const cx = 140 + index * 240 + rand() * 80;
    const cy = 260 + rand() * 380;
    const r = 90 + rand() * 120;
    return `<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="${r.toFixed(
      0,
    )}" fill="#ffffff" fill-opacity="${(0.05 + rand() * 0.05).toFixed(3)}"/>`;
  }).join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="Hero image placeholder for ${esc(
    palette.name,
  )}">
  <defs>${gradient('bg', palette.primary, palette.accent)}</defs>
  <rect width="1200" height="900" fill="url(#bg)"/>
  ${blobs}
  <g fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="3">
    <rect x="360" y="300" width="480" height="330" rx="18"/>
    <circle cx="470" cy="410" r="34"/>
    <path d="M400 590l110-120 90 92 70-58 120 116"/>
  </g>
  <text x="600" y="742" font-family="Georgia, 'Times New Roman', serif" font-size="42" fill="#ffffff" fill-opacity="0.92" text-anchor="middle">${esc(
    palette.name,
  )}</text>
  <text x="600" y="786" font-family="system-ui, sans-serif" font-size="22" fill="#ffffff" fill-opacity="0.66" text-anchor="middle">Hero image placeholder · 1200 × 900</text>
</svg>
`;
}

function about(category, palette) {
  const rand = seeded(category.length * 31 + 7);
  const panels = Array.from({ length: 3 }, (_, index) => {
    const x = 120 + index * 330;
    const h = 200 + rand() * 120;
    return `<rect x="${x}" y="${640 - h}" width="250" height="${h.toFixed(
      0,
    )}" rx="10" fill="${palette.primary}" fill-opacity="${(0.06 + index * 0.03).toFixed(2)}"/>`;
  }).join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="About image placeholder for ${esc(
    palette.name,
  )}">
  <rect width="1200" height="900" fill="${palette.tint}"/>
  ${panels}
  <g fill="none" stroke="${palette.primary}" stroke-opacity="0.28" stroke-width="3">
    <circle cx="600" cy="300" r="150"/>
    <path d="M450 300h300M600 150v300"/>
  </g>
  <text x="600" y="800" font-family="system-ui, sans-serif" font-size="26" fill="${palette.primary}" fill-opacity="0.6" text-anchor="middle">About image placeholder · 1200 × 900</text>
</svg>
`;
}

function portrait(category, palette, index) {
  const shades = ['0.22', '0.16', '0.28'];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" role="img" aria-label="Team portrait placeholder ${index}">
  <rect width="800" height="1000" fill="${palette.tint}"/>
  <circle cx="400" cy="380" r="150" fill="${palette.primary}" fill-opacity="${shades[(index - 1) % 3]}"/>
  <path d="M150 1000c0-146 112-264 250-264s250 118 250 264z" fill="${palette.primary}" fill-opacity="${shades[(index - 1) % 3]}"/>
  <circle cx="400" cy="380" r="150" fill="none" stroke="${palette.accent}" stroke-opacity="0.5" stroke-width="3"/>
  <text x="400" y="920" font-family="system-ui, sans-serif" font-size="26" fill="${palette.ink}" fill-opacity="0.45" text-anchor="middle">Portrait placeholder ${index}</text>
</svg>
`;
}

function work(category, palette, index) {
  const rand = seeded(category.length * 13 + index * 71);
  const rotate = -10 + rand() * 20;
  const p = palette.primary;
  const a = palette.accent;

  const compositions = [
    // Framed card
    `<g transform="rotate(${rotate.toFixed(1)} 600 450)">
      <rect x="330" y="250" width="540" height="400" rx="20" fill="${p}" fill-opacity="0.13"/>
      <circle cx="470" cy="360" r="46" fill="${a}" fill-opacity="0.6"/>
      <rect x="420" y="450" width="360" height="18" rx="9" fill="${p}" fill-opacity="0.38"/>
      <rect x="420" y="492" width="250" height="18" rx="9" fill="${p}" fill-opacity="0.22"/>
    </g>`,
    // Stacked bars
    `<g>
      <rect x="250" y="290" width="700" height="70" rx="35" fill="${p}" fill-opacity="0.15"/>
      <rect x="250" y="390" width="520" height="70" rx="35" fill="${p}" fill-opacity="0.22"/>
      <rect x="250" y="490" width="620" height="70" rx="35" fill="${a}" fill-opacity="0.4"/>
      <circle cx="880" cy="330" r="70" fill="none" stroke="${p}" stroke-opacity="0.3" stroke-width="14"/>
    </g>`,
    // Tile grid
    `<g>
      <rect x="280" y="240" width="300" height="220" rx="18" fill="${p}" fill-opacity="0.14"/>
      <rect x="610" y="240" width="300" height="220" rx="18" fill="${a}" fill-opacity="0.3"/>
      <rect x="280" y="485" width="300" height="220" rx="18" fill="${a}" fill-opacity="0.22"/>
      <rect x="610" y="485" width="300" height="220" rx="18" fill="${p}" fill-opacity="0.2"/>
    </g>`,
    // Rings and diagonals
    `<g fill="none" stroke-linecap="round">
      <circle cx="600" cy="430" r="170" stroke="${p}" stroke-opacity="0.2" stroke-width="26"/>
      <circle cx="600" cy="430" r="95" stroke="${a}" stroke-opacity="0.55" stroke-width="20"/>
      <path d="M230 640l180-180M970 640L790 460" stroke="${p}" stroke-opacity="0.18" stroke-width="22"/>
    </g>`,
  ];

  const body = compositions[(index - 1) % compositions.length];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="Sample image placeholder ${index}">
  <defs>${gradient(`w${index}`, palette.tint, '#ffffff', false)}</defs>
  <rect width="1200" height="900" fill="url(#w${index})"/>
  ${body}
  <text x="600" y="800" font-family="system-ui, sans-serif" font-size="26" fill="${palette.ink}" fill-opacity="0.4" text-anchor="middle">Sample image ${index} · 1200 × 900</text>
</svg>
`;
}

function og(palette, tagline) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" role="img" aria-label="Social share image placeholder">
  <defs>${gradient('og', palette.ink, palette.primary)}</defs>
  <rect width="1200" height="630" fill="url(#og)"/>
  <path d="${palette.glyph}" transform="translate(120 90) scale(1.5)" fill="none" stroke="${palette.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.85"/>
  <text x="600" y="420" font-family="Georgia, 'Times New Roman', serif" font-size="62" fill="#ffffff" text-anchor="middle">${esc(
    palette.name,
  )}</text>
  <text x="600" y="482" font-family="system-ui, sans-serif" font-size="26" fill="#ffffff" fill-opacity="0.72" text-anchor="middle">${esc(
    tagline,
  )}</text>
</svg>
`;
}

/* -------------------------------------------------------------------------- */
/*  Minimal, valid single-page PDFs                                           */
/* -------------------------------------------------------------------------- */

function pdf(lines) {
  const escape = (value) => value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  const content = lines
    .map(({ text, size = 12, bold = false, y }) => {
      const font = bold ? 'F2' : 'F1';
      return `BT /${font} ${size} Tf 60 ${y} Td (${escape(text)}) Tj ET`;
    })
    .join('\n');

  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>',
    `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  ];

  let body = '';
  const offsets = [];
  const header = '%PDF-1.4\n';
  const base = Buffer.byteLength(header);

  objects.forEach((object, index) => {
    offsets.push(base + Buffer.byteLength(body));
    body += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefStart = base + Buffer.byteLength(body);
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    xref += `${String(offset).padStart(10, '0')} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return Buffer.from(`${header}${body}${xref}${trailer}`, 'latin1');
}

/* -------------------------------------------------------------------------- */
/*  Per-category documents                                                    */
/* -------------------------------------------------------------------------- */

function documents(category, palette) {
  const docs = {};

  if (category === 'restaurant') {
    docs['menu.pdf'] = pdf([
      { text: palette.name, size: 26, bold: true, y: 762 },
      { text: 'Sample menu - replace this PDF with the real one.', size: 12, y: 730 },
      { text: 'Small plates', size: 16, bold: true, y: 686 },
      { text: 'Ember-roasted carrots  -  whipped ricotta, pistachio ....... 14', y: 660 },
      { text: 'Wood-fired sourdough  -  cultured butter, smoked salt ....... 9', y: 640 },
      { text: 'Charred octopus  -  romesco, fingerling potato .............. 19', y: 620 },
      { text: 'Mains', size: 16, bold: true, y: 576 },
      { text: 'Wood-fired half chicken  -  salsa verde, potatoes .......... 32', y: 550 },
      { text: 'Handmade cavatelli  -  fennel sausage, bitter greens ...... 26', y: 530 },
      { text: 'Cedar-plank salmon  -  peas, wild rice, lemon butter ...... 34', y: 510 },
      { text: 'Desserts', size: 16, bold: true, y: 466 },
      { text: 'Burnt honey panna cotta  -  poached pear, hazelnut ........ 11', y: 440 },
      { text: 'Dark chocolate tart  -  olive oil, sea salt ............... 12', y: 420 },
      { text: 'Prices and dishes are examples only.', size: 10, y: 110 },
    ]);
  }

  if (category === 'accountant') {
    docs['tax-preparation-checklist.pdf'] = pdf([
      { text: 'Tax preparation checklist', size: 22, bold: true, y: 762 },
      { text: palette.name, size: 12, y: 736 },
      { text: 'What to gather before our first appointment', size: 13, bold: true, y: 690 },
      { text: '[ ] Photo ID and Social Security numbers for all filers', y: 660 },
      { text: '[ ] Prior-year tax return (federal and state)', y: 640 },
      { text: '[ ] W-2s, 1099s, K-1s and other income statements', y: 620 },
      { text: '[ ] Mortgage interest and property tax statements', y: 600 },
      { text: '[ ] Records of deductible expenses (charity, medical, education)', y: 580 },
      { text: '[ ] Business income/expense summary if self-employed', y: 560 },
      { text: '[ ] Estimated tax payments already made', y: 540 },
      { text: '[ ] Bank details for direct deposit or payment', y: 520 },
      { text: 'Sample document - replace with the client real checklist.', size: 10, y: 110 },
    ]);

    docs['bookkeeping-services.pdf'] = pdf([
      { text: 'Monthly bookkeeping overview', size: 22, bold: true, y: 762 },
      { text: palette.name, size: 12, y: 736 },
      { text: 'What is included every month', size: 13, bold: true, y: 690 },
      { text: '- Bank and credit card reconciliation', y: 660 },
      { text: '- Accounts payable and receivable tracking', y: 640 },
      { text: '- Payroll journal entries and reconciliations', y: 620 },
      { text: '- Sales tax tracking and filing reminders', y: 600 },
      { text: '- Monthly profit and loss, balance sheet, cash flow', y: 580 },
      { text: 'Sample document - replace with the client real overview.', size: 10, y: 110 },
    ]);
  }

  if (category === 'consulting') {
    docs['whitepaper-operational-resilience.pdf'] = pdf([
      { text: 'Operational resilience in mid-market firms', size: 20, bold: true, y: 762 },
      { text: palette.name, size: 12, y: 736 },
      { text: 'Executive summary', size: 13, bold: true, y: 690 },
      { text: 'Firms that map their critical processes before a disruption', y: 664 },
      { text: 'recover three times faster than those that do not. This paper', y: 646 },
      { text: 'outlines a ninety-day approach to building that map.', y: 628 },
      { text: 'Inside', size: 13, bold: true, y: 590 },
      { text: '1. Where operational risk actually sits', y: 564 },
      { text: '2. A ninety-day readiness sprint', y: 544 },
      { text: '3. Measuring what matters', y: 524 },
      { text: 'Sample whitepaper - replace with the real document.', size: 10, y: 110 },
    ]);

    docs['whitepaper-pricing-strategy.pdf'] = pdf([
      { text: 'Pricing strategy for B2B services', size: 20, bold: true, y: 762 },
      { text: palette.name, size: 12, y: 736 },
      { text: 'Executive summary', size: 13, bold: true, y: 690 },
      { text: 'Most B2B pricing problems are positioning problems wearing a', y: 664 },
      { text: 'spreadsheet. We break down how to price on outcomes without', y: 646 },
      { text: 'losing the deals that pay the bills.', y: 628 },
      { text: 'Inside', size: 13, bold: true, y: 590 },
      { text: '1. The three pricing models that work', y: 564 },
      { text: '2. Packaging without discounting', y: 544 },
      { text: '3. Handling procurement', y: 524 },
      { text: 'Sample whitepaper - replace with the real document.', size: 10, y: 110 },
    ]);
  }

  if (category === 'veterinarian') {
    docs['new-client-pet-form.pdf'] = pdf([
      { text: 'New client & pet history', size: 22, bold: true, y: 762 },
      { text: palette.name, size: 12, y: 736 },
      { text: 'Please complete before your first visit', size: 13, bold: true, y: 690 },
      { text: 'Owner name: ________________________________', y: 660 },
      { text: 'Phone: ____________________  Email: ____________________', y: 636 },
      { text: 'Pet name: ______________  Species/breed: ______________', y: 612 },
      { text: 'Age: ______  Sex: ______  Spayed/neutered: [ ] Yes  [ ] No', y: 588 },
      { text: 'Last vaccines & previous clinic: ______________________', y: 564 },
      { text: 'Current meds / allergies: ______________________', y: 540 },
      { text: 'Pet insurer & policy #: ______________________', y: 516 },
      { text: 'Sample form - replace with the client real intake PDF.', size: 10, y: 110 },
    ]);
  }

  if (category === 'retail') {
    docs['lookbook-spring.pdf'] = pdf([
      { text: 'Spring lookbook', size: 24, bold: true, y: 762 },
      { text: palette.name, size: 12, y: 736 },
      { text: 'The Edit', size: 15, bold: true, y: 690 },
      { text: 'Soft tailoring, washed linen and one very good straw hat.', y: 664 },
      { text: 'Look 01  -  Linen overshirt, wide-leg trouser, canvas tote', y: 630 },
      { text: 'Look 02  -  Poplin shirt, pleated skirt, leather sandal', y: 606 },
      { text: 'Look 03  -  Knit tank, cropped denim, woven belt', y: 582 },
      { text: 'Look 04  -  Cotton dress, straw hat, market basket', y: 558 },
      { text: 'Sample lookbook - replace with the real seasonal PDF.', size: 10, y: 110 },
    ]);
  }

  if (category === 'lawyer') {
    docs['consultation-guide.pdf'] = pdf([
      { text: 'Preparing for your consultation', size: 22, bold: true, y: 762 },
      { text: palette.name, size: 12, y: 736 },
      { text: 'What to bring', size: 13, bold: true, y: 690 },
      { text: '- Any contracts, letters or court documents you have received', y: 664 },
      { text: '- A short timeline of events, with dates where possible', y: 644 },
      { text: '- Names and contact details of other parties involved', y: 624 },
      { text: '- Your goals: what a good outcome looks like to you', y: 604 },
      { text: 'What to expect', size: 13, bold: true, y: 566 },
      { text: 'The first meeting is a confidential conversation, not a commitment.', y: 540 },
      { text: 'We will explain your options, likely timelines and fee structure.', y: 520 },
      { text: 'Sample document - replace with the client real guide.', size: 10, y: 110 },
    ]);
  }

  if (category === 'dentist') {
    docs['new-patient-forms.pdf'] = pdf([
      { text: 'New patient information', size: 22, bold: true, y: 762 },
      { text: palette.name, size: 12, y: 736 },
      { text: 'Please complete before your first visit', size: 13, bold: true, y: 690 },
      { text: 'Name: __________________________________________________', y: 660 },
      { text: 'Date of birth: ____________   Phone: ____________________', y: 636 },
      { text: 'Insurance provider: _____________________________________', y: 612 },
      { text: 'Member ID: _____________________________________________', y: 588 },
      { text: 'Last dental visit: ____________   Allergies: ___________', y: 564 },
      { text: 'Anything we should know? _______________________________', y: 540 },
      { text: 'Sample form - replace with the client real intake PDF.', size: 10, y: 110 },
    ]);
  }

  if (category === 'marketing') {
    docs['capabilities-deck.pdf'] = pdf([
      { text: 'Capabilities overview', size: 22, bold: true, y: 762 },
      { text: palette.name, size: 12, y: 736 },
      { text: 'Brand, digital and campaign work for growing teams', size: 13, y: 700 },
      { text: 'Brand strategy and identity', y: 664 },
      { text: 'Website design and build', y: 644 },
      { text: 'Content and campaign production', y: 624 },
      { text: 'Paid media and measurement', y: 604 },
      { text: 'Sample deck - replace with the real capabilities PDF.', size: 10, y: 110 },
    ]);
  }

  return docs;
}

/* -------------------------------------------------------------------------- */
/*  Write everything                                                          */
/* -------------------------------------------------------------------------- */

let written = 0;

for (const [category, palette] of Object.entries(categories)) {
  const dir = path.join(LIBRARY, category);
  fs.mkdirSync(dir, { recursive: true });

  const files = {
    'logo.svg': logo(category, palette),
    'hero.svg': hero(category, palette),
    'about.svg': about(category, palette),
    'og.svg': og(palette, `${category} · placeholder share card`),
    'team-1.svg': portrait(category, palette, 1),
    'team-2.svg': portrait(category, palette, 2),
    'team-3.svg': portrait(category, palette, 3),
    'work-1.svg': work(category, palette, 1),
    'work-2.svg': work(category, palette, 2),
    'work-3.svg': work(category, palette, 3),
    'work-4.svg': work(category, palette, 4),
    ...documents(category, palette),
  };

  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, name), content);
    written += 1;
  }

  const existing = fs.readdirSync(dir).filter((name) => !(name in files));
  for (const stale of existing) {
    fs.rmSync(path.join(dir, stale));
  }

  console.log(`${category.padEnd(12)} ${Object.keys(files).length} files`);
}

console.log(`\n${written} placeholder assets written to library/`);