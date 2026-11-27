import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { GROUPS, type BodyView } from '@pagina-fitness/exercise-data';
import { routes } from '../../app.routes';
import { BodyBackComponent } from './body-back';
import { BodyFrontComponent } from './body-front';
import { MAP_GROUPS } from './groups.generated';
import { STORAGE_KEY } from '../../core/storage.service';

describe('Mapa corporal', () => {
  beforeEach(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('fitness.level.v1');
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('filtra rutinas por músculo y conserva modalidad y nivel al abrirlas', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    const element = harness.routeNativeElement as HTMLElement;
    const objective = element.querySelector<HTMLSelectElement>('#objective')!;
    objective.value = 'biceps';
    objective.dispatchEvent(new Event('change'));
    [...element.querySelectorAll('button')].find(button => button.textContent?.trim() === 'Gym')?.click();
    [...element.querySelectorAll('button')].find(button => button.textContent?.trim() === 'Principiante')?.click();
    await harness.fixture.whenStable();
    const cards = element.querySelectorAll('#rutinas article');
    expect(cards.length).toBe(1);
    expect(cards[0].textContent).toContain('Bíceps');
    expect(cards[0].textContent).toContain('Duración flexible');
    expect(cards[0].textContent).toContain('Principiante');
    expect(cards[0].querySelector('a')?.getAttribute('href')).toBe('/musculo/biceps/gimnasio');
    cards[0].querySelector('a')?.click();
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('en gimnasio');
    expect(harness.routeNativeElement?.querySelector('button[aria-pressed="true"]')?.textContent?.trim()).toBe('Principiante');
  });

  it('utiliza los datos ligeros generados a partir del catálogo actual', () => {
    expect(MAP_GROUPS).toEqual(GROUPS.map(({ name, slug, view, svgRegionId }) => ({ name, slug, view, svgRegionId })));
  });

  for (const [view, component] of [
    ['front', BodyFrontComponent],
    ['back', BodyBackComponent]
  ] as const satisfies readonly (readonly [BodyView, typeof BodyFrontComponent | typeof BodyBackComponent])[]) {
    it(`representa exactamente los grupos de ${view} con enlaces accesibles`, async () => {
      const fixture = TestBed.createComponent(component);
      fixture.detectChanges();
      await fixture.whenStable();
      const element = fixture.nativeElement as HTMLElement;
      const links = [...element.querySelectorAll('svg a')];
      const groups = GROUPS.filter(group => group.view === view);
      expect(links.map(link => link.id).sort()).toEqual(groups.map(group => group.svgRegionId).sort());
      expect(new Set(links.map(link => link.id)).size).toBe(links.length);
      for (const group of groups) {
        const link = links.find(item => item.id === group.svgRegionId);
        expect(link?.getAttribute('href')).toBe(`/musculo/${group.slug}`);
        expect(link?.getAttribute('aria-label')).toBe(group.name);
        expect(link?.querySelector('title')?.textContent).toBe(group.name);
        expect(link?.getAttribute('tabindex')).toBe('0');
        (link as SVGElement).focus();
        expect(document.activeElement).toBe(link);
      }
    });
  }

  it('muestra las dos vistas a la vez, también con el parámetro antiguo', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/?vista=espalda');
    const element = harness.routeNativeElement as HTMLElement;
    expect(element.querySelector('app-body-back svg')).not.toBeNull();
    expect(element.querySelector('app-body-front svg')).not.toBeNull();
    expect(element.querySelectorAll('.view-control button').length).toBe(0);
  });

  it('contiene enlaces alternativos a todos los grupos', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    const element = harness.routeNativeElement as HTMLElement;
    const links = [...element.querySelectorAll('.group-list a')];
    expect(links.length).toBe(GROUPS.length);
    for (const group of GROUPS) {
      expect(links.some(link => link.getAttribute('href') === `/musculo/${group.slug}`)).toBe(true);
    }
  });

  it('mantiene el nombre de la zona enfocada al salir el puntero', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    const element = harness.routeNativeElement as HTMLElement;
    const link = element.querySelector<SVGElement>('svg a');
    expect(link).not.toBeNull();
    link?.dispatchEvent(new Event('focus'));
    link?.dispatchEvent(new Event('mouseenter'));
    link?.dispatchEvent(new Event('mouseleave'));
    await harness.fixture.whenStable();
    expect(element.querySelector('.active-name')?.textContent).toContain(link?.getAttribute('aria-label'));
  });

  it('abre la rutina o la página 404 según el slug', async () => {
    const harness = await RouterTestingHarness.create();
    const group = GROUPS[0];
    await harness.navigateByUrl(`/musculo/${group.slug}`);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(`Rutina de ${group.name} en casa`);
    expect(harness.routeNativeElement?.textContent).toContain(group.seoDescription.split('\n\n')[0]);
    await harness.navigateByUrl('/musculo/no-existe');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Página no encontrada');
  });
});
