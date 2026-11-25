import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MAP_GROUPS } from './groups.generated';
import { BodyBackComponent } from './body-back';
import { BodyFrontComponent } from './body-front';

@Component({
  selector: 'app-body-map',
  imports: [BodyBackComponent, BodyFrontComponent, RouterLink],
  templateUrl: './body-map.html',
  styleUrl: './body-map.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BodyMapComponent {
  readonly activeName = signal('');
  readonly frontGroups = MAP_GROUPS.filter(group => group.view === 'front');
  readonly backGroups = MAP_GROUPS.filter(group => group.view === 'back');
}
