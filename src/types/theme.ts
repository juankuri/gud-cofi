export type ThemePreset = 'professional' | 'artisanal' | 'bold' | 'dark';

export interface ThemeTokens {
  colorPrimary?: string;
  colorAccent?: string;
  colorBackground?: string;
  colorText?: string;
  /**
   * CSS font-family value for headings, e.g. "'Poppins', sans-serif".
   * Only takes effect together with self-hosted files at the fixed
   * convention path project/assets/fonts/heading-{600,700}.woff2 — see
   * MenuLayout.astro. Omit to keep the preset's default system font stack.
   */
  fontHeading?: string;
}

export interface ThemeConfig {
  preset: ThemePreset;
  tokens?: ThemeTokens;
}
