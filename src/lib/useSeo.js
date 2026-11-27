import { useEffect } from 'react';
import { SITE_URL, PAGES, OG_IMAGE } from './site';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/* Per-page title, description, canonical and social tags (an SPA otherwise shows the home page's tags everywhere) */
export function useSeo(path) {
  useEffect(() => {
    const page = PAGES[path] || PAGES['/'];
    const url = `${SITE_URL}${path === '/' ? '/' : path}`;
    document.title = page.title;
    setMeta('name', 'description', page.description);
    setCanonical(url);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description);
    setMeta('property', 'og:image', OG_IMAGE);
    setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description);
  }, [path]);
}
