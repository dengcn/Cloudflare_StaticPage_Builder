/**
 * Structural validation for every demo preset and every client.
 *
 *   node scripts/check-presets.mjs
 *
 * Checks that each config is complete, that every section type is renderable,
 * that no page has duplicate anchors, and that all referenced local assets
 * exist: /assets/site/* in the target's own asset folder (library/<preset>/ or
 * clients/<slug>/assets/), anything else under /public. For clients it also
 * warns about sample content copied from the preset that was never replaced.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import {
  ROOT,
  SITE_ASSET_PREFIX,
  listClients,
  listPresets,
  resolveTarget,
} from './lib/clients.mjs';

const PUBLIC = path.join(ROOT, 'public');

const SECTION_TYPES = new Set([
  'hero', 'about', 'services', 'menu', 'team', 'portfolio', 'pricing', 'resources',
  'process', 'stats', 'testimonials', 'logos', 'insurance', 'industries', 'faq',
  'hours', 'map', 'cta', 'contact',
]);

const cacheDir = path.join(ROOT, 'node_modules', '.cache-validate');
fs.mkdirSync(cacheDir, { recursive: true });
const entryPath = path.join(cacheDir, 'entry.ts');
const bundlePath = path.join(cacheDir, 'bundle.mjs');

const targets = [
  ...listPresets().map((preset) => resolveTarget(`demo:${preset}`)),
  ...listClients().map((slug) => resolveTarget(slug)),
];

const importOf = (file) =>
  JSON.stringify(path.relative(cacheDir, file).split(path.sep).join('/'));

fs.writeFileSync(
  entryPath,
  [
    `export { presets } from ${importOf(path.join(ROOT, 'src', 'config', 'presets', 'index.ts'))};`,
    ...listClients().map(
      (slug, i) => `import client${i} from ${importOf(resolveTarget(slug).configFile)};`,
    ),
    `export const clients = { ${listClients()
      .map((slug, i) => `${JSON.stringify(slug)}: client${i}`)
      .join(', ')} };`,
  ].join('\n'),
);

await build({
  entryPoints: [entryPath],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'es2022',
  outfile: bundlePath,
  logLevel: 'error',
});

const { presets, clients } = await import(pathToFileURL(bundlePath).href);
let failures = 0;
const fail = (category, message) => {
  console.log(`  ✗ [${category}] ${message}`);
  failures += 1;
};

let warnings = 0;
const warn = (category, message) => {
  console.log(`  ! [${category}] ${message}`);
  warnings += 1;
};

for (const target of targets) {
  const config = target.kind === 'demo' ? presets[target.preset] : clients[target.name];
  const category = target.name;
  const failuresBefore = failures;
  console.log(`\n${category} — ${config.business.name}`);

  if (target.kind === 'demo' && config.category !== target.preset) {
    fail(category, `config.category is "${config.category}"`);
  }
  if (target.kind === 'client' && target.preset && config.category !== target.preset) {
    // Allowed (a client can switch category), but worth knowing.
    console.log(`  · category "${config.category}" differs from source preset "${target.preset}"`);
  }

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
    const filePath = asset.startsWith(SITE_ASSET_PREFIX)
      ? path.join(target.assetsDir, asset.slice(SITE_ASSET_PREFIX.length))
      : path.join(PUBLIC, asset.replace(/^\//, ''));
    if (!fs.existsSync(filePath)) {
      fail(category, `missing asset ${asset} (looked in ${path.relative(ROOT, filePath)})`);
    }
  }

  if (failures === failuresBefore) console.log(`  ✓ ${referenced.size} assets referenced, all present`);

  /* Launch readiness (clients only): sample content left from the preset -- */
  if (target.kind === 'client') {
    const source = presets[target.preset ?? config.category];
    if (source) {
      const same = (label, a, b) => {
        if (a && a === b) warn(category, `${label} is still the sample value "${a}"`);
      };
      same('business.name', config.business.name, source.business.name);
      same('business.phone', config.business.phone, source.business.phone);
      same('business.email', config.business.email, source.business.email);
      same('business.address.street', config.business.address.street, source.business.address.street);
    }
    if (config.footerNote) warn(category, 'footerNote is set (demo disclaimer?) — remove before launch');
    if (!config.seo.siteUrl && !target.meta.domain) warn(category, 'no seo.siteUrl or client.json domain');
    if (config.seo.ogImage?.endsWith('.svg')) warn(category, 'seo.ogImage is SVG — social sites need PNG/JPG');
  }
}

fs.rmSync(cacheDir, { recursive: true, force: true });

console.log(
  failures === 0
    ? `\nAll ${targets.length} configs valid${warnings ? ` (${warnings} launch warning(s) above)` : ''}.\n`
    : `\n${failures} problem(s) found.\n`,
);
process.exitCode = failures === 0 ? 0 : 1;