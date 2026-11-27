import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { type Level, type Modality } from '@pagina-fitness/exercise-data';
import { ArrowDown, ArrowUpRight, Clock3, Dumbbell, LucideAngularModule, Target } from 'lucide-angular';
import { SeoService } from '../../core/seo.service';
import { StorageService } from '../../core/storage.service';
import { BodyMapComponent } from './body-map';
import { RouterLink } from '@angular/router';
import { AdSlotComponent } from '../../shared/ad-slot/ad-slot';
import { MAP_GROUPS } from './groups.generated';
import { LEVEL_LABELS } from '../routine/exercise-display';

@Component({
  selector: 'app-home',
  imports: [BodyMapComponent, RouterLink, AdSlotComponent, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html'
})
export class Home {
  readonly storage = inject(StorageService);
  readonly modality = signal<Modality>('home');
  readonly objective = signal('all');
  readonly groups = MAP_GROUPS;
  readonly filteredGroups = computed(() => this.groups.filter(group => this.objective() === 'all' || group.slug === this.objective()));
  readonly levels: readonly Level[] = ['beginner', 'intermediate', 'advanced'];
  readonly labels = LEVEL_LABELS;
  readonly arrowDown = ArrowDown;
  readonly arrowUpRight = ArrowUpRight;
  readonly clock = Clock3;
  readonly dumbbell = Dumbbell;
  readonly target = Target;

  constructor() {
    inject(SeoService).apply({
      path: '/',
      title: 'Mapa corporal y grupos musculares',
      description: 'Explora el mapa corporal de frente y espalda, conoce los grupos musculares y consulta rutinas y herramientas orientativas de entrenamiento.'
    });
  }
}
