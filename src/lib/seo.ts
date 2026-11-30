// Single source of truth for page <head> metadata.
// Used at runtime (RouteMeta keeps title/description/canonical in sync while
// navigating) and at build time (vite.config.ts writes a static HTML file per
// route so crawlers and link-preview bots see the right tags without JS).

export const SITE = {
  name: 'untr4ced',
  url: 'https://untr4ced.com',
  email: 'hello@untr4ced.com',
  image: '/og-image.png',
  imageAlt: 'untr4ced — Stay untr4ced. Web development, hosting and private infrastructure.',
  themeColor: '#010103',
} as const;

type L10n = { en: string; ru: string };
export type RouteMeta = { title: L10n; description: L10n; noindex?: boolean };

export const ROUTES: Record<string, RouteMeta> = {
  '/': {
    title: { en: 'untr4ced — Web Development, Hosting & Private Infrastructure', ru: 'untr4ced — разработка сайтов, хостинг и приватная инфраструктура' },
    description: {
      en: 'untr4ced builds fast, secure websites and runs private hosting, onion services, VPNs, proxies and automation for teams who want control of their stack.',
      ru: 'untr4ced создаёт быстрые и безопасные сайты, а также обеспечивает приватный хостинг, onion-сервисы, VPN, прокси и автоматизацию.',
    },
  },
  '/services': {
    title: { en: 'Services — untr4ced', ru: 'Услуги — untr4ced' },
    description: {
      en: 'Hosting, private networks, onion services, crypto services, VPNs, proxies, internal apps and automation — designed, deployed and supported by untr4ced.',
      ru: 'Хостинг, частные сети, onion-сервисы, криптосервисы, VPN, прокси, внутренние приложения и автоматизация от untr4ced.',
    },
  },
  '/pricing': {
    title: { en: 'Website Pricing — untr4ced', ru: 'Цены на сайты — untr4ced' },
    description: {
      en: 'Clear website packages in USD, INR and RUB: Signal, Core and Orbit, plus add-ons like support, performance audits and security hardening.',
      ru: 'Понятные пакеты сайтов в USD, INR и RUB: Signal, Core и Orbit, а также дополнения — поддержка, аудит скорости и усиление безопасности.',
    },
  },
  '/contact': {
    title: { en: 'Contact — untr4ced', ru: 'Контакты — untr4ced' },
    description: {
      en: 'Tell us about your project. Websites, hosting, private infrastructure or custom work — untr4ced replies with a scoped quote.',
      ru: 'Расскажите о проекте: сайты, хостинг, приватная инфраструктура или индивидуальная работа — мы ответим с оценкой.',
    },
  },
  '/apply': {
    title: { en: 'Careers — untr4ced', ru: 'Карьера — untr4ced' },
    description: { en: 'Apply to work with untr4ced.', ru: 'Подайте заявку на работу в untr4ced.' },
  },
  '/terms': {
    title: { en: 'Terms of Service — untr4ced', ru: 'Условия использования — untr4ced' },
    description: { en: 'Terms that apply to the untr4ced website and services.', ru: 'Условия использования сайта и услуг untr4ced.' },
  },
  '/privacy': {
    title: { en: 'Privacy Policy — untr4ced', ru: 'Политика конфиденциальности — untr4ced' },
    description: { en: 'What data the untr4ced website stores and processes, and why.', ru: 'Какие данные хранит и обрабатывает сайт untr4ced и зачем.' },
  },
};

export const NOT_FOUND: RouteMeta = {
  title: { en: '404 — Not found — untr4ced', ru: '404 — Страница не найдена — untr4ced' },
  description: { en: 'This page does not exist.', ru: 'Такой страницы нет.' },
  noindex: true,
};

/** Paths that get a pre-rendered HTML file + a sitemap entry. */
export const INDEXABLE = Object.keys(ROUTES);

export const metaFor = (path: string): RouteMeta => ROUTES[path.replace(/\/+$/, '') || '/'] ?? NOT_FOUND;

export const canonicalUrl = (path: string) => SITE.url + (path === '/' ? '/' : path.replace(/\/+$/, ''));
