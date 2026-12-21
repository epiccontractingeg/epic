import { useEffect } from 'react';
import { BUSINESS, SITE_URL, businessSchema, websiteSchema } from './site';

type SeoProps = {
  title: string; // page title without the brand suffix
  description: string;
  path: string; // e.g. "/services/curtain-walls"
  image?: string;
  keywords?: string[];
  type?: 'website' | 'article';
  jsonLd?: object[];
  noindex?: boolean;
};

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setLink = (rel: string, href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

/**
 * Sets the <head> for each page: title, description, canonical, Open Graph
 * (Facebook / WhatsApp / LinkedIn previews), Twitter card and JSON-LD.
 * Tags are updated in place, so the prerendered HTML and the live app never
 * end up with duplicates.
 */
const Seo: React.FC<SeoProps> = ({ title, description, path, image, keywords, type = 'website', jsonLd = [], noindex }) => {
  const fullTitle = path === '/' ? title : `${title} | ${BUSINESS.name}`;
  // GitHub Pages serves every page as a folder, so the real URL ends with "/".
  const url = `${SITE_URL}${path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`}`;
  const img = image || BUSINESS.image;
  const ld = JSON.stringify(jsonLd);
  const kw = (keywords || []).join(', ');

  useEffect(() => {
    document.title = fullTitle;
    setMeta('name', 'description', description);
    if (kw) setMeta('name', 'keywords', kw);
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    setLink('canonical', url);

    setMeta('property', 'og:type', type);
    setMeta('property', 'og:site_name', BUSINESS.name);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', img);
    setMeta('property', 'og:image:alt', fullTitle);
    setMeta('property', 'og:locale', 'en_US');
    setMeta('property', 'og:locale:alternate', 'ar_EG');

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', img);

    document.head.querySelectorAll('script[data-seo="page"]').forEach((n) => n.remove());
    (JSON.parse(ld) as object[]).forEach((obj) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-seo', 'page');
      s.text = JSON.stringify(obj);
      document.head.appendChild(s);
    });
  }, [fullTitle, description, url, img, kw, type, ld, noindex]);

  return null;
};

/** Business + website JSON-LD, present on every page. */
export const SeoGlobal: React.FC = () => {
  useEffect(() => {
    document.head.querySelectorAll('script[data-seo="global"]').forEach((n) => n.remove());
    [businessSchema(), websiteSchema()].forEach((obj) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-seo', 'global');
      s.text = JSON.stringify(obj);
      document.head.appendChild(s);
    });
  }, []);
  return null;
};

export default Seo;
