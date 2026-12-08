import type { Section, SiteContent } from '@/models/content';

export const PLACEHOLDER_IMAGE = '/images/placeholder.jpg';

const SERVICE_IMAGES: Record<string, string> = {
  'smart-home': '/images/services/smart-home.png',
  surveillance: '/images/services/surveillance.png',
  'access-control': '/images/services/access-control.png',
  solar: '/images/services/solar.png',
  networking: '/images/services/networking.png',
};

export function serviceImage(slug: string, fallback?: string) {
  return SERVICE_IMAGES[slug] ?? fallback ?? PLACEHOLDER_IMAGE;
}

export interface ServiceEntry {
  slug: string;
  section: Section;
  index: number;
}

const RESERVED_KEYS = new Set(['section1', 'updatedat', 'updatedAt']);

/** Service sections live on the `services` page, one section per service slug. */
export function getServiceEntries(siteContent?: SiteContent): ServiceEntry[] {
  const page = siteContent?.services;
  if (!page) return [];

  return Object.entries(page)
    .filter(([key, value]) => {
      if (RESERVED_KEYS.has(key)) return false;
      return (
        value !== null &&
        typeof value === 'object' &&
        typeof (value as Section).title === 'string'
      );
    })
    .map(([slug, section], index) => ({
      slug,
      section: section as Section,
      index,
    }));
}

export function findService(siteContent: SiteContent | undefined, slug: string) {
  return getServiceEntries(siteContent).find((entry) => entry.slug === slug);
}

export const sectionNumber = (index: number) =>
  String(index + 1).padStart(2, '0');

export function splitTitle(title?: string) {
  return (title ?? '')
    .split('|')
    .map((line) => line.trim())
    .filter(Boolean);
}

const buttonBase =
  'inline-flex min-h-[51px] items-center justify-center gap-3 rounded-full px-6 text-[13px] font-extrabold transition-all duration-200 hover:-translate-y-0.5';

export const buttonStyles = {
  primary: `${buttonBase} bg-brand text-white hover:bg-brand-dark`,
  dark: `${buttonBase} bg-ink text-white hover:bg-black`,
  ghost: `${buttonBase} border border-white/35 text-white hover:border-white/70 hover:bg-white/5`,
  light: `${buttonBase} bg-white text-ink hover:bg-white/90`,
  outline: `${buttonBase} border border-hairline bg-white text-ink hover:border-ink/30`,
};

/** Shared rounded-card treatment so panels stay consistent across pages. */
export const cardStyles = {
  surface: 'rounded-3xl border border-hairline bg-white',
  muted: 'rounded-3xl border border-hairline bg-surface',
  dark: 'rounded-3xl border border-white/10 bg-ink',
};
