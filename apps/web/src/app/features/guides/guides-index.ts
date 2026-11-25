import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HOME_CRUMB, SeoService } from '../../core/seo.service';
import { GUIDES } from './guide-data';

@Component({
  selector: 'app-guides-index',
  imports: [RouterLink],
  template: `<main class="page">
    <h1>Guías de entrenamiento</h1>
    <p>Consulta ideas prácticas y orientativas para organizar tu entrenamiento y conocer mejor los ejercicios.</p>
    @for (guide of guides; track guide.slug) {
      <article><h2><a [routerLink]="['/guias', guide.slug]">{{ guide.title }}</a></h2><p>{{ guide.summary }}</p></article>
    }
    <p class="notice">Consulta con un profesional antes de comenzar si tienes dudas sobre tu salud o tu entrenamiento.</p>
  </main>`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GuidesIndexComponent {
  readonly guides = GUIDES;
  constructor() {
    inject(SeoService).apply({
      path: '/guias', title: 'Guías de entrenamiento',
      description: 'Explora guías prácticas de entrenamiento, con ideas para organizar tus sesiones, conocer ejercicios y adaptar la actividad a tu experiencia.',
      breadcrumbs: [HOME_CRUMB, { name: 'Guías', path: '/guias' }]
    });
  }
}
