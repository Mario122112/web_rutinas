import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { EXERCISES, GROUPS, getRoutine } from '@pagina-fitness/exercise-data';
import { vi } from 'vitest';
import { STORAGE_KEY } from '../../core/storage.service';
import { routes } from '../../app.routes';
import { formatAmount } from './exercise-display';

describe('Rutinas y ejercicios', () => {
  beforeEach(() => {
    localStorage.removeItem('fitness.level.v1');
    localStorage.removeItem(STORAGE_KEY);
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('navega entre modalidades sin mezclar ejercicios', async () => {
    const harness = await RouterTestingHarness.create();
    const group = GROUPS[0];
    await harness.navigateByUrl(`/musculo/${group.slug}`);
    let element = harness.routeNativeElement as HTMLElement;
    expect([...element.querySelectorAll('.exercise-card')].every(card => card.getAttribute('data-modality') === 'home')).toBe(true);
    const gym = element.querySelector<HTMLAnchorElement>(`a[href="/musculo/${group.slug}/gimnasio"]`);
    expect(gym).not.toBeNull();
    gym?.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe(`/musculo/${group.slug}/gimnasio`);
    element = harness.routeNativeElement as HTMLElement;
    expect([...element.querySelectorAll('.exercise-card')].every(card => card.getAttribute('data-modality') === 'gym')).toBe(true);
    expect(element.querySelector('h1')?.textContent).toBe(`Rutina de ${group.name} en gimnasio`);
  });

  it('actualiza series, repeticiones y descanso al cambiar de nivel', async () => {
    const harness = await RouterTestingHarness.create();
    const group = GROUPS[0];
    await harness.navigateByUrl(`/musculo/${group.slug}`);
    const element = harness.routeNativeElement as HTMLElement;
    const advanced = [...element.querySelectorAll('button')].find(button => button.textContent?.trim() === 'Avanzado');
    advanced?.click();
    await harness.fixture.whenStable();
    const expected = getRoutine(group.slug, 'home', 'advanced').exercises[0];
    const card = element.querySelector(`[data-exercise="${expected.slug}"]`);
    const values = [...(card?.querySelectorAll('.numeric') ?? [])].map(value => value.textContent?.trim());
    expect(values).toEqual([String(expected.sets), formatAmount(expected.repsOrDuration), `${expected.restSeconds} segundos`]);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}').level).toBe('advanced');
  });

  it('restaura el nivel guardado después de la hidratación', async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, level: 'beginner', favorites: [], completed: [] }));
    const harness = await RouterTestingHarness.create();
    const group = GROUPS[0];
    await harness.navigateByUrl(`/musculo/${group.slug}`);
    await harness.fixture.whenStable();
    const element = harness.routeNativeElement as HTMLElement;
    const beginner = [...element.querySelectorAll('button')].find(button => button.textContent?.trim() === 'Principiante');
    expect(beginner?.getAttribute('aria-pressed')).toBe('true');
    expect(element.querySelectorAll('.exercise-card').length).toBe(getRoutine(group.slug, 'home', 'beginner').exercises.length);
  });

  it('avisa si no puede guardar el nivel y conserva la selección', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/musculo/${GROUPS[0].slug}`);
    const element = harness.routeNativeElement as HTMLElement;
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Cuota'); });
    try {
      [...element.querySelectorAll('button')].find(button => button.textContent?.trim() === 'Avanzado')?.click();
      await harness.fixture.whenStable();
      expect(element.querySelector('button[aria-pressed="true"]')?.textContent?.trim()).toBe('Avanzado');
      expect(element.querySelector('[role="status"]')?.textContent).toContain('No se pudieron guardar');
    } finally {
      spy.mockRestore();
    }
  });

  it('actualiza el progreso al marcar, desmarcar y reiniciar', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/musculo/${GROUPS[0].slug}`);
    const element = harness.routeNativeElement as HTMLElement;
    const done = element.querySelector<HTMLButtonElement>('.exercise-card .mark-done');
    done?.click();
    await harness.fixture.whenStable();
    expect(done?.getAttribute('aria-pressed')).toBe('true');
    expect(element.querySelector('progress')?.value).toBe(1);
    done?.click();
    await harness.fixture.whenStable();
    expect(element.querySelector('progress')?.value).toBe(0);
    done?.click();
    [...element.querySelectorAll('button')].find(button => button.textContent?.trim() === 'Reiniciar progreso')?.click();
    await harness.fixture.whenStable();
    expect(done?.getAttribute('aria-pressed')).toBe('false');
    expect(element.querySelector('progress')?.value).toBe(0);
  });

  it('muestra la rutina favorita con su progreso', async () => {
    const harness = await RouterTestingHarness.create();
    const group = GROUPS[0];
    await harness.navigateByUrl(`/musculo/${group.slug}`);
    const element = harness.routeNativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.exercise-card .mark-done')?.click();
    element.querySelector<HTMLButtonElement>('.favorite')?.click();
    await harness.fixture.whenStable();
    await harness.navigateByUrl('/mis-rutinas');
    expect(harness.routeNativeElement?.textContent).toContain(group.name);
    expect(harness.routeNativeElement?.textContent).toContain(`1 de ${getRoutine(group.slug, 'home', 'intermediate').exercises.length} hechos`);
    expect(TestBed.inject(Meta).getTag('name="robots"')?.getAttribute('content')).toBe('noindex, follow');
  });

  it('ignora favoritos con slugs inexistentes al mostrar mis rutinas', async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: 1, level: 'intermediate',
      favorites: [{ group: 'no-existe', modality: 'gym' }], completed: []
    }));
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mis-rutinas');
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement?.textContent).toContain('Aún no tienes rutinas favoritas.');
  });

  it('muestra la ficha de ejercicio y marca como noindex los slugs inexistentes', async () => {
    const harness = await RouterTestingHarness.create();
    const exercise = EXERCISES[0];
    await harness.navigateByUrl(`/ejercicio/${exercise.slug}`);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(exercise.name);
    expect(harness.routeNativeElement?.querySelectorAll('ol li').length).toBe(exercise.steps.length);
    await harness.navigateByUrl('/ejercicio/inexistente');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Página no encontrada');
    expect(TestBed.inject(Meta).getTag('name="robots"')?.getAttribute('content')).toBe('noindex, follow');
    await harness.navigateByUrl(`/musculo/${GROUPS[0].slug}`);
    await harness.fixture.whenStable();
    expect(TestBed.inject(Meta).getTag('name="robots"')).toBeNull();
  });

  it('muestra ilustraciones del movimiento en la rutina y la ficha cuando están disponibles', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/musculo/biceps');
    let element = harness.routeNativeElement as HTMLElement;
    expect(element.querySelector('[data-exercise="curl-biceps-botellas"] img')?.getAttribute('src'))
      .toBe('/exercise-images/bicep-curl/frame-1.svg');
    await harness.navigateByUrl('/ejercicio/curl-biceps-botellas');
    element = harness.routeNativeElement as HTMLElement;
    expect([...element.querySelectorAll('.visual-frames img')].map(img => img.getAttribute('src')))
      .toEqual(['/exercise-images/bicep-curl/frame-1.svg', '/exercise-images/bicep-curl/frame-3.svg']);
    expect(element.textContent).toContain('mancuernas');
    await harness.navigateByUrl('/ejercicio/curl-biceps-banda-pisada');
    element = harness.routeNativeElement as HTMLElement;
    expect([...element.querySelectorAll('.visual-frames img')].map(img => img.getAttribute('src')))
      .toEqual(['/exercise-generated/band-biceps-curl/frame-1.png', '/exercise-generated/band-biceps-curl/frame-3.png']);
    expect(element.querySelector('.image-credit')?.textContent).toContain('generadas con IA');
    await harness.navigateByUrl('/ejercicio/caminata-mancuernas-agarre');
    element = harness.routeNativeElement as HTMLElement;
    expect([...element.querySelectorAll('.visual-frames img')].map(img => img.getAttribute('src')))
      .toEqual(['/exercise-images/farmer-carry/frame-1.svg', '/exercise-images/farmer-carry/frame-3.svg']);
    await harness.navigateByUrl('/ejercicio/curl-predicador-mancuerna');
    element = harness.routeNativeElement as HTMLElement;
    expect([...element.querySelectorAll('.visual-frames img')].map(img => img.getAttribute('src')))
      .toEqual(['/exercise-everkinetic/dumbbell-preacher-curl/frame-1.svg', '/exercise-everkinetic/dumbbell-preacher-curl/frame-3.svg']);
    expect(element.querySelector('.image-credit')?.textContent).toContain('Everkinetic');
    await harness.navigateByUrl('/ejercicio/press-pecho-mancuernas-suelo');
    element = harness.routeNativeElement as HTMLElement;
    expect([...element.querySelectorAll('.visual-frames img')].map(img => img.getAttribute('src')))
      .toEqual(['/exercise-generated/dumbbell-floor-press/frame-1.png', '/exercise-generated/dumbbell-floor-press/frame-3.png']);
    await harness.navigateByUrl('/musculo/pecho');
    element = harness.routeNativeElement as HTMLElement;
    expect(element.querySelector('[data-exercise="press-pecho-banda"] img')?.getAttribute('src'))
      .toBe('/exercise-generated/band-chest-press/frame-1.png');
    await harness.navigateByUrl('/ejercicio/press-pecho-banda');
    element = harness.routeNativeElement as HTMLElement;
    expect([...element.querySelectorAll('.visual-frames img')].map(img => img.getAttribute('src')))
      .toEqual(['/exercise-generated/band-chest-press/frame-1.png', '/exercise-generated/band-chest-press/frame-3.png']);
    expect(element.querySelector('.image-credit')?.textContent).toContain('generadas con IA');
  });

  it('muestra las dos posiciones y el crédito de las ilustraciones CC0', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/musculo/tibiales');
    let element = harness.routeNativeElement as HTMLElement;
    expect(element.querySelector('[data-exercise="elevacion-puntas-pared"] img')?.getAttribute('src'))
      .toBe('/exercise-illustrations/wall-tibialis-raise/frame-1.webp');
    await harness.navigateByUrl('/ejercicio/elevacion-puntas-pared');
    element = harness.routeNativeElement as HTMLElement;
    expect([...element.querySelectorAll('.visual-frames img')].map(img => img.getAttribute('src')))
      .toEqual(['/exercise-illustrations/wall-tibialis-raise/frame-1.webp', '/exercise-illustrations/wall-tibialis-raise/frame-3.webp']);
    expect(element.querySelector('.image-credit')?.textContent).toContain('generadas con IA');
  });
});
