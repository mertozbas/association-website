import type { Locale } from '../utils/constants';

export interface NavLink {
  label: Record<Locale, string>;
  href: Record<Locale, string>;
}

export const navLinks: NavLink[] = [
  {
    label: { tr: 'Ana Sayfa', en: 'Home', nl: 'Home' },
    href: { tr: '/', en: '/en/', nl: '/nl/' },
  },
  {
    label: { tr: 'Hakkımızda', en: 'About Us', nl: 'Over Ons' },
    href: { tr: '/hakkimizda/', en: '/en/about/', nl: '/nl/over-ons/' },
  },
  {
    label: { tr: 'Hizmetlerimiz', en: 'Services', nl: 'Diensten' },
    href: { tr: '/hizmetlerimiz/', en: '/en/services/', nl: '/nl/diensten/' },
  },
  {
    label: { tr: 'İletişim', en: 'Contact', nl: 'Contact' },
    href: { tr: '/iletisim/', en: '/en/contact/', nl: '/nl/contact/' },
  },
];

export const localeNames: Record<Locale, string> = {
  tr: 'Türkçe',
  en: 'English',
  nl: 'Nederlands',
};

export const localeFlags: Record<Locale, string> = {
  tr: '🇹🇷',
  en: '🇬🇧',
  nl: '🇳🇱',
};
