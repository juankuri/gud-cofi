import { manifest } from '../../../project/manifest';
import type { ProjectManifest } from '../../types/manifest';
import type { ThemeTokens } from '../../types/theme';
import type { SectionId } from '../../types/sections';

export function getManifest(): ProjectManifest {
  return manifest;
}

// Token keys whose CSS custom property name doesn't follow the plain
// camelCase-to-kebab-case convention (e.g. colorBackground -> --color-bg,
// not --color-background, to match the variable name base.css actually
// defines). Anything not listed here falls back to the generic conversion.
const CSS_VAR_OVERRIDES: Partial<Record<keyof ThemeTokens, string>> = {
  colorBackground: '--color-bg',
};

export function getThemeStyle(tokens?: ThemeTokens): string | undefined {
  if (!tokens) return undefined;
  const declarations = Object.entries(tokens)
    .filter(([, v]) => v !== undefined)
    .map(([key, value]) => {
      const cssVar =
        CSS_VAR_OVERRIDES[key as keyof ThemeTokens] ??
        `--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
      return `${cssVar}: ${value}`;
    });
  return declarations.length ? declarations.join('; ') : undefined;
}

export function getWhatsAppUrl(manifest: ProjectManifest): string {
  const { number, message } = manifest.contact.whatsapp;
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Resolves the href for a CTA of type 'whatsapp' | 'link'. Type 'share'
 * has no href — it's handled client-side via the Web Share API. */
export function getCTAHref(
  cta: { type: string; url?: string },
  manifest: ProjectManifest
): string {
  if (cta.type === 'whatsapp') return getWhatsAppUrl(manifest);
  return cta.url ?? '#';
}

const defaultHeadings: Record<SectionId, string> = {
  hero: '',
  trust: '',
  about: 'Acerca de',
  services: 'Servicios',
  'product-menu': 'Menú',
  benefits: 'Beneficios',
  process: 'Proceso',
  gallery: 'Galería',
  testimonials: 'Testimonios',
  faq: 'Preguntas frecuentes',
  contact: 'Contacto',
  'category-nav': '',
  'featured-products': 'Destacados',
  schedule: 'Horario',
};

export function getSectionHeading(id: SectionId): string {
  const entry = manifest.sections.find((s) => s.id === id);
  return entry?.heading ?? defaultHeadings[id] ?? '';
}

export function getSectionSubtitle(id: SectionId): string | undefined {
  const entry = manifest.sections.find((s) => s.id === id);
  return entry?.subtitle;
}

export function getNavLabel(id: SectionId): string {
  return getSectionHeading(id);
}
