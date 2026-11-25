import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { vi } from 'vitest';
import { routes } from '../../app.routes';
import { ADS_CONFIG, AD_SLOTS } from '../../core/ads-config';
import { AdScriptService } from '../../core/consent/ad-script.service';
import { ConsentService } from '../../core/consent/consent.service';
import { LEGAL_CONFIG } from '../../core/legal-config';
import { PUBLISHED_ROUTES } from '../../core/seo-routes';
import { AD_PREVIEW } from '../../shared/ad-slot/ad-slot';

describe('Guías y páginas legales', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('muestra la guía y trata un slug desconocido como 404 noindex', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/guias/como-empezar-a-entrenar-en-casa');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Cómo empezar');
    await harness.navigateByUrl('/guias/desconocida');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Página no encontrada');
    expect(TestBed.inject(Meta).getTag('name="robots"')?.getAttribute('content')).toBe('noindex, follow');
  });

  it('muestra los datos legales configurados y el enlace mailto', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    for (const path of ['/aviso-legal', '/politica-privacidad']) {
      await harness.navigateByUrl(path);
      const text = harness.routeNativeElement?.textContent ?? '';
      for (const value of [LEGAL_CONFIG.holder, LEGAL_CONFIG.taxId, LEGAL_CONFIG.address, LEGAL_CONFIG.email]) {
        expect(text).toContain(value);
      }
    }
    await harness.navigateByUrl('/contacto');
    expect(harness.routeNativeElement?.querySelector('a[href^="mailto:"]')?.getAttribute('href')).toBe(`mailto:${LEGAL_CONFIG.email}`);
  });

  it('no supera dos anuncios visibles en móvil en ninguna ruta publicada', async () => {
    vi.stubGlobal('innerWidth', 375);
    vi.stubGlobal('IntersectionObserver', undefined);
    const load = vi.fn();
    TestBed.configureTestingModule({ providers: [
      provideRouter(routes),
      { provide: ADS_CONFIG, useValue: {
        enabled: true, publisherId: 'ca-pub-XXXXXXXXXXXXXXXX', slots: AD_SLOTS,
        consentProvider: 'dev-stub', openTcfPreferences: null
      } },
      { provide: AD_PREVIEW, useValue: true },
      { provide: ConsentService, useValue: {
        state: signal('granted').asReadonly(), preferencesAvailable: signal(false).asReadonly(),
        message: signal('').asReadonly(), openPreferences: vi.fn()
      } },
      { provide: AdScriptService, useValue: { load, message: signal('') } }
    ] });
    const harness = await RouterTestingHarness.create();
    for (const route of PUBLISHED_ROUTES) {
      await harness.navigateByUrl(route.path);
      await harness.fixture.whenStable();
      const element = harness.routeNativeElement;
      const labels = element?.querySelectorAll('.ad-label').length ?? 0;
      expect(labels, route.path).toBeLessThanOrEqual(2);
      if (['legal', 'guides-index', 'my-routines', 'tools-index'].includes(route.kind)) {
        expect(labels, route.path).toBe(0);
      } else {
        expect(labels, route.path).toBe(1);
      }
    }
    expect(load).not.toHaveBeenCalled();
  }, 30000);
});
