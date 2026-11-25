import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HOME_CRUMB, SeoService } from '../../core/seo.service';
import { AdSlotComponent } from '../../shared/ad-slot/ad-slot';
import { NotFoundComponent } from '../muscle/not-found';
import { GUIDES } from './guide-data';

@Component({
  selector: 'app-guide-page',
  imports: [RouterLink, AdSlotComponent, NotFoundComponent],
  template: `
    @if (guide(); as item) {
      <main class="page">
        <a routerLink="/guias">Volver a las guías</a>
        <h1>{{ item.title }}</h1>
        <p>Publicada: <time [attr.datetime]="item.published">{{ item.published }}</time>
          @if (item.modified) { · Actualizada: <time [attr.datetime]="item.modified">{{ item.modified }}</time> }
        </p>
        <p>{{ item.summary }}</p>
        <p class="notice">Consulta con un profesional si tienes dudas, dolor o una lesión previa antes de entrenar.</p>
        <article class="guide-content">
          @for (section of item.sections; track section.heading; let index = $index) {
            <section>
              <h2>{{ section.heading }}</h2>
              @for (paragraph of section.paragraphs; track $index) { <p>{{ paragraph }}</p> }
              @if (section.subheading) { <h3>{{ section.subheading }}</h3> }
              @if (section.list) { <ul>@for (entry of section.list; track entry) { <li>{{ entry }}</li> }</ul> }
              @for (question of section.questions ?? []; track question.question) {
                <h3>{{ question.question }}</h3>
                <p>{{ question.answer }}</p>
              }
            </section>
            @if (index === 3) {
              @for (routeKey of [item.slug]; track routeKey) {
                <app-ad-slot placement="guide" format="rectangle" />
              }
            }
          }
        </article>
        <section>
          <h2>Rutinas y herramientas relacionadas</h2>
          <ul>@for (link of item.links; track link.path) { <li><a [routerLink]="link.path">{{ link.label }}</a></li> }</ul>
        </section>
      </main>
    } @else {
      <app-not-found />
    }
  `,
  styles: `main { max-width: 70ch; } section { margin-top: 2rem; }`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GuidePageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  readonly guide = computed(() => GUIDES.find(item => item.slug === this.params().get('slug')));

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const guide = this.guide();
      if (!guide) return;
      const path = `/guias/${guide.slug}`;
      seo.apply({
        path, title: guide.title, description: guide.description,
        breadcrumbs: [HOME_CRUMB, { name: 'Guías', path: '/guias' }, { name: guide.title, path }],
        article: { headline: guide.title, datePublished: guide.published, dateModified: guide.modified }
      });
    });
  }
}
