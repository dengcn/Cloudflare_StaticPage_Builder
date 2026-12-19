/**
 * Shared helpers for the multi-client scripts (use-client, new-client,
 * check-presets, deploy).
 *
 * A "target" is what gets built:
 *   - a client:  `acme-dental`      → clients/acme-dental/
 *   - a demo:    `demo:dentist`     → src/config/presets/dentist.ts + library/dentist/
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

export const ROOT = path.resolve(HERE, '..', '..');
export const CLIENTS_DIR = path.join(ROOT, 'clients');
export const LIBRARY_DIR = path.join(ROOT, 'library');
export const PRESETS_DIR = path.join(ROOT, 'src', 'config', 'presets');
export const GENERATED_DIR = path.join(ROOT, 'src', 'config', 'generated');
export const SELECTION_FILE = path.join(GENERATED_DIR, 'selection.json');
export const SITE_ASSETS_DIR = path.join(ROOT, 'public', 'assets', 'site');

/** Public URL prefix under which the active site's own assets are served. */
export const SITE_ASSET_PREFIX = '/assets/site/';

export const DEFAULT_TARGET = 'demo:restaurant';

export const SLUG_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,56}[a-z0-9])?$/;

export function listPresets() {
  return fs
    .readdirSync(PRESETS_DIR)
    .filter((file) => file.endsWith('.ts') && file !== 'index.ts')
    .map((file) => file.replace(/\.ts$/, ''))
    .sort();
}

export function listClients() {
  if (!fs.existsSync(CLIENTS_DIR)) return [];
  return fs
    .readdirSync(CLIENTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => fs.existsSync(path.join(CLIENTS_DIR, name, 'site.config.ts')))
    .sort();
}

/** Turn a target name into everything the scripts need to know about it. */
export function resolveTarget(name) {
  if (name.startsWith('demo:')) {
    const preset = name.slice('demo:'.length);
    if (!listPresets().includes(preset)) {
      throw new Error(`Unknown demo preset "${preset}". Available: ${listPresets().join(', ')}`);
    }
    return {
      name,
      kind: 'demo',
      preset,
      configFile: path.join(PRESETS_DIR, `${preset}.ts`),
      assetsDir: path.join(LIBRARY_DIR, preset),
      meta: { preset, pagesProject: `demo-${preset}` },
    };
  }

  const dir = path.join(CLIENTS_DIR, name);
  if (!fs.existsSync(path.join(dir, 'site.config.ts'))) {
    throw new Error(`Unknown client "${name}". ${describeTargets()}`);
  }
  const metaFile = path.join(dir, 'client.json');
  const meta = fs.existsSync(metaFile) ? JSON.parse(fs.readFileSync(metaFile, 'utf8')) : {};
  return {
    name,
    kind: 'client',
    preset: meta.preset,
    configFile: path.join(dir, 'site.config.ts'),
    assetsDir: path.join(dir, 'assets'),
    meta: { pagesProject: name, ...meta },
  };
}

export function describeTargets() {
  const clients = listClients();
  const demos = listPresets().map((preset) => `demo:${preset}`);
  return [
    `Clients: ${clients.length ? clients.join(', ') : '(none yet — npm run new-client)'}`,
    `Demos:   ${demos.join(', ')}`,
  ].join('\n');
}

export function readSelection() {
  try {
    return JSON.parse(fs.readFileSync(SELECTION_FILE, 'utf8')).target ?? null;
  } catch {
    return null;
  }
}

/** Copy a directory tree, replacing whatever was at `to`. */
export function replaceDir(from, to) {
  fs.rmSync(to, { recursive: true, force: true });
  fs.mkdirSync(to, { recursive: true });
  if (fs.existsSync(from)) fs.cpSync(from, to, { recursive: true });
}
