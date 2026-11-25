import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';
import { PUBLISHED_ROUTES, type RouteKind } from './core/seo-routes';

const staticPath = (kind: RouteKind): string => {
  const route = PUBLISHED_ROUTES.find(item => item.kind === kind);
  if (!route) throw new Error(`Falta la ruta ${kind}`);
  return route.path.slice(1);
};
const params = (kind: RouteKind): { slug: string }[] => PUBLISHED_ROUTES
  .filter(item => item.kind === kind)
  .map(item => {
    if (!item.slug) throw new Error(`Falta el slug de ${item.path}`);
    return { slug: item.slug };
  });

export const serverRoutes: ServerRoute[] = [
  ...PUBLISHED_ROUTES.filter(route => route.kind === 'legal').map((route): ServerRoute => ({
    path: route.path.slice(1), renderMode: RenderMode.Prerender
  })),
  { path: staticPath('guides-index'), renderMode: RenderMode.Prerender },
  {
    path: 'guias/:slug', renderMode: RenderMode.Prerender, fallback: PrerenderFallback.Server,
    async getPrerenderParams() { return params('guide'); }
  },
  { path: staticPath('home'), renderMode: RenderMode.Prerender },
  { path: staticPath('my-routines'), renderMode: RenderMode.Prerender },
  { path: staticPath('tools-index'), renderMode: RenderMode.Prerender },
  {
    path: 'herramientas/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Server,
    async getPrerenderParams() {
      return params('tool');
    }
  },
  {
    path: 'musculo/:slug/gimnasio',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Server,
    async getPrerenderParams() {
      return params('routine-gym');
    }
  },
  {
    path: 'musculo/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Server,
    async getPrerenderParams() {
      return params('routine-home');
    }
  },
  {
    path: 'ejercicio/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Server,
    async getPrerenderParams() {
      return params('exercise');
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Server
  }
];
