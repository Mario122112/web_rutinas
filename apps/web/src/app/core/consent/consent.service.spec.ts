import { Component, DOCUMENT, inject, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ADS_CONFIG, AD_SLOTS, ADSENSE_PUBLISHER_ID, adsConfigError, type AdsConfig } from '../ads-config';
import { AdScriptService } from './ad-script.service';
import { ConsentService, type ConsentState } from './consent.service';

type Callback = (data: unknown, success: boolean) => void;
interface TestWindow extends Window {
  __tcfapi?: (command: string, version: number, callback: Callback, parameter?: number) => void;
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
  __fitnessConsentDefaultSet?: boolean;
}

@Component({ template: '' })
class Host {
  readonly consent = inject(ConsentService);
  readonly ads = inject(AdScriptService);
}

const config = (changes: Partial<AdsConfig> = {}): AdsConfig => ({
  enabled: true, publisherId: 'ca-pub-1234567890123456', slots: AD_SLOTS,
  consentProvider: 'tcf', openTcfPreferences: () => {}, ...changes
});
const fullConsent = () => ({
  listenerId: 7, cmpStatus: 'loaded', eventStatus: 'tcloaded', gdprApplies: true, tcString: 'test',
  isServiceSpecific: true, purposeOneTreatment: false,
  purpose: { consents: { 1: true, 3: true, 4: true }, legitimateInterests: { 2: true, 7: true, 9: true, 10: true } },
  vendor: { consents: { 755: true }, legitimateInterests: { 755: true }, disclosedVendors: { 755: true } },
  publisher: { restrictions: {} }
});

