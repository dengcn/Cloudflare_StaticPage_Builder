import type { SiteConfig } from './types';
import { presets } from './presets';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ACTIVE CLIENT
 * ─────────────────────────────────────────────────────────────────────────────
 *  This is the single file you edit to launch a client site.
 *
 *  1. Pick a preset below (or copy one from `./presets/` and edit it).
 *  2. Export it as `site`.
 *  3. Replace the images in `/public/assets/library/<category>/`.
 *
 *  Nothing else in the codebase needs to change.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// Switch category here:
export const site: SiteConfig = presets.restaurant;

export default site;