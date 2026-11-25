import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { BodyDiagramComponent } from './body-diagram';
import { FRONT_REGIONS } from './body-front.svg';
import { resolveRegions } from './body-regions';

@Component({
  selector: 'app-body-front',
  imports: [BodyDiagramComponent],
  template: `<app-body-diagram [regions]="regions" description="Mapa corporal de frente" view="front"
    (activeChange)="activeChange.emit($event)" />`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BodyFrontComponent {
  readonly regions = resolveRegions(FRONT_REGIONS);
  readonly activeChange = output<string>();
}
