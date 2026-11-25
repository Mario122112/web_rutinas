import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TOOLS } from '@pagina-fitness/fitness-calculators';
import { routes } from '../../app.routes';
import { SITE_URL } from '../../core/site-config';

describe('Herramientas', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  const examples = [
    { slug: 'imc', fields: { age: '30', weight: '70', height: '170' }, expected: '24,2' },
    { slug: 'calorias-macros', fields: { age: '30', weight: '70', height: '170', sex: 'hombre', activity: 'moderado', goal: 'mantener' }, expected: '2507 kcal' },
    { slug: '1rm', fields: { weight: '100', reps: '10' }, expected: '133,3 kg' },
    { slug: 'agua', fields: { weight: '70', exerciseHours: '1.5', heat: 'true' }, expected: '3,4–3,7 litros' }
  ];

  for (const example of examples) {
    it(`calcula y valida ${example.slug} sin recargar`, async () => {
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl(`/herramientas/${example.slug}`);
      const element = harness.routeNativeElement as HTMLElement;
      expect(element.querySelector('.result')).toBeNull();
      for (const [name, value] of Object.entries(example.fields)) {
        const input = element.querySelector<HTMLInputElement | HTMLSelectElement>(`[name="${name}"]`);
        expect(input).not.toBeNull();
        if (input instanceof HTMLInputElement && input.type === 'checkbox') {
          input.checked = value === 'true';
          input.dispatchEvent(new Event('change', { bubbles: true }));
        } else if (input) {
          input.value = value;
          input.dispatchEvent(new Event(input instanceof HTMLSelectElement ? 'change' : 'input', { bubbles: true }));
        }
      }
      element.querySelector('form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      await harness.fixture.whenStable();
      expect(element.querySelector('.result')?.textContent).toContain(example.expected);
      const weight = element.querySelector<HTMLInputElement>('[name="weight"]');
      expect(weight).not.toBeNull();
      if (weight) {
        weight.value = '999';
        weight.dispatchEvent(new Event('input', { bubbles: true }));
      }
      await harness.fixture.whenStable();
      expect(element.querySelector('.result')).toBeNull();
      element.querySelector('form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      await harness.fixture.whenStable();
      expect(element.querySelector('.result')).toBeNull();
      expect(element.querySelector('#weight-error')?.textContent).toContain('entre');
      expect(weight?.getAttribute('aria-describedby')).toBe('weight-error');
    });
  }

  it('enlaza las herramientas existentes y muestra 404 para slugs desconocidos', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/herramientas');
    const index = harness.routeNativeElement as HTMLElement;
    for (const tool of TOOLS) expect(index.querySelector(`a[href="/herramientas/${tool.slug}"]`)).not.toBeNull();
    await harness.navigateByUrl('/herramientas/desconocida');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Página no encontrada');
    expect(TestBed.inject(Meta).getTag('name="robots"')?.getAttribute('content')).toBe('noindex, follow');
    await harness.navigateByUrl('/herramientas/imc');
    await harness.fixture.whenStable();
    expect(TestBed.inject(Meta).getTag('name="robots"')).toBeNull();
  });

  it('rechaza campos vacíos', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/herramientas/agua');
    const element = harness.routeNativeElement as HTMLElement;
    element.querySelector('form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await harness.fixture.whenStable();
    expect(element.querySelector('#weight-error')).not.toBeNull();
    expect(element.querySelector('#exerciseHours-error')).not.toBeNull();
    expect(element.querySelector('.result')).toBeNull();
  });

  it('mantiene canonical sin parámetros y aplica noindex en cada tipo de 404', async () => {
    const harness = await RouterTestingHarness.create();
    for (const path of ['/herramientas/no-existe', '/herramientas/otra', '/musculo/no-existe', '/musculo/otra', '/ejercicio/no-existe', '/ejercicio/otra', '/no-existe', '/otra']) {
      await harness.navigateByUrl(`${path}?nivel=avanzado`);
      await harness.fixture.whenStable();
      expect(TestBed.inject(Meta).getTag('name="robots"')?.getAttribute('content')).toBe('noindex, follow');
      expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(SITE_URL + path);
    }
    await harness.navigateByUrl('/herramientas/imc?extra=1');
    await harness.fixture.whenStable();
    expect(TestBed.inject(Meta).getTag('name="robots"')).toBeNull();
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${SITE_URL}/herramientas/imc`);
  });
});
