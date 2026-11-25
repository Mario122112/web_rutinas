import { DOCUMENT, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { SITE_NAME, SITE_URL } from './site-config';
import { HOME_CRUMB, SeoService } from './seo.service';

describe('SeoService en SSR', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] }));

  it('elimina la query del canonical y escapa JSON-LD sin alterar su contenido', () => {
    const seo = TestBed.inject(SeoService);
    const document = TestBed.inject(DOCUMENT);
    const unsafe = '</script><img src=x>';
    seo.apply({
      path: '/herramientas/imc?pagina=1', title: 'IMC', description: 'Descripción',
      breadcrumbs: [HOME_CRUMB, { name: unsafe, path: '/herramientas/imc' }]
    });
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${SITE_URL}/herramientas/imc`);
    const raw = document.head.querySelector('script[type="application/ld+json"]')?.textContent ?? '';
    expect(raw).not.toContain('</script>');
    expect(JSON.parse(raw).itemListElement[1].name).toBe(unsafe);
  });

  it('sustituye metadatos y elimina noindex al volver a una ruta indexable', () => {
    const seo = TestBed.inject(SeoService);
    const meta = TestBed.inject(Meta);
    const document = TestBed.inject(DOCUMENT);
    seo.apply({ path: '/mis-rutinas', title: 'Mis rutinas', description: 'Privada', indexable: false });
    expect(meta.getTag('name="robots"')?.getAttribute('content')).toBe('noindex, follow');
    seo.apply({ path: '/', title: 'Inicio', description: 'Inicio' });
    expect(meta.getTag('name="robots"')).toBeNull();
    expect(document.head.querySelectorAll('link[rel="canonical"]').length).toBe(1);
    expect(JSON.parse(document.head.querySelector('script[type="application/ld+json"]')?.textContent ?? '').name).toBeTruthy();
  });

  it('genera Article y BreadcrumbList válidos sin inventar fecha de modificación', () => {
    const seo = TestBed.inject(SeoService);
    const document = TestBed.inject(DOCUMENT);
    const headline = 'Guía </script> de prueba';
    seo.apply({
      path: '/guias/prueba?x=1', title: headline, description: 'Descripción',
      breadcrumbs: [HOME_CRUMB, { name: 'Guía', path: '/guias/prueba' }],
      article: { headline, datePublished: '2026-11-25' }
    });
    const scripts = [...document.head.querySelectorAll('script[type="application/ld+json"]')];
    expect(scripts).toHaveLength(2);
    expect(scripts[1].textContent).not.toContain('</script>');
    const article = JSON.parse(scripts[1].textContent ?? '');
    expect(article).toEqual({
      '@context': 'https://schema.org', '@type': 'Article', headline, datePublished: '2026-11-25',
      author: { '@type': 'Organization', name: SITE_NAME },
      publisher: { '@type': 'Organization', name: SITE_NAME },
      mainEntityOfPage: `${SITE_URL}/guias/prueba`
    });
    seo.apply({
      path: '/guias/prueba', title: headline, description: 'Descripción',
      breadcrumbs: [HOME_CRUMB],
      article: { headline, datePublished: '2026-11-25', dateModified: '2026-11-26' }
    });
    const updated = document.head.querySelectorAll('script[type="application/ld+json"]')[1];
    expect(JSON.parse(updated.textContent ?? '').dateModified).toBe('2026-11-26');
  });
});
