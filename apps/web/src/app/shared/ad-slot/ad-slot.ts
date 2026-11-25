import { isPlatformBrowser } from '@angular/common';
import {
  afterEveryRender, afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, DOCUMENT,
  effect, ElementRef, inject, InjectionToken, input, isDevMode, PLATFORM_ID, signal
} from '@angular/core';
import { ADS_CONFIG, adsConfigError, type AdPlacement } from '../../core/ads-config';
import { AdScriptService } from '../../core/consent/ad-script.service';
import { ConsentService } from '../../core/consent/consent.service';

type AdFormat = 'auto' | 'rectangle' | 'horizontal' | 'vertical' | 'fluid';
export const AD_PREVIEW = new InjectionToken<boolean>('AD_PREVIEW', {
  providedIn: 'root', factory: () => isDevMode()
});

interface AdWindow extends Window {
  adsbygoogle?: { push(value: object): unknown };
}

@Component({
  selector: 'app-ad-slot',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (eligible() && visible()) {
      <aside class="ad-slot" [class]="'ad-slot format-' + format()" aria-label="Publicidad">
        <span class="ad-label">Publicidad</span>
        <div class="ad-space">
          @if (preview) {
            <div class="ad-unit preview">Vista previa de publicidad — no es un anuncio real</div>
          } @else {
            <ins class="adsbygoogle ad-unit" [attr.data-ad-client]="config.publisherId"
                 [attr.data-ad-slot]="config.slots[placement()]" [attr.data-ad-format]="format()"
                 [attr.data-ad-layout-key]="layoutKey() || null"></ins>
          }
        </div>
        @if (error() || ads.message(); as failure) { <p role="status">{{ failure }}</p> }
      </aside>
    }
  `,
  styleUrl: './ad-slot.scss'
})
export class AdSlotComponent {
  readonly placement = input.required<AdPlacement>();
  readonly format = input.required<AdFormat>();
  readonly layoutKey = input<string>();
  readonly config = inject(ADS_CONFIG);
  readonly preview = inject(AD_PREVIEW);
  private readonly consent = inject(ConsentService);
  readonly ads = inject(AdScriptService);
  private readonly platform = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly hydrated = signal(false);
  readonly visible = signal(false);
  readonly error = signal('');
  private attempted = false;
  private destroyed = false;
  readonly eligible = computed(() => this.hydrated() && isPlatformBrowser(this.platform) &&
    this.config.enabled && this.consent.state() === 'granted' &&
    ((this.preview && this.config.consentProvider === 'dev-stub') ||
      (!adsConfigError(this.config) && (this.preview || /^\d+$/.test(this.config.slots[this.placement()])))));

  constructor() {
    inject(DestroyRef).onDestroy(() => { this.destroyed = true; });
    afterNextRender(() => {
      this.hydrated.set(true);
      if (this.config.enabled && !this.preview && !adsConfigError(this.config) &&
          !/^\d+$/.test(this.config.slots[this.placement()])) {
        console.error('El ID del espacio publicitario no es válido:', this.placement());
      }
    });
    effect(onCleanup => {
      if (!this.eligible()) {
        this.visible.set(false);
        return;
      }
      if (this.attempted) return;
      const view = this.document.defaultView;
      if (!view) return;
      if (!view.IntersectionObserver) {
        this.visible.set(true);
        return;
      }
      const observer = new view.IntersectionObserver(entries => {
        if (!this.destroyed && entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          this.visible.set(true);
        }
      }, { rootMargin: '600px 0px' });
      observer.observe(this.host.nativeElement);
      onCleanup(() => observer.disconnect());
    });
    afterEveryRender(() => {
      if (!this.eligible() || !this.visible() || this.attempted) return;
      if (!this.host.nativeElement.querySelector(this.preview ? '.preview' : 'ins.adsbygoogle')) return;
      this.attempted = true;
      if (this.preview) return;
      if (!this.ads.load()) {
        this.error.set('No se pudo iniciar el anuncio.');
        return;
      }
      const view: AdWindow | null = this.document.defaultView;
      if (!view) {
        this.error.set('No se pudo acceder al entorno de anuncios.');
        return;
      }
      try {
        view.adsbygoogle = view.adsbygoogle || [];
        view.adsbygoogle.push({});
      } catch (error) {
        this.error.set('No se pudo solicitar el anuncio.');
        console.error('Error al solicitar el anuncio.', error);
      }
    });
  }
}
