import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getGroup, getRoutine } from '@pagina-fitness/exercise-data';
import { StorageService } from '../../core/storage.service';
import { HOME_CRUMB, SeoService } from '../../core/seo.service';

@Component({
  selector: 'app-my-routines',
  imports: [RouterLink],
  template: `
    <main class="page">
      <h1>Mis rutinas</h1>
      <p>Las rutinas favoritas y el progreso se guardan en este navegador.</p>
      <p role="status">{{ storage.message() }}</p>
      @if (items().length === 0) {
        <p>Aún no tienes rutinas favoritas.</p>
        <a routerLink="/">Explorar grupos musculares</a>
      } @else {
        <ul>
          @for (item of items(); track item.group.slug + item.modality) {
            <li>
              <a [routerLink]="item.modality === 'home' ? ['/musculo', item.group.slug] : ['/musculo', item.group.slug, 'gimnasio']">
                {{ item.group.name }} {{ item.modality === 'home' ? 'en casa' : 'en gimnasio' }}
              </a>
              <span> — {{ item.done }} de {{ item.total }} hechos</span>
            </li>
          }
        </ul>
      }
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MyRoutinesComponent {
  readonly storage = inject(StorageService);
  readonly items = computed(() => this.storage.favorites().flatMap(key => {
    const group = getGroup(key.group);
    if (!group) return [];
    const routine = getRoutine(group.slug, key.modality, this.storage.level());
    const done = routine.exercises.filter(exercise =>
      this.storage.isCompleted({ ...key, exercise: exercise.slug })).length;
    return [{ ...key, group, done, total: routine.exercises.length }];
  }));

  constructor() {
    inject(SeoService).apply({
      path: '/mis-rutinas', title: 'Mis rutinas', indexable: false,
      description: 'Consulta tus rutinas favoritas y su progreso en este navegador. Tus datos permanecen en el dispositivo y puedes reiniciar el progreso.',
      breadcrumbs: [HOME_CRUMB, { name: 'Mis rutinas', path: '/mis-rutinas' }]
    });
  }
}
