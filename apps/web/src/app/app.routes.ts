import { Routes } from '@angular/router';
import { LEGAL_PAGES } from './features/legal/legal-pages';

export const routes: Routes = [
  ...LEGAL_PAGES.map(page => ({
    path: page.slug, data: { slug: page.slug },
    loadComponent: () => import('./features/legal/legal-page').then(module => module.LegalPageComponent)
  })),
  {
    path: 'guias',
    loadComponent: () => import('./features/guides/guides-index').then(module => module.GuidesIndexComponent)
  },
  {
    path: 'guias/:slug',
    loadComponent: () => import('./features/guides/guide-page').then(module => module.GuidePageComponent)
  },
  {
    path: '',
    loadComponent: () => import('./features/body-map/home').then(module => module.Home)
  },
  {
    path: 'mis-rutinas',
    loadComponent: () => import('./features/my-routines/my-routines').then(module => module.MyRoutinesComponent)
  },
  {
    path: 'herramientas',
    loadComponent: () => import('./features/tools/tools-index').then(module => module.ToolsIndexComponent)
  },
  {
    path: 'herramientas/:slug',
    loadComponent: () => import('./features/tools/tool-page').then(module => module.ToolPageComponent)
  },
  {
    path: 'musculo/:slug/gimnasio',
    data: { modality: 'gym' },
    loadComponent: () => import('./features/routine/routine-page').then(module => module.RoutinePageComponent)
  },
  {
    path: 'musculo/:slug',
    data: { modality: 'home' },
    loadComponent: () => import('./features/routine/routine-page').then(module => module.RoutinePageComponent)
  },
  {
    path: 'ejercicio/:slug',
    loadComponent: () => import('./features/exercise/exercise-page').then(module => module.ExercisePageComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./features/muscle/not-found').then(module => module.NotFoundComponent)
  }
];
