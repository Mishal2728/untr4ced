import { useEffect } from 'react';
import { useLocation } from 'wouter';

import { useLanguage } from '@/context/LanguageContext';
import { canonicalUrl, metaFor } from '@/lib/seo';

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

/** Keeps <title>, description, canonical, Open Graph and robots in sync with the route + language. */
export function RouteMeta() {
  const [path] = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const meta = metaFor(path);
    const lang = language === 'ru' ? 'ru' : 'en';
    const title = meta.title[lang];
    const description = meta.description[lang];
    const url = canonicalUrl(path);

    document.title = title;
    document.documentElement.lang = lang;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', meta.noindex ? 'noindex, follow' : 'index, follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:locale', lang === 'ru' ? 'ru_RU' : 'en_US');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    if (!meta.noindex) setLink('canonical', url);
    else document.head.querySelector('link[rel="canonical"]')?.remove();
  }, [path, language]);

  return null;
}
