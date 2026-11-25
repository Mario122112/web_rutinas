import { isPlatformServer } from '@angular/common';
import { DOCUMENT, inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_NAME, SITE_URL } from './site-config';

export interface Breadcrumb { name: string; path: string }
export interface SeoPage {
  path: string;
  title: string;
  description: string;
  indexable?: boolean;
  breadcrumbs?: Breadcrumb[];
  article?: { headline: string; datePublished: string; dateModified?: string };
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly platform = inject(PLATFORM_ID);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  apply(page: SeoPage): void {
    const path = new URL(page.path, SITE_URL).pathname.replace(/\/+$/, '') || '/';
    const canonical = SITE_URL + path;
    const suffix = ` | ${SITE_NAME}`;
    const available = Math.max(1, 60 - suffix.length);
    const name = page.title.length > available
      ? `${page.title.slice(0, available - 1).replace(/\s+\S*$/, '').trimEnd()}…`
      : page.title;
    const title = `${name}${suffix}`;
    const description = page.description.length > 160
      ? `${page.description.slice(0, 157).replace(/\s+\S*$/, '').trimEnd()}…`
      : page.description;
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    if (page.indexable === false) this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });
    else this.meta.removeTag('name="robots"');
    for (const [property, content] of Object.entries({
      'og:title': title, 'og:description': description, 'og:url': canonical,
      'og:type': 'website', 'og:locale': 'es_ES', 'og:site_name': SITE_NAME,
      'og:image': `${SITE_URL}/social-card.svg`
    })) this.meta.updateTag({ property, content });
    for (const [name, content] of Object.entries({
      'twitter:card': 'summary_large_image', 'twitter:title': title,
      'twitter:description': description, 'twitter:image': `${SITE_URL}/social-card.svg`
    })) this.meta.updateTag({ name, content });

    const existing = this.document.head.querySelectorAll('link[rel="canonical"]');
    existing.forEach(link => link.remove());
    const link = this.document.createElement('link');
    link.rel = 'canonical';
    link.href = canonical;
    this.document.head.appendChild(link);

    this.document.head.querySelectorAll('script[data-seo-jsonld]').forEach(script => script.remove());
    if (isPlatformServer(this.platform)) {
      const schema = page.path === '/'
        ? { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: `${SITE_URL}/` }
        : page.breadcrumbs?.length
          ? {
              '@context': 'https://schema.org', '@type': 'BreadcrumbList',
              itemListElement: page.breadcrumbs.map((crumb, index) => ({
                '@type': 'ListItem', position: index + 1, name: crumb.name, item: SITE_URL + crumb.path
              }))
            }
          : null;
      const article = page.article ? {
        '@context': 'https://schema.org', '@type': 'Article',
        headline: page.article.headline, datePublished: page.article.datePublished,
        ...(page.article.dateModified ? { dateModified: page.article.dateModified } : {}),
        author: { '@type': 'Organization', name: SITE_NAME },
        publisher: { '@type': 'Organization', name: SITE_NAME },
        mainEntityOfPage: canonical
      } : null;
      for (const item of [schema, article]) {
        if (!item) continue;
        const script = this.document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-jsonld', '');
        script.textContent = JSON.stringify(item).replace(/</g, '\\u003c').replace(/>/g, '\\u003e')
          .replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
        this.document.head.appendChild(script);
      }
    }
  }
}

export const HOME_CRUMB: Breadcrumb = { name: 'Inicio', path: '/' };
