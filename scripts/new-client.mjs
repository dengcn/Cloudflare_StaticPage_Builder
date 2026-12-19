/**
 * Scaffold a new client from one of the demo presets.
 *
 *   npm run new-client -- acme-dental --from dentist
 *   npm run new-client -- acme-dental --from dentist --name "Acme Dental" --domain acmedental.com
 *   npm run new-client acme-dental dentist            # positional form, no `--` needed
 *
 * Creates:
 *   clients/acme-dental/site.config.ts   copy of the preset, ready to edit
 *   clients/acme-dental/assets/          copy of library/<preset>/ placeholders
 *   clients/acme-dental/client.json      preset, Cloudflare Pages project, domain
 *
 * Nothing else in the repository changes. Select it with
 * `npm run use-client acme-dental`.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  CLIENTS_DIR,
  LIBRARY_DIR,
  PRESETS_DIR,
  ROOT,
  SLUG_PATTERN,
  listPresets,
} from './lib/clients.mjs';

/* Arguments -------------------------------------------------------------- */

const positional = [];
const flags = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i += 1) {
  const arg = argv[i];
  if (arg.startsWith('--')) {
    const [key, inline] = arg.slice(2).split('=', 2);
    flags[key] = inline ?? argv[++i];
  } else {
    positional.push(arg);
  }
}

const slug = positional[0];
const preset = flags.from ?? positional[1];
const businessName = flags.name ?? positional[2];
const domain = flags.domain?.replace(/^https?:\/\//, '').replace(/\/+$/, '');

function usage(message) {
  if (message) console.error(`✗ ${message}\n`);
  console.error(
    'Usage: npm run new-client -- <slug> --from <preset> [--name "Business Name"] [--domain example.com]\n' +
      `Presets: ${listPresets().join(', ')}`,
  );
  process.exit(1);
}

if (!slug) usage('Missing client slug.');
if (!SLUG_PATTERN.test(slug)) {
  usage(`"${slug}" is not a valid slug: use lowercase letters, digits and dashes (max 58 chars).`);
}
if (slug.startsWith('demo-') || slug.startsWith('demo:')) usage('Slugs starting with "demo" are reserved.');
if (!preset) usage('Missing --from <preset>.');
if (!listPresets().includes(preset)) usage(`Unknown preset "${preset}".`);

const clientDir = path.join(CLIENTS_DIR, slug);
if (fs.existsSync(clientDir)) usage(`clients/${slug}/ already exists — pick another slug or edit it directly.`);

/* Config ----------------------------------------------------------------- */

let config = fs.readFileSync(path.join(PRESETS_DIR, `${preset}.ts`), 'utf8');
const presetName = config.match(/business:\s*{\s*name:\s*'([^']+)'/)?.[1];

config = config
  .replace("from '../types'", "from '../../src/config/types'")
  .replace(/export const \w+Preset: SiteConfig =/, 'const site: SiteConfig =')
  .replace(/\nexport default \w+Preset;\s*$/, '\n')
  // Drop the preset's own doc comment; the header below replaces it.
  .replace(/\n\/\*\*[\s\S]*?\*\/\n(?=const site)/, '\n');
config = `${config.trimEnd()}\n\nexport default site;\n`;

if (businessName && presetName) {
  const escaped = businessName.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  config = config.split(presetName).join(escaped);
}

if (domain) {
  config = config.replace(/(\n(\s*)seo:\s*{\n)/, `$1$2  siteUrl: 'https://${domain}',\n`);
}

const header = `/**
 * ${businessName ?? slug} — created from the "${preset}" preset on ${new Date().toLocaleDateString('en-CA')}.
 *
 * Work through this file top to bottom and replace every sample value:
 * business details, hours, theme, nav, SEO, form subjects, page sections and
 * the content arrays. Images live in ./assets/ and are referenced as
 * /assets/site/<file>. \`npm run validate:presets\` warns about leftovers.
 */
`;
config = config.replace(/^(import [^\n]+\n)/, `$1\n${header}`);

/* Write ------------------------------------------------------------------ */

fs.mkdirSync(clientDir, { recursive: true });
fs.writeFileSync(path.join(clientDir, 'site.config.ts'), config);
fs.cpSync(path.join(LIBRARY_DIR, preset), path.join(clientDir, 'assets'), { recursive: true });
fs.writeFileSync(
  path.join(clientDir, 'client.json'),
  `${JSON.stringify(
    {
      name: businessName ?? slug,
      preset,
      pagesProject: slug,
      ...(domain ? { domain } : {}),
      createdAt: new Date().toLocaleDateString('en-CA'),
    },
    null,
    2,
  )}\n`,
);

const rel = path.relative(ROOT, clientDir);
console.log(`✓ Created ${rel}/ from the "${preset}" preset

  ${rel}/site.config.ts   edit every value
  ${rel}/assets/          replace placeholders (keep names, or update paths)
  ${rel}/client.json      Cloudflare Pages project: ${slug}${domain ? `, domain: ${domain}` : ''}

Next:
  npm run use-client ${slug}
  npm run dev
`);