describe('Consentimiento y carga protegida', () => {
  const view = window as TestWindow;
  let callback: Callback | undefined;
  let originalTcf: TestWindow['__tcfapi'];
  let originalGtag: TestWindow['gtag'];
  let originalDataLayer: TestWindow['dataLayer'];
  let originalMarker: boolean | undefined;
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    originalTcf = view.__tcfapi;
    originalGtag = view.gtag;
    originalDataLayer = view.dataLayer;
    originalMarker = view.__fitnessConsentDefaultSet;
    delete view.__tcfapi;
    delete view.gtag;
    delete view.dataLayer;
    delete view.__fitnessConsentDefaultSet;
    callback = undefined;
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    view.__tcfapi = originalTcf;
    view.gtag = originalGtag;
    view.dataLayer = originalDataLayer;
    view.__fitnessConsentDefaultSet = originalMarker;
    document.querySelectorAll('script[src*="pagead2.googlesyndication.com"]').forEach(item => item.remove());
    vi.useRealTimers();
    warn.mockRestore();
  });

  async function create(adsConfig: AdsConfig) {
    TestBed.configureTestingModule({ providers: [{ provide: ADS_CONFIG, useValue: adsConfig }] });
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    return fixture;
  }
  function installTcf(): void {
    view.__tcfapi = vi.fn((command, _version, handler) => {
      if (command === 'addEventListener') callback = handler;
    });
  }

  it('con anuncios desactivados no crea scripts ni elementos publicitarios', async () => {
    const fixture = await create(config({ enabled: false, consentProvider: 'none', openTcfPreferences: null }));
    expect(fixture.componentInstance.ads.load()).toBe(false);
    expect(document.querySelector('script[src*="pagead2.googlesyndication.com"], ins.adsbygoogle')).toBeNull();
    expect(view.dataLayer).toBeUndefined();
  });

  it('bloquea un proveedor none o un ID de marcador y avisa solo en desarrollo', async () => {
    const fixture = await create(config({ consentProvider: 'none', openTcfPreferences: null }));
    expect(fixture.componentInstance.ads.load()).toBe(false);
    expect(fixture.componentInstance.consent.state()).toBe('denied');
    expect(warn).toHaveBeenCalled();
    expect(document.querySelector('script[src*="pagead2.googlesyndication.com"]')).toBeNull();
    expect(adsConfigError(config({ publisherId: ADSENSE_PUBLISHER_ID }))).toContain('ID de editor');
    expect(adsConfigError(config({ openTcfPreferences: null }))).toContain('CMP real');
  });

  it('establece denied antes de insertar un script y actualiza al recibir consentimiento', async () => {
    installTcf();
    const fixture = await create(config());
    const { consent, ads } = fixture.componentInstance;
    const initial = Array.from(view.dataLayer?.[0] ?? []);
    expect(initial).toEqual(['consent', 'default', {
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied'
    }]);
    expect(ads.load()).toBe(false);
    expect(document.querySelector('script[src*="pagead2.googlesyndication.com"]')).toBeNull();
    callback?.(fullConsent(), true);
    expect(consent.state()).toBe('granted');
    expect(Array.from(view.dataLayer?.[1] ?? [])).toEqual(['consent', 'update', {
      ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'denied'
    }]);
    expect(ads.load()).toBe(true);
    expect(ads.load()).toBe(true);
    expect(document.querySelectorAll('script[src*="pagead2.googlesyndication.com"]').length).toBe(1);
    callback?.({ ...fullConsent(), eventStatus: 'cmpuishown' }, true);
    expect(consent.state()).toBe('unknown');
    expect(ads.load()).toBe(false);
    callback?.({ ...fullConsent(), eventStatus: 'invalid' }, true);
    expect(consent.state()).toBe('denied');
    callback?.({ ...fullConsent(), purpose: { consents: {}, legitimateInterests: {} } }, true);
    expect(consent.state()).toBe('denied');
    expect(ads.load()).toBe(false);
    expect(Array.from(view.dataLayer?.[4] ?? [])[2]).toEqual({
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied'
    });
    const api = view.__tcfapi;
    fixture.destroy();
    TestBed.resetTestingModule();
    expect(api).toHaveBeenCalledWith('removeEventListener', 2, expect.any(Function), 7);
  });

  it('mantiene cerrado cuando Google o las finalidades no tienen base o están restringidas', async () => {
    installTcf();
    const fixture = await create(config());
    const { consent, ads } = fixture.componentInstance;
    const data = fullConsent();
    callback?.({ ...data, vendor: { ...data.vendor, consents: { 755: false } } }, true);
    expect(consent.state()).toBe('denied');
    callback?.({ ...data, vendor: { ...data.vendor, disclosedVendors: { 755: false } } }, true);
    expect(consent.state()).toBe('denied');
    callback?.({ ...data, isServiceSpecific: false }, true);
    expect(consent.state()).toBe('denied');
    callback?.({ ...data, purpose: { ...data.purpose, consents: { 1: true } } }, true);
    expect(consent.state()).toBe('partial');
    callback?.({ ...data, publisher: { restrictions: { 1: { 755: 0 } } } }, true);
    expect(consent.state()).toBe('denied');
    callback?.({ ...data, publisher: { restrictions: { 2: { 755: 1 } } } }, true);
    expect(consent.state()).toBe('partial');
    expect(ads.load()).toBe(false);
    expect(document.querySelector('script[src*="pagead2.googlesyndication.com"]')).toBeNull();
  });

  it('informa de un fallo de carga y permite volver a intentarlo', async () => {
    installTcf();
    const fixture = await create(config());
    callback?.(fullConsent(), true);
    const ads = fixture.componentInstance.ads;
    expect(ads.load()).toBe(true);
    const script = document.querySelector<HTMLScriptElement>('script[src*="pagead2.googlesyndication.com"]');
    expect(script).not.toBeNull();
    script?.dispatchEvent(new Event('error'));
    expect(ads.message()).toContain('No se pudo cargar');
    expect(document.querySelector('script[src*="pagead2.googlesyndication.com"]')).toBeNull();
    expect(ads.load()).toBe(true);
    expect(ads.message()).toBe('');
  });

  it('degrada sin TCF y si la CMP no responde', async () => {
    const fixture = await create(config());
    expect(fixture.componentInstance.consent.state()).toBe('denied');
    expect(fixture.componentInstance.consent.message()).toContain('no está disponible');
    fixture.destroy();
    TestBed.resetTestingModule();
    installTcf();
    const delayed = await create(config());
    expect(delayed.componentInstance.consent.state()).toBe('unknown');
    await new Promise(resolve => setTimeout(resolve, 1100));
    expect(delayed.componentInstance.consent.state()).toBe('denied');
    expect(delayed.componentInstance.consent.message()).toContain('no ha respondido');
    expect(delayed.componentInstance.ads.load()).toBe(false);
    callback?.(fullConsent(), true);
    expect(delayed.componentInstance.consent.state()).toBe('granted');
  });

  it('abre la interfaz configurada y el stub solo simula, nunca carga anuncios', async () => {
    installTcf();
    const open = vi.fn();
    const fixture = await create(config({ openTcfPreferences: open }));
    fixture.componentInstance.consent.openPreferences();
    expect(open).toHaveBeenCalledWith(window);
    fixture.destroy();
    TestBed.resetTestingModule();
    const stub = await create(config({ consentProvider: 'dev-stub', openTcfPreferences: null }));
    for (const state of ['unknown', 'granted', 'denied', 'partial'] as ConsentState[]) {
      stub.componentInstance.consent.setDevState(state);
      expect(stub.componentInstance.consent.state()).toBe(state);
      expect(stub.componentInstance.ads.load()).toBe(false);
    }
    stub.componentInstance.consent.openPreferences();
    expect(stub.componentInstance.consent.message()).toContain('Modo de pruebas');
  });

  it('no accede al documento ni a window en SSR', () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: ADS_CONFIG, useValue: config() },
        { provide: PLATFORM_ID, useValue: 'server' },
        { provide: DOCUMENT, useValue: {
          get defaultView(): never { throw new Error('Acceso a window en SSR'); },
          get head(): never { throw new Error('Acceso al documento en SSR'); },
          createElement(): never { throw new Error('Acceso al documento en SSR'); }
        } }
      ]
    });
    const ads = TestBed.inject(AdScriptService);
    expect(ads.load()).toBe(false);
    expect(() => TestBed.inject(ConsentService).openPreferences()).not.toThrow();
  });
});
