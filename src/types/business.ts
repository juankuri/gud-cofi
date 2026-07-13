export interface BusinessIdentity {
  name: string;
  tagline: string;
  description: string;
  /** Full logo lockup (mark + wordmark). */
  logo?: string;
  /** Compact square mark (icon only, no wordmark) for tight spots like the
   * menu header. Falls back to `logo` when omitted. */
  logoMark?: string;
  image?: string;
  /** Optional disclaimer shown at the end of the hero, styled deliberately
   * "out of place" (e.g. demo/proposal watermark). Omit in production. */
  disclaimer?: string;
}

export interface WhatsAppConfig {
  number: string;
  message?: string;
}

export interface ContactInfo {
  whatsapp: WhatsAppConfig;
  email?: string;
  phone?: string;
}

export interface LocationInfo {
  address: string;
  googleMapsUrl?: string;
  googleMapsEmbed?: string;
}

export type SocialPlatform =
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'youtube'
  | 'twitter'
  | 'linkedin'
  | 'ubereats'
  | 'rappi'
  | 'didi';

export type SocialLinks = Partial<Record<SocialPlatform, string>>;
