import type { BusinessIdentity, ContactInfo, LocationInfo, SocialLinks } from './business';
import type { SectionEntry } from './sections';
import type { SEOConfig } from './seo';
import type { ThemeConfig } from './theme';

export type ProjectTier = 'menu' | 'landing';

export interface CTAConfig {
  label: string;
  type: 'whatsapp' | 'link' | 'share';
  url?: string;
  /** Icon key rendered by QuickActions.astro; falls back to `type` if omitted. */
  icon?:
    | 'whatsapp'
    | 'phone'
    | 'map'
    | 'instagram'
    | 'delivery'
    | 'ubereats'
    | 'share'
    | 'link'
    | 'menu';
}

export interface ProjectManifest {
  project: {
    id: string;
    tier: ProjectTier;
  };
  business: BusinessIdentity;
  contact: ContactInfo;
  location: LocationInfo;
  social?: SocialLinks;
  theme: ThemeConfig;
  seo: SEOConfig;
  sections: SectionEntry[];
  cta: {
    /** Lead CTA (filled) — the hero's main call to action. */
    primary: CTAConfig;
    /** Secondary CTA (outline), shown next to primary in the hero and as
     * the first utility action in the header/contact lists. */
    secondary?: CTAConfig;
    /** Additional quick actions, e.g. shown in a menu-tier header panel. */
    actions?: CTAConfig[];
  };
  labels?: {
    footer?: string;
  };
}
