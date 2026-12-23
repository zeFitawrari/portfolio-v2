export const SITE_URL = (
  import.meta.env.VITE_SITE_URL?.trim().replace(/\/+$/, '') ||
  'https://melese-tesfa.vercel.app'
);

export const THEME_STORAGE_KEY = 'melese-portfolio-theme';

export const SITE_META = {
  title: 'Melese Tesfa | Software Developer',
  description:
    'Portfolio of Melese Tesfa — Full Stack Web and Mobile Software Developer & UI/UX Designer based in Addis Ababa, Ethiopia.',
  ogImagePath: '/og-preview.png',
  locale: 'en_US',
} as const;

export function toAbsoluteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
