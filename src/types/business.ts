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
