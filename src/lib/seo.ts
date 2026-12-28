import { useEffect } from 'react';
import { companyConfig } from '../config/company';

interface SeoOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  type?: 'website' | 'article';
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function useDocumentSeo({
  title,
  description,
  canonicalPath = '/',
  type = 'website',
}: SeoOptions) {
  useEffect(() => {
    const cleanTitle = title.includes(companyConfig.brandName) || title.includes(companyConfig.shortName)
      ? title
      : `${title} — ${companyConfig.brandName}`;

    document.title = cleanTitle;
    document.documentElement.lang = 'id';

    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${companyConfig.domain}${normalizedPath}`;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', cleanTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', type);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', companyConfig.brandName);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', cleanTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, canonicalPath, type]);
}
