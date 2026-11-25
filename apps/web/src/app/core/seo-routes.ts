import { EXERCISES, GROUPS } from '@pagina-fitness/exercise-data';
import { TOOLS } from '@pagina-fitness/fitness-calculators';
import { LEGAL_PAGES } from '../features/legal/legal-pages.ts';
import { GUIDES } from '../features/guides/guide-data.ts';

export type RouteKind = 'home' | 'my-routines' | 'tools-index' | 'tool' | 'routine-home' | 'routine-gym' | 'exercise' | 'legal' | 'guides-index' | 'guide';
export interface PublishedRoute {
  path: string;
  kind: RouteKind;
  indexable: boolean;
  slug?: string;
}

export const PUBLISHED_ROUTES: readonly PublishedRoute[] = [
  { path: '/', kind: 'home', indexable: true },
  { path: '/mis-rutinas', kind: 'my-routines', indexable: false },
  { path: '/herramientas', kind: 'tools-index', indexable: true },
  { path: '/guias', kind: 'guides-index', indexable: true },
  ...LEGAL_PAGES.map(page => ({ path: `/${page.slug}`, kind: 'legal' as const, indexable: true, slug: page.slug })),
  ...GUIDES.map(guide => ({ path: `/guias/${guide.slug}`, kind: 'guide' as const, indexable: true, slug: guide.slug })),
  ...TOOLS.map(tool => ({ path: `/herramientas/${tool.slug}`, kind: 'tool' as const, indexable: true, slug: tool.slug })),
  ...GROUPS.flatMap(group => [
    { path: `/musculo/${group.slug}`, kind: 'routine-home' as const, indexable: true, slug: group.slug },
    { path: `/musculo/${group.slug}/gimnasio`, kind: 'routine-gym' as const, indexable: true, slug: group.slug }
  ]),
  ...EXERCISES.map(exercise => ({ path: `/ejercicio/${exercise.slug}`, kind: 'exercise' as const, indexable: true, slug: exercise.slug }))
];
