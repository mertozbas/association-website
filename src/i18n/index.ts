import type { Locale } from '../utils/constants';
import { tr } from './tr';
import { en } from './en';
import { nl } from './nl';

const translations = { tr, en, nl } as const;

export function t(locale: Locale) {
  return translations[locale];
}

export function getLocaleFromUrl(url: URL): Locale {
  const [, lang] = url.pathname.split('/');
  if (lang === 'en') return 'en';
  if (lang === 'nl') return 'nl';
  return 'tr';
}

export function getAlternateUrls(currentPath: string): Record<Locale, string> {
  // Remove locale prefix to get the base path
  let basePath = currentPath;
  if (currentPath.startsWith('/en/')) basePath = currentPath.replace('/en/', '/');
  else if (currentPath.startsWith('/nl/')) basePath = currentPath.replace('/nl/', '/');

  // Map Turkish paths to other locales
  const pathMap: Record<string, Record<Locale, string>> = {
    '/': { tr: '/', en: '/en/', nl: '/nl/' },
    '/hakkimizda/': { tr: '/hakkimizda/', en: '/en/about/', nl: '/nl/over-ons/' },
    '/hizmetlerimiz/': { tr: '/hizmetlerimiz/', en: '/en/services/', nl: '/nl/diensten/' },
    '/iletisim/': { tr: '/iletisim/', en: '/en/contact/', nl: '/nl/contact/' },
  };

  return pathMap[basePath] || { tr: '/', en: '/en/', nl: '/nl/' };
}
