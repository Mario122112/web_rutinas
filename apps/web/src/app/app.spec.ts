import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { signal } from '@angular/core';
import { vi } from 'vitest';
import { ConsentService } from './core/consent/consent.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the routing outlet', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).not.toBeNull();
    expect(compiled.querySelector('.preferences')).toBeNull();
    expect(compiled.querySelector('ins.adsbygoogle, .future-space')).toBeNull();
    expect(compiled.textContent).not.toContain('Publicidad');
    expect(document.querySelector('script[src*="pagead2.googlesyndication.com"]')).toBeNull();
  });

  it('muestra y abre las preferencias cuando el proveedor está disponible', async () => {
    const openPreferences = vi.fn();
    TestBed.overrideProvider(ConsentService, { useValue: {
      preferencesAvailable: signal(true), message: signal(''), openPreferences
    } });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.preferences');
    expect(button?.textContent).toContain('Preferencias de cookies');
    button?.click();
    expect(openPreferences).toHaveBeenCalledOnce();
  });

  it('renders the home page and its health notice', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    const element = harness.routeNativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Conoce tu cuerpo');
    expect(element.textContent).toContain('Consulta con un profesional antes de empezar una rutina.');
  });
});
