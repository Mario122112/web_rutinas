import { isPlatformBrowser } from '@angular/common';
import { DOCUMENT, inject, Injectable, isDevMode, PLATFORM_ID, signal } from '@angular/core';
import { ADS_CONFIG, adsConfigError } from '../ads-config';
import { ConsentService } from './consent.service';

@Injectable({ providedIn: 'root' })
export class AdScriptService {
  private readonly config = inject(ADS_CONFIG);
  private readonly platform = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly consent = inject(ConsentService);
  private script: HTMLScriptElement | undefined;
  private readonly messageValue = signal('');
  readonly message = this.messageValue.asReadonly();

  load(): boolean {
    if (!isPlatformBrowser(this.platform) || !this.config.enabled || adsConfigError(this.config) ||
        this.consent.state() !== 'granted') return false;
    if (this.script) return true;
    this.messageValue.set('');
    const script = this.document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(this.config.publisherId)}`;
    script.addEventListener('error', () => {
      script.remove();
      this.script = undefined;
      this.messageValue.set('No se pudo cargar el script de anuncios.');
      if (isDevMode()) console.warn('No se pudo cargar el script de AdSense.');
    });
    this.document.head.appendChild(script);
    this.script = script;
    return true;
  }
}
