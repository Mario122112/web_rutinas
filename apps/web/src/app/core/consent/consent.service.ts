import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, DestroyRef, DOCUMENT, inject, Injectable, isDevMode, PLATFORM_ID, signal, type Signal } from '@angular/core';
import { ADS_CONFIG, adsConfigError } from '../ads-config';

export type ConsentState = 'unknown' | 'granted' | 'denied' | 'partial';
export interface ConsentPort {
  readonly state: Signal<ConsentState>;
  openPreferences(): void;
}
type ConsentValue = 'granted' | 'denied';
interface ConsentMode {
  ad_storage: ConsentValue;
  ad_user_data: ConsentValue;
  ad_personalization: ConsentValue;
  analytics_storage: ConsentValue;
}
type TcfCallback = (data: unknown, success: boolean) => void;
interface TcfApi {
  (command: 'addEventListener', version: 2, callback: TcfCallback): void;
  (command: 'removeEventListener', version: 2, callback: (success: boolean) => void, listenerId: number): void;
}
interface ConsentWindow extends Window {
  __tcfapi?: TcfApi;
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __fitnessConsentDefaultSet?: boolean;
}
const denied: ConsentMode = {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied'
};
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const entry = (value: unknown, key: number): unknown => isRecord(value) ? value[String(key)] : undefined;

function tcfDecision(data: Record<string, unknown>): { state: ConsentState; mode: ConsentMode } {
  if (data['gdprApplies'] !== true || data['cmpStatus'] !== 'loaded' || data['isServiceSpecific'] !== true ||
      data['purposeOneTreatment'] !== false ||
      typeof data['tcString'] !== 'string' || !data['tcString']) return { state: 'denied', mode: denied };
  const purpose = data['purpose'];
  const vendor = data['vendor'];
  if (!isRecord(purpose) || !isRecord(vendor)) return { state: 'denied', mode: denied };
  const publisher = data['publisher'];
  if (publisher !== undefined && !isRecord(publisher)) return { state: 'denied', mode: denied };
  const restrictions = isRecord(publisher) ? publisher['restrictions'] : undefined;
  if (restrictions !== undefined && !isRecord(restrictions)) return { state: 'denied', mode: denied };
  if (isRecord(restrictions) && Object.values(restrictions).some(value => !isRecord(value))) {
    return { state: 'denied', mode: denied };
  }
  if (entry(vendor['disclosedVendors'], 755) !== true) return { state: 'denied', mode: denied };
  const consent = (id: number): boolean =>
    entry(purpose['consents'], id) === true && entry(vendor['consents'], 755) === true;
  const legitimateInterest = (id: number): boolean =>
    entry(purpose['legitimateInterests'], id) === true && entry(vendor['legitimateInterests'], 755) === true;
  const restriction = (id: number): unknown => entry(entry(restrictions, id), 755);
  const consentAllowed = (id: number): boolean => {
    const r = restriction(id);
    return (r === undefined || r === 1) && consent(id);
  };
  const flexibleAllowed = (id: number): boolean => {
    const r = restriction(id);
    if (r === 0 || (r !== undefined && r !== 1 && r !== 2)) return false;
    if (r === 1) return consent(id);
    if (r === 2) return legitimateInterest(id);
    return consent(id) || legitimateInterest(id);
  };
  const storage = consentAllowed(1);
  const personalized = storage && consentAllowed(3) && consentAllowed(4);
  const allowed = personalized && [2, 7, 9, 10].every(flexibleAllowed);
  const mode: ConsentMode = {
    ad_storage: storage ? 'granted' : 'denied',
    ad_user_data: storage && flexibleAllowed(7) ? 'granted' : 'denied',
    ad_personalization: personalized ? 'granted' : 'denied',
    analytics_storage: 'denied'
  };
  return { state: allowed ? 'granted' : storage ? 'partial' : 'denied', mode };
}

@Injectable({ providedIn: 'root' })
export class ConsentService implements ConsentPort {
  private readonly config = inject(ADS_CONFIG);
  private readonly platform = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly stateValue = signal<ConsentState>('unknown');
  private readonly preferencesValue = signal(false);
  private readonly messageValue = signal('');
  private view: ConsentWindow | null = null;
  private api: TcfApi | undefined;
  private listenerId: number | undefined;
  private timer: number | undefined;
  private destroyed = false;
  readonly state = this.stateValue.asReadonly();
  readonly preferencesAvailable = this.preferencesValue.asReadonly();
  readonly message = this.messageValue.asReadonly();

