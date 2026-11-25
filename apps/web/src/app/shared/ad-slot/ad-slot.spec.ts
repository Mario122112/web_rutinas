import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { vi } from 'vitest';
import { routes } from '../../app.routes';
import { ADS_CONFIG, type AdsConfig } from '../../core/ads-config';
import { AdScriptService } from '../../core/consent/ad-script.service';
import { ConsentService, type ConsentState } from '../../core/consent/consent.service';
import { AD_PREVIEW, AdSlotComponent } from './ad-slot';

const config: AdsConfig = {
  enabled: true, publisherId: 'ca-pub-1234567890123456', consentProvider: 'tcf',
  openTcfPreferences: () => {}, slots: { home: '1', routine: '2', exercise: '3', tool: '4', guide: '5' }
};

class Observer {
  static instances: Observer[] = [];
  readonly disconnect = vi.fn();
  readonly observe = vi.fn();
  constructor(private readonly callback: (entries: { isIntersecting: boolean }[]) => void) {
    Observer.instances.push(this);
  }
  fire(): void { this.callback([{ isIntersecting: true }]); }
}

describe('Espacios publicitarios', () => {
  const consent = signal<ConsentState>('denied');
  const load = vi.fn(() => true);
  const push = vi.fn();

  beforeEach(() => {
    consent.set('denied');
    load.mockClear();
    push.mockClear();
    Observer.instances = [];
    vi.stubGlobal('IntersectionObserver', Observer);
    Object.assign(window, { adsbygoogle: { push } });
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    Reflect.deleteProperty(window, 'adsbygoogle');
    document.querySelectorAll('script[src*="pagead2.googlesyndication.com"]').forEach(script => script.remove());
  });

  function setup(overrides: Partial<AdsConfig> = {}, preview = false, realLoader = false): void {
    TestBed.configureTestingModule({ providers: [
      provideRouter(routes),
      { provide: ADS_CONFIG, useValue: { ...config, ...overrides } },
      { provide: AD_PREVIEW, useValue: preview },
      { provide: ConsentService, useValue: { state: consent.asReadonly() } },
      ...(realLoader ? [] : [{ provide: AdScriptService, useValue: { load, message: signal('') } }])
    ] });
  }

  async function slot(format = 'rectangle') {
    const fixture = TestBed.createComponent(AdSlotComponent);
    fixture.componentRef.setInput('placement', 'home');
    fixture.componentRef.setInput('format', format);
    await fixture.whenStable();
    return fixture;
  }

  it('no deja espacio ni solicita anuncios con flag apagado o consentimiento denegado', async () => {
    setup({ enabled: false });
    consent.set('granted');
    const fixture = await slot();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.childElementCount).toBe(0);
    const style = getComputedStyle(element);
    expect(style.marginTop).toBe('0px');
    expect(style.paddingTop).toBe('0px');
    expect(style.borderTopWidth === '0px' || style.borderTopWidth === '').toBe(true);
    expect(Observer.instances).toHaveLength(0);
    expect(load).not.toHaveBeenCalled();
    expect(push).not.toHaveBeenCalled();
  });

  it('espera consentimiento y proximidad, y retira todo al revocarlo', async () => {
    setup();
    const fixture = await slot();
    expect(fixture.nativeElement.children.length).toBe(0);
    expect(load).not.toHaveBeenCalled();
    consent.set('granted');
    await fixture.whenStable();
    expect(Observer.instances).toHaveLength(1);
    expect(load).not.toHaveBeenCalled();
    Observer.instances[0].fire();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.ad-label')?.textContent).toBe('Publicidad');
    expect(load).toHaveBeenCalledOnce();
    expect(push).toHaveBeenCalledOnce();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(push).toHaveBeenCalledOnce();
    consent.set('denied');
    await fixture.whenStable();
    expect(fixture.nativeElement.children.length).toBe(0);
    consent.set('granted');
    await fixture.whenStable();
    expect(fixture.nativeElement.children.length).toBe(0);
    expect(push).toHaveBeenCalledOnce();
  });

  it('reserva altura según formato y no colapsa si no se llena', async () => {
    setup();
    consent.set('granted');
    for (const [format, minimum] of [['rectangle', '250px'], ['horizontal', '100px'], ['vertical', '600px']]) {
      const fixture = await slot(format);
      Observer.instances.at(-1)?.fire();
      await fixture.whenStable();
      const unit = fixture.nativeElement.querySelector('.ad-unit') as HTMLElement;
      const space = fixture.nativeElement.querySelector('.ad-space') as HTMLElement;
      expect(unit).not.toBeNull();
      expect(getComputedStyle(unit).minHeight).toBe(minimum);
      unit.setAttribute('data-ad-status', 'unfilled');
      unit.style.display = 'none';
      await fixture.whenStable();
      expect(getComputedStyle(space).minHeight).toBe(minimum);
      fixture.destroy();
    }
  });

  it('aplica el ID de ubicación, formato y layoutKey configurados', async () => {
    setup();
    consent.set('granted');
    const fixture = TestBed.createComponent(AdSlotComponent);
    fixture.componentRef.setInput('placement', 'tool');
    fixture.componentRef.setInput('format', 'fluid');
    fixture.componentRef.setInput('layoutKey', 'layout-test');
    await fixture.whenStable();
    Observer.instances[0].fire();
    await fixture.whenStable();
    const unit = fixture.nativeElement.querySelector('ins') as HTMLElement;
    expect(unit.getAttribute('data-ad-slot')).toBe('4');
    expect(unit.getAttribute('data-ad-format')).toBe('fluid');
    expect(unit.getAttribute('data-ad-layout-key')).toBe('layout-test');
  });

  it('usa vista previa en desarrollo sin cargar ni solicitar anuncios reales', async () => {
    setup({ consentProvider: 'dev-stub', publisherId: 'ca-pub-XXXXXXXXXXXXXXXX' }, true);
    consent.set('granted');
    const fixture = await slot();
    Observer.instances[0].fire();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.preview')?.textContent).toContain('no es un anuncio real');
    expect(load).not.toHaveBeenCalled();
    expect(push).not.toHaveBeenCalled();
  });

  it('funciona sin IntersectionObserver y comunica errores de push', async () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    setup();
    consent.set('granted');
    push.mockImplementationOnce(() => { throw new Error('test'); });
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const fixture = await slot();
    expect(fixture.nativeElement.querySelector('[role="status"]')?.textContent).toContain('No se pudo solicitar');
    expect(push).toHaveBeenCalledOnce();
    expect(log).toHaveBeenCalled();
    log.mockRestore();
  });

  it('carga el script una vez y solicita una vez por instancia al navegar y volver', async () => {
    setup({}, false, true);
    consent.set('granted');
    const harness = await RouterTestingHarness.create();
    for (const path of ['/herramientas/imc', '/herramientas/agua', '/herramientas/imc']) {
      await harness.navigateByUrl(path);
      await harness.fixture.whenStable();
      Observer.instances.at(-1)?.fire();
      await harness.fixture.whenStable();
    }
    expect(push).toHaveBeenCalledTimes(3);
    expect(document.querySelectorAll('script[src*="pagead2.googlesyndication.com"]').length).toBe(1);
  });

  it('no crea ubicaciones en páginas excluidas o desconocidas', async () => {
    setup();
    consent.set('granted');
    const harness = await RouterTestingHarness.create();
    for (const path of ['/mis-rutinas', '/herramientas', '/herramientas/no-existe', '/no-existe']) {
      await harness.navigateByUrl(path);
      expect(harness.routeNativeElement?.querySelector('app-ad-slot')).toBeNull();
    }
    expect(load).not.toHaveBeenCalled();
    expect(push).not.toHaveBeenCalled();
  });
});
