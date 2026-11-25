import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LEGAL_CONFIG } from '../../core/legal-config';
import { ConsentService } from '../../core/consent/consent.service';
import { HOME_CRUMB, SeoService } from '../../core/seo.service';
import { LEGAL_PAGES, type LegalSlug } from './legal-pages';

@Component({
  selector: 'app-legal-page',
  imports: [RouterLink],
  templateUrl: './legal-page.html',
  styles: `main { max-width: 70ch; } section { margin-top: 2rem; }
    table { width: 100%; border-collapse: collapse; } th, td { padding: .5rem; border: 1px solid var(--border); text-align: left; vertical-align: top; }
    .table-wrap { overflow-x: auto; } button { font: inherit; }`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LegalPageComponent {
  private readonly route = inject(ActivatedRoute);
  readonly slug: LegalSlug = this.route.snapshot.data['slug'];
  readonly page = LEGAL_PAGES.find(item => item.slug === this.slug);
  readonly legal = LEGAL_CONFIG;
  readonly consent = inject(ConsentService);

  constructor() {
    if (!this.page) throw new Error(`Página legal desconocida: ${this.slug}`);
    inject(SeoService).apply({
      path: `/${this.slug}`, title: this.page.title, description: this.page.description,
      breadcrumbs: [HOME_CRUMB, { name: this.page.title, path: `/${this.slug}` }]
    });
  }
}
