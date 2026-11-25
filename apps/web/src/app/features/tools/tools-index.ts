import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TOOLS } from '@pagina-fitness/fitness-calculators';
import { HOME_CRUMB, SeoService } from '../../core/seo.service';

@Component({
  selector: 'app-tools-index',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="page">
      <h1>Calculadoras y herramientas</h1>
      <p>Explora estimaciones orientativas para conocer mejor el contexto de tu entrenamiento.</p>
      <div class="tools">
        @for (tool of tools; track tool.slug) {
          <article>
            <h2><a [routerLink]="['/herramientas', tool.slug]">{{ tool.name }}</a></h2>
            <p>{{ tool.description }}</p>
          </article>
        }
      </div>
      <p class="notice">Consulta con un profesional antes de tomar decisiones sobre salud o entrenamiento.</p>
    </main>
  `,
  styles: `.tools { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: 1rem; }
    article { padding: 1rem; border: 1px solid var(--border); border-radius: .8rem; background: var(--surface); }
    h2 { font-size: 1.2rem; }`
})
export class ToolsIndexComponent {
  readonly tools = TOOLS;
  constructor() {
    inject(SeoService).apply({
      path: '/herramientas', title: 'Calculadoras y herramientas',
      description: 'Explora calculadoras orientativas de IMC, calorías y macros, fuerza estimada y agua diaria para contextualizar tu entrenamiento.',
      breadcrumbs: [HOME_CRUMB, { name: 'Herramientas', path: '/herramientas' }]
    });
  }
}
