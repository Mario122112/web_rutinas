import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EXERCISES, getExercise } from '@pagina-fitness/exercise-data';
import { NotFoundComponent } from '../muscle/not-found';
import { formatAmount, LEVEL_LABELS, modalityLabel, requireGroup } from '../routine/exercise-display';
import { HOME_CRUMB, SeoService } from '../../core/seo.service';
import { AdSlotComponent } from '../../shared/ad-slot/ad-slot';
import { exerciseImage, exerciseImageFrame } from './exercise-images';

@Component({
  selector: 'app-exercise-page',
  imports: [RouterLink, NotFoundComponent, AdSlotComponent],
  templateUrl: './exercise-page.html',
  styleUrl: './exercise-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExercisePageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  readonly exercise = computed(() => getExercise(this.params().get('slug') ?? ''));
  readonly others = computed(() => {
    const exercise = this.exercise();
    return exercise ? EXERCISES.filter(item => item.primaryGroup === exercise.primaryGroup &&
      item.modality === exercise.modality && item.slug !== exercise.slug).slice(0, 5) : [];
  });
  readonly labels = LEVEL_LABELS;
  readonly formatAmount = formatAmount;
  readonly modalityLabel = modalityLabel;
  readonly requireGroup = requireGroup;
  readonly exerciseImage = exerciseImage;
  readonly exerciseImageFrame = exerciseImageFrame;

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const exercise = this.exercise();
      if (!exercise) return;
      const group = requireGroup(exercise.primaryGroup);
      const path = `/ejercicio/${exercise.slug}`;
      seo.apply({
        path, title: exercise.name,
        description: `Aprende a realizar ${exercise.name} para ${group.name}: consulta pasos, material, errores frecuentes y consejos para practicar con control.`,
        breadcrumbs: [HOME_CRUMB, { name: group.name, path: `/musculo/${group.slug}` }, { name: exercise.name, path }]
      });
    });
  }
}
