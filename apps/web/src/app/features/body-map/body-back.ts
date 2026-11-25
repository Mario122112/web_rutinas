import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { BodyDiagramComponent } from './body-diagram';
import { BACK_REGIONS } from './body-back.svg';
import { resolveRegions } from './body-regions';

@Component({
  selector: 'app-body-back',
  imports: [BodyDiagramComponent],
  template: `<app-body-diagram [regions]="regions" description="Mapa corporal de espalda" view="back"
    (activeChange)="activeChange.emit($event)" />`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BodyBackComponent {
  readonly regions = resolveRegions(BACK_REGIONS);
  readonly activeChange = output<string>();
}
