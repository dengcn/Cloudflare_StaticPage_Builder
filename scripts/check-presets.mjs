/**
 * Structural validation for every category preset.
 *
 *   node scripts/check-presets.mjs
 *
 * Checks that each preset is complete, that every section type is renderable,
 * that no page has duplicate anchors, and that all referenced local assets
 * actually exist in /public.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const PUBLIC = path.join(ROOT, 'public');

const SECTION_TYPES = new Set([
  'hero', 'about', 'services', 'menu', 'team', 'portfolio', 'pricing', 'resources',
  'process', 'stats', 'testimonials', 'logos', 'insurance', 'industries', 'faq',
  'hours', 'map', 'cta', 'contact',
]);

const bundlePath = path.join(ROOT, 'node_modules', '.cache-presets.mjs');

await build({
  entryPoints: [path.join(ROOT, 'src', 'config', 'presets', 'index.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'es2022',
  outfile: bundlePath,
  logLevel: 'silent',
});

const { presets } = await import(pathToFileURL(bundlePath).href);

let failures = 0;
const fail = (category, message) => {
  console.log(`  ✗ [${category}] ${message}`);
  failures += 1;
};

for (const [category, config] of Object.entries(presets)) {
  console.log(`\n${category} — ${config.business.name}`);

  if (config.category !== category) fail(category, `config.category is "${config.category}"`);

  /* Required top-level content ------------------------------------------- */
  for (const field of ['name', 'tagline', 'description', 'phone', 'email']) {
    if (!config.business[field]) fail(category, `business.${field} is missing`);
  }
  for (const field of ['street', 'city', 'region', 'postalCode', 'country']) {
    if (!config.business.address[field]) fail(category, `business.address.${field} is missing`);
  }
  for (const field of ['primary', 'secondary', 'accent', 'background', 'foreground']) {
    if (!config.theme[field]) fail(category, `theme.${field} is missing`);
  }
  if (!config.theme.headingFont || !config.theme.bodyFont) fail(category, 'theme fonts missing');
  if (!config.nav.length) fail(category, 'nav is empty');
  if (!config.cta?.label || !config.cta?.href) fail(category, 'cta missing');
  if (!config.forms?.subjects?.length) fail(category, 'forms.subjects is empty');

  /* Pages & sections ------------------------------------------------------ */
  const pages = {
    home: config.home,
    about: config.about,
    services: config.servicesPage,
    contact: config.contactPage,
  };

  for (const [pageName, page] of Object.entries(pages)) {
    if (!page?.title) fail(category, `${pageName} page has no title`);
    if (!page?.description) fail(category, `${pageName} page has no description`);
    if (!Array.isArray(page?.sections) || page.sections.length === 0) {
      fail(category, `${pageName} page has no sections`);
      continue;
    }

    const ids = new Set();
    for (const section of page.sections) {
      if (!SECTION_TYPES.has(section.type)) {
        fail(category, `${pageName}: unknown section type "${section.type}"`);
      }
      const id = section.id ?? section.type;
      if (ids.has(id)) fail(category, `${pageName}: duplicate section id "${id}"`);
      ids.add(id);
    }

    if (pageName === 'home') {
      const types = page.sections.map((s) => s.type);
      if (!types.includes('hero')) fail(category, 'home page has no hero');
      if (!types.includes('contact') && !types.includes('cta')) {
        fail(category, 'home page has no closing CTA');
      }
    }

    // Every module reads its data from the top-level arrays; make sure the
    // arrays it depends on actually exist.
    const requiredData = {
      menu: 'menu',
      services: 'services',
      team: 'team',
      portfolio: 'portfolio',
      pricing: 'pricing',
      resources: 'resources',
      process: 'process',
      'stats': 'stats',
      testimonials: 'testimonials',
      logos: 'logos',
      insurance: 'insurance',
      industries: 'industries',
      faq: 'faqs',
    };
    for (const section of page.sections) {
      const source = requiredData[section.type];
      if (!source) continue;
      const value = config[source];
      const empty = Array.isArray(value) ? value.length === 0 : !value;
      const inlineKey = {
        faq: 'faqs',
        resources: 'resources',
        insurance: 'insurance',
        logos: 'logos',
        stats: 'stats',
        testimonials: 'testimonials',
      }[section.type];
      const hasInline = inlineKey && Array.isArray(section[inlineKey]) && section[inlineKey].length > 0;
      if (empty && !hasInline) {
        fail(category, `${pageName}: "${section.type}" section has no ${source} data`);
      }
    }
  }

  /* Assets ---------------------------------------------------------------- */
  const referenced = new Set();
  const collect = (value) => {
    if (typeof value === 'string') {
      if (value.startsWith('/assets/')) referenced.add(value);
      return;
    }
    if (Array.isArray(value)) return value.forEach(collect);
    if (value && typeof value === 'object') Object.values(value).forEach(collect);
  };
  collect(config);

  for (const asset of referenced) {
    const filePath = path.join(PUBLIC, asset.replace(/^\//, ''));
    if (!fs.existsSync(filePath)) fail(category, `missing asset ${asset}`);
  }

  if (!failures) console.log(`  ✓ ${referenced.size} assets referenced, all present`);
}

fs.rmSync(bundlePath, { force: true });

console.log(
  failures === 0
    ? '\nAll presets valid.\n'
    : `\n${failures} problem(s) found.\n`,
);
process.exitCode = failures === 0 ? 0 : 1;