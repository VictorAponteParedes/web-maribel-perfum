import { create } from 'zustand';
import { WebStoreSettings, WebCampaign } from '../types/webSettings.types';
import {
  webSettingsService,
  DEFAULT_WEB_SETTINGS,
} from '../services/webSettings.service';

interface WebSettingsState {
  settings: WebStoreSettings;
  campaigns: WebCampaign[];
  isLoading: boolean;
  hasLoaded: boolean;
  error: string | null;
  fetchWebSettings: (force?: boolean) => Promise<void>;
  getCleanWhatsAppNumber: () => string;
}

export const useWebSettingsStore = create<WebSettingsState>((set, get) => ({
  settings: DEFAULT_WEB_SETTINGS,
  campaigns: [],
  isLoading: false,
  hasLoaded: false,
  error: null,

  fetchWebSettings: async (force = false) => {
    if (!force && (get().hasLoaded || get().isLoading)) return;

    set({ isLoading: true, error: null });
    try {
      const { settings, activeCampaigns } =
        await webSettingsService.fetchWebSettings();
      set({
        settings,
        campaigns: activeCampaigns,
        isLoading: false,
        hasLoaded: true,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Error al cargar ajustes de la tienda';
      set({ error: message, isLoading: false });
    }
  },

  getCleanWhatsAppNumber: () => {
    const rawNumber = get().settings.whatsappNumber?.trim() ?? '';
    if (!rawNumber) return '';
    // Limpiar espacios, guiones y símbolos
    let clean = rawNumber.replace(/\D/g, '');
    if (!clean) return '';
    // Si empieza con 0 (ej: 0981...), reemplazar el 0 por el código de país Paraguay 595
    if (clean.startsWith('0')) {
      clean = '595' + clean.slice(1);
    } else if (!clean.startsWith('595')) {
      clean = '595' + clean;
    }
    return clean;
  },
}));