  constructor() {
    afterNextRender(() => this.initialize());
    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      if (this.timer !== undefined) this.view?.clearTimeout(this.timer);
      if (this.api && this.listenerId !== undefined) {
        try {
          this.api('removeEventListener', 2, success => {
            if (!success && isDevMode()) console.warn('La CMP no pudo retirar el observador TCF.');
          }, this.listenerId);
        } catch (error) {
          if (isDevMode()) console.warn('No se pudo retirar el observador TCF.', error);
        }
      }
    });
  }

  private initialize(): void {
    if (!isPlatformBrowser(this.platform)) return;
    this.view = this.document.defaultView as ConsentWindow | null;
    if (!this.view) {
      this.stateValue.set('denied');
      this.messageValue.set('No se pudo acceder al entorno de consentimiento.');
      return;
    }
    const configError = adsConfigError(this.config);
    if (configError && isDevMode()) console.warn(configError);
    if (this.config.enabled) this.setDefault();
    if (this.config.consentProvider === 'dev-stub' && isDevMode()) {
      this.preferencesValue.set(true);
      return;
    }
    if (this.config.consentProvider !== 'tcf' || !this.config.openTcfPreferences) {
      this.stateValue.set('denied');
      return;
    }
    this.api = this.view.__tcfapi;
    if (typeof this.api !== 'function') {
      this.stateValue.set('denied');
      this.messageValue.set('La plataforma de consentimiento no está disponible.');
      return;
    }
    this.preferencesValue.set(true);
    this.timer = this.view.setTimeout(() => {
      this.timer = undefined;
      this.deny('La plataforma de consentimiento no ha respondido.');
    }, 1000);
    try {
      this.api('addEventListener', 2, (data, success) => this.receive(data, success));
    } catch (error) {
      this.deny('No se pudo consultar la plataforma de consentimiento.');
      if (isDevMode()) console.warn('Error de la API TCF.', error);
    }
  }

  private setDefault(): void {
    const view = this.view;
    if (!view || view.__fitnessConsentDefaultSet) return;
    view.dataLayer = view.dataLayer || [];
    if (!view.gtag) {
      view.gtag = function (..._args: unknown[]): void {
        view.dataLayer?.push(arguments);
      };
    }
    view.gtag('consent', 'default', { ...denied });
    view.__fitnessConsentDefaultSet = true;
  }

  private updateMode(mode: ConsentMode): void {
    if (this.config.enabled && this.view?.gtag && this.view.__fitnessConsentDefaultSet) {
      this.view.gtag('consent', 'update', { ...mode });
    }
  }

  private deny(message: string): void {
    if (this.destroyed) return;
    if (this.timer !== undefined) this.view?.clearTimeout(this.timer);
    this.timer = undefined;
    this.stateValue.set('denied');
    this.messageValue.set(message);
    this.updateMode(denied);
  }

  private receive(value: unknown, success: boolean): void {
    if (this.destroyed) return;
    if (!success || !isRecord(value)) {
      this.deny('La plataforma de consentimiento ha devuelto una respuesta inválida.');
      return;
    }
    if (typeof value['listenerId'] === 'number') this.listenerId = value['listenerId'];
    if (value['cmpStatus'] === 'error') {
      this.deny('La plataforma de consentimiento ha comunicado un error.');
      return;
    }
    const status = value['eventStatus'];
    if (status === 'cmpuishown') {
      this.stateValue.set('unknown');
      this.updateMode(denied);
      return;
    }
    if (status !== 'tcloaded' && status !== 'useractioncomplete') {
      if (value['cmpStatus'] === 'stub' || value['cmpStatus'] === 'loading') {
        this.stateValue.set('unknown');
        this.updateMode(denied);
      } else {
        this.deny('La plataforma de consentimiento ha devuelto un estado inválido.');
      }
      return;
    }
    if (this.timer !== undefined) this.view?.clearTimeout(this.timer);
    this.timer = undefined;
    const decision = tcfDecision(value);
    this.stateValue.set(decision.state);
    this.messageValue.set('');
    this.updateMode(decision.mode);
  }

  openPreferences(): void {
    if (!isPlatformBrowser(this.platform) || !this.view || !this.preferencesValue()) return;
    if (this.config.consentProvider === 'dev-stub' && isDevMode()) {
      this.messageValue.set('Modo de pruebas: cambia el estado con setDevState.');
      return;
    }
    try {
      if (!this.config.openTcfPreferences) throw new Error('Método de preferencias no configurado.');
      this.config.openTcfPreferences(this.view);
    } catch (error) {
      this.deny('No se pudieron abrir las preferencias de consentimiento.');
      if (isDevMode()) console.warn('Error al abrir preferencias de la CMP.', error);
    }
  }

  setDevState(state: ConsentState): void {
    if (!isPlatformBrowser(this.platform) || !isDevMode() || this.config.consentProvider !== 'dev-stub') return;
    this.stateValue.set(state);
    this.messageValue.set('');
    this.updateMode(state === 'granted'
      ? { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'denied' }
      : denied);
  }
}
