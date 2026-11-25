import { InjectionToken } from '@angular/core';

export type ConsentProvider = 'none' | 'tcf' | 'dev-stub';
export type AdPlacement = 'home' | 'routine' | 'tool' | 'exercise' | 'guide';
export const ADS_ENABLED = false;
export const ADSENSE_PUBLISHER_ID = 'ca-pub-XXXXXXXXXXXXXXXX';
export const AD_SLOTS: Readonly<Record<AdPlacement, string>> = {
  home: 'SLOT_HOME', routine: 'SLOT_ROUTINE', tool: 'SLOT_TOOL', exercise: 'SLOT_EXERCISE', guide: 'SLOT_GUIDE'
};
export const CONSENT_PROVIDER: ConsentProvider = 'none';
export const OPEN_TCF_PREFERENCES: ((view: Window) => void) | null = null;

export interface AdsConfig {
  enabled: boolean;
  publisherId: string;
  slots: Readonly<Record<AdPlacement, string>>;
  consentProvider: ConsentProvider;
  openTcfPreferences: ((view: Window) => void) | null;
}

export const ADS_CONFIG = new InjectionToken<AdsConfig>('ADS_CONFIG', {
  providedIn: 'root',
  factory: () => ({
    enabled: ADS_ENABLED, publisherId: ADSENSE_PUBLISHER_ID,
    slots: AD_SLOTS, consentProvider: CONSENT_PROVIDER, openTcfPreferences: OPEN_TCF_PREFERENCES
  })
});

export function adsConfigError(config: AdsConfig): string | null {
  if (!config.enabled) return null;
  if (!/^ca-pub-\d{16}$/.test(config.publisherId)) return 'Configura un ID de editor de AdSense válido.';
  if (config.consentProvider !== 'tcf' || !config.openTcfPreferences) {
    return 'Conecta una CMP real y su método de preferencias antes de activar anuncios.';
  }
  return null;
}
