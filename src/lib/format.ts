import type { OpeningHours, PostalAddress } from '../config/types';

/* -------------------------------------------------------------------------- */
/*  Text & class helpers                                                      */
/* -------------------------------------------------------------------------- */

/** Join truthy class names. */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/** Escape a string for safe interpolation inside a JSON-LD script tag. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
}

/* -------------------------------------------------------------------------- */
/*  Contact helpers                                                           */
/* -------------------------------------------------------------------------- */

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function mailHref(email: string, subject?: string): string {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${email}${query}`;
}

export function addressLines(address: PostalAddress): string[] {
  return [
    address.street,
    `${address.city}, ${address.region} ${address.postalCode}`.trim(),
    address.country,
  ].filter(Boolean);
}

export function addressOneLine(address: PostalAddress): string {
  return addressLines(address).join(', ');
}

export function mapsHref(address: PostalAddress): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    addressOneLine(address),
  )}`;
}

/* -------------------------------------------------------------------------- */
/*  Hours helpers                                                             */
/* -------------------------------------------------------------------------- */

const DAY_ORDER = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const SHORT_DAY: Record<string, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

/** "Monday" -> "Mon"; unknown values pass through untouched. */
export function shortDay(day: string): string {
  return SHORT_DAY[day] ?? day;
}

/** Compact label for a group of days: ["Monday"…"Friday"] -> "Mon–Fri". */
export function daysLabel(days: string[]): string {
  const ordered = DAY_ORDER.filter((day) => days.includes(day));
  if (ordered.length === 0) return days.join(', ');
  if (ordered.length === 1) return shortDay(ordered[0]);

  const firstIndex = DAY_ORDER.indexOf(ordered[0]);
  const lastIndex = DAY_ORDER.indexOf(ordered[ordered.length - 1]);
  const isContiguous = lastIndex - firstIndex === ordered.length - 1;

  if (isContiguous && ordered.length > 2) {
    return `${shortDay(ordered[0])}–${shortDay(ordered[ordered.length - 1])}`;
  }
  return ordered.map(shortDay).join(', ');
}

/** Normalise "9:00" to "9:00 am" for display. Invalid values pass through. */
export function formatTime(time?: string): string {
  if (!time) return '';
  const match = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!match) return time;
  const hour = Number(match[1]);
  const minutes = match[2];
  const suffix = hour >= 12 ? 'pm' : 'am';
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${displayHour}:${minutes} ${suffix}`;
}

export function hoursLabel(entry: OpeningHours): string {
  if (entry.closed || !entry.opens || !entry.closes) return 'Closed';
  return `${formatTime(entry.opens)} – ${formatTime(entry.closes)}`;
}

/** Split "Monday–Friday" style groups into schema.org day names. */
export function schemaDays(days: string[]): string[] {
  return days
    .map((day) => (day in SHORT_DAY ? day : Object.keys(SHORT_DAY).find((key) => SHORT_DAY[key] === day)))
    .filter((day): day is string => Boolean(day));
}

/* -------------------------------------------------------------------------- */
/*  Colour helpers                                                            */
/* -------------------------------------------------------------------------- */

/** "#1d4ed8" -> "29 78 216" (space separated RGB for Tailwind alpha support). */
export function hexToRgb(hex: string): string {
  let value = hex.replace('#', '').trim();
  if (value.length === 3) {
    value = value
      .split('')
      .map((char) => char + char)
      .join('');
  }
  if (!/^[0-9a-f]{6}$/i.test(value)) return '15 23 42';
  const int = Number.parseInt(value, 16);
  return `${(int >> 16) & 255} ${(int >> 8) & 255} ${int & 255}`;
}

function channelLuminance(channel: number): number {
  const srgb = channel / 255;
  return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).split(' ').map(Number);
  return (
    0.2126 * channelLuminance(r) +
    0.7152 * channelLuminance(g) +
    0.0722 * channelLuminance(b)
  );
}

/** Mix two hex colours. `weight` is how much of `hexB` to add (0–1). */
export function mixHex(hexA: string, hexB: string, weight: number): string {
  const a = hexToRgb(hexA).split(' ').map(Number);
  const b = hexToRgb(hexB).split(' ').map(Number);
  const channel = (index: number) =>
    Math.round(a[index] * (1 - weight) + b[index] * weight)
      .toString(16)
      .padStart(2, '0');
  return `#${channel(0)}${channel(1)}${channel(2)}`;
}

/** Pick white or near-black text for a background colour (WCAG crossover). */
export function readableOn(background: string, dark = '#0b1220', light = '#ffffff'): string {
  return luminance(background) > 0.179 ? dark : light;
}

/** Wrap a public asset path, tolerating both "/assets/..." and "assets/...". */
export function asset(path?: string): string {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return path.startsWith('/') ? path : `/${path}`;
}

/** Convert a path to an absolute URL using the configured site URL. */
export function absoluteUrl(path: string, siteUrl?: string): string {
  if (/^https?:\/\//.test(path)) return path;
  if (!siteUrl) return path;
  return `${siteUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
