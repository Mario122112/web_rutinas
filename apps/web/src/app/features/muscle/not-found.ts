import { ChangeDetectionStrategy, Component, inject, RESPONSE_INIT } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { SeoService } from '../../core/seo.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `<main class="page"><h1>Página no encontrada</h1>
    <p>No encontramos el grupo o la página que buscas.</p>
    <a routerLink="/">Volver al mapa corporal</a></main>`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotFoundComponent {
  constructor() {
    const response = inject(RESPONSE_INIT, { optional: true });
    if (response) response.status = 404;
    const router = inject(Router);
    const seo = inject(SeoService);
    const apply = (path: string): void => seo.apply({
      path, title: 'Página no encontrada', indexable: false,
      description: 'No encontramos la página solicitada. Vuelve al mapa corporal para explorar grupos musculares, rutinas y herramientas disponibles.'
    });
    apply(router.getCurrentNavigation()?.finalUrl?.toString() ?? router.url);
    router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      takeUntilDestroyed()
    ).subscribe(event => apply(event.urlAfterRedirects));
  }
}
