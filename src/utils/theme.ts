export type SiteTheme = 'noir' | 'orange';

export const THEME_STORAGE_KEY = 'tattoosbyjenna-theme';
export const DEFAULT_THEME: SiteTheme = 'noir';

export const THEME_LOGO_MAP: Record<SiteTheme, string> = {
  noir: '/assets/aistudio/image_5e1a1334.png',
  orange: '/assets/aistudio/image_a26f38bd.png',
};

export const THEME_HERO_IMAGE_MAP: Record<SiteTheme, string> = {
  noir: '/assets/aistudio/image_649612c6.png',
  orange: '/assets/aistudio/image_2be59798.png',
};

export function getThemeLogoSrc(theme: SiteTheme): string {
  return THEME_LOGO_MAP[theme];
}

export function getThemeHeroImageSrc(theme: SiteTheme): string {
  return THEME_HERO_IMAGE_MAP[theme];
}

export function parseStoredTheme(value: string | null | undefined): SiteTheme {
  if (value === 'orange' || value === 'noir') {
    return value;
  }
  return DEFAULT_THEME;
}

export function toggleTheme(current: SiteTheme): SiteTheme {
  return current === 'noir' ? 'orange' : 'noir';
}
