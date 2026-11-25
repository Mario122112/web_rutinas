import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, DOCUMENT, effect, inject, PLATFORM_ID } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { getGroup, getRoutine, type Level, type Modality } from '@pagina-fitness/exercise-data';
import { NotFoundComponent } from '../muscle/not-found';
import { StorageService } from '../../core/storage.service';
import { RestTimerComponent } from '../../shared/rest-timer/rest-timer';
import { formatAmount, LEVEL_LABELS, requireGroup } from './exercise-display';
import { HOME_CRUMB, SeoService } from '../../core/seo.service';
import { AdSlotComponent } from '../../shared/ad-slot/ad-slot';
import { exerciseImage, exerciseImageFrame } from '../exercise/exercise-images';

const LEVELS: readonly Level[] = ['beginner', 'intermediate', 'advanced'];

@Component({
  selector: 'app-routine-page',
  imports: [RouterLink, NotFoundComponent, RestTimerComponent, AdSlotComponent],
  templateUrl: './routine-page.html',
  styleUrl: './routine-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RoutinePageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  readonly storage = inject(StorageService);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  private readonly data = toSignal(this.route.data, { initialValue: this.route.snapshot.data });
  readonly group = computed(() => getGroup(this.params().get('slug') ?? ''));
  readonly modality = computed<Modality>(() => this.data()['modality'] === 'gym' ? 'gym' : 'home');
  readonly level = this.storage.level;
  readonly levels = LEVELS;
  readonly labels = LEVEL_LABELS;
  readonly formatAmount = formatAmount;
  readonly requireGroup = requireGroup;
  readonly exerciseImage = exerciseImage;
  readonly exerciseImageFrame = exerciseImageFrame;
  readonly routine = computed(() => {
    const group = this.group();
    return group ? getRoutine(group.slug, this.modality(), this.level()) : undefined;
  });
  readonly slots = computed(() => {
    const group = this.group();
    const current = this.routine();
    if (!group || !current) return [];
    return getRoutine(group.slug, this.modality(), 'advanced').exercises.map(exercise => ({
      fallback: exercise,
      selected: current.exercises.find(item => item.slug === exercise.slug)
    }));
  });
  readonly routineKey = computed(() => ({ group: this.group()?.slug ?? '', modality: this.modality() }));
  readonly doneCount = computed(() => {
    const key = this.routineKey();
    return this.routine()?.exercises.filter(exercise =>
      this.storage.isCompleted({ ...key, exercise: exercise.slug })).length ?? 0;
  });

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const group = this.group();
      if (!group) return;
      const location = this.modality() === 'home' ? 'en casa' : 'en gimnasio';
      const base = `/musculo/${group.slug}`;
      const path = this.modality() === 'home' ? base : `${base}/gimnasio`;
      seo.apply({
        path, title: `Rutina ${this.modality() === 'home' ? 'casa' : 'gimnasio'}: ${group.name}`,
        description: `Rutina de ${group.name} ${location}. ${group.shortDescription} Consulta ejercicios, material y pautas para entrenar con control.`,
        breadcrumbs: [HOME_CRUMB, { name: group.name, path: base },
          ...(this.modality() === 'gym' ? [{ name: 'Gimnasio', path }] : [])]
      });
    });

  }

  selectLevel(level: Level): void {
    this.storage.setLevel(level);
  }

  print(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.document.defaultView?.print();
  }
}
