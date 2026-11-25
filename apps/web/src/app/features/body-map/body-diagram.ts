import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { BodyRegion } from './body-regions';

@Component({
  selector: 'app-body-diagram',
  imports: [RouterLink],
  templateUrl: './body-diagram.html',
  styleUrl: './body-diagram.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BodyDiagramComponent {
  readonly regions = input.required<readonly BodyRegion[]>();
  readonly description = input.required<string>();
  readonly view = input.required<'front' | 'back'>();
  readonly activeChange = output<string>();
  private readonly hovered = signal('');
  private readonly focused = signal('');

  setHovered(name: string): void {
    this.hovered.set(name);
    this.activeChange.emit(this.focused() || this.hovered());
  }

  setFocused(name: string): void {
    this.focused.set(name);
    this.activeChange.emit(this.focused() || this.hovered());
  }
}
