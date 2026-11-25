import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, DOCUMENT, effect, inject, input, OnDestroy, PLATFORM_ID, signal } from '@angular/core';

@Component({
  selector: 'app-rest-timer',
  template: `
    <div class="timer">
      <p>Descanso: <span class="time">{{ display() }}</span></p>
      <div class="actions">
        <button type="button" (click)="start()" [disabled]="running() || remaining() === 0">Iniciar</button>
        <button type="button" (click)="pause()" [disabled]="!running()">Pausar</button>
        <button type="button" (click)="reset()">Reiniciar</button>
      </div>
      <span class="sr-only" aria-live="polite">{{ announcement() }}</span>
    </div>
  `,
  styles: `
    .timer { margin-top: .75rem; }
    p { margin: 0 0 .35rem; }
    .time { font-variant-numeric: tabular-nums; }
    .actions { display: flex; flex-wrap: wrap; gap: .4rem; }
    button { min-height: 44px; padding: .4rem .7rem; font: inherit; }
    .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RestTimerComponent implements OnDestroy {
  readonly seconds = input.required<number>();
  readonly enabled = input(true);
  private readonly platform = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private interval: ReturnType<typeof setInterval> | undefined;
  private deadline = 0;
  readonly remaining = signal(0);
  readonly running = signal(false);
  readonly announcement = signal('');
  readonly display = computed(() => {
    const remaining = this.remaining();
    return `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;
  });

  constructor() {
    effect(() => {
      const seconds = this.seconds();
      this.enabled();
      this.clear();
      this.remaining.set(seconds);
      this.announcement.set('');
    });
  }

  start(): void {
    if (!isPlatformBrowser(this.platform) || !this.enabled() || this.running() || this.remaining() <= 0) return;
    this.deadline = Date.now() + this.remaining() * 1000;
    this.running.set(true);
    this.announcement.set('');
    this.interval = setInterval(() => this.tick(), 250);
  }

  private tick(): void {
    const before = this.remaining();
    const next = Math.max(0, Math.ceil((this.deadline - Date.now()) / 1000));
    this.remaining.set(next);
    if (next === 0) {
      this.clear();
      this.announcement.set('Descanso terminado.');
      const navigator = this.document.defaultView?.navigator;
      if (navigator && typeof navigator.vibrate === 'function') navigator.vibrate(100);
    } else if (before > 30 && next <= 30) {
      this.announcement.set('Quedan 30 segundos de descanso.');
    } else if (before > 60 && next <= 60) {
      this.announcement.set('Queda un minuto de descanso.');
    }
  }

  pause(): void {
    if (!this.running()) return;
    this.tick();
    this.clear();
  }

  reset(): void {
    this.clear();
    this.remaining.set(this.seconds());
    this.announcement.set('');
  }

  private clear(): void {
    if (this.interval !== undefined) clearInterval(this.interval);
    this.interval = undefined;
    this.running.set(false);
  }

  ngOnDestroy(): void {
    this.clear();
  }
}
