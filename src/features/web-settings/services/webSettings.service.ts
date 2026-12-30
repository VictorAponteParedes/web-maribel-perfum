import { httpClient } from '@/lib/httpClient';
import { WebStoreSettings, WebCampaign } from '../types/webSettings.types';

export interface WebSettingsResponse {
  settings: WebStoreSettings;
  activeCampaigns: WebCampaign[];
}

export const DEFAULT_WEB_SETTINGS: WebStoreSettings = {
  tradeName: '',
  storeBio: '',
  whatsappNumber: '',
  businessPhone: '',
  storeAddress: '',
  city: '',
  country: '',
  mapsUrl: '',
  openingHours: '',
  instagramUrl: '',
  facebookUrl: '',
  tiktokUrl: '',
  logoUrl: '',
  footerCopyright: '',
  announcementText: '',
  announcementActive: false,
  freeShippingThreshold: 0,
  showStockInWeb: true,
  lowStockThreshold: 0,
  blockOutOfStockOrders: true,
  bankDetails: [],
  deliveryRates: [],
};

export const webSettingsService = {
  fetchWebSettings: async (): Promise<WebSettingsResponse> => {
    const response = await httpClient.get('/web-settings');
    const raw = response.data?.data ?? response.data ?? {};

    const rawSettings = raw.settings ?? raw ?? {};
    const settings: WebStoreSettings = {
      tradeName: rawSettings.tradeName ?? '',
      storeBio: rawSettings.storeBio ?? '',
      whatsappNumber: rawSettings.whatsappNumber ?? '',
      businessPhone: rawSettings.businessPhone ?? '',
      storeAddress: rawSettings.storeAddress ?? '',
      city: rawSettings.city ?? '',
      country: rawSettings.country ?? '',
      mapsUrl: rawSettings.mapsUrl ?? '',
      openingHours: rawSettings.openingHours ?? '',
      instagramUrl: rawSettings.instagramUrl ?? '',
      facebookUrl: rawSettings.facebookUrl ?? '',
      tiktokUrl: rawSettings.tiktokUrl ?? '',
      logoUrl: rawSettings.logoUrl ?? '',
      footerCopyright: rawSettings.footerCopyright ?? '',
      announcementText: rawSettings.announcementText ?? '',
      announcementActive: Boolean(rawSettings.announcementActive ?? false),
      freeShippingThreshold:
        rawSettings.freeShippingThreshold !== undefined &&
        rawSettings.freeShippingThreshold !== null
          ? Number(rawSettings.freeShippingThreshold)
          : 0,
      showStockInWeb:
        rawSettings.showStockInWeb !== undefined
          ? Boolean(rawSettings.showStockInWeb)
          : true,
      lowStockThreshold:
        rawSettings.lowStockThreshold !== undefined &&
        rawSettings.lowStockThreshold !== null
          ? Number(rawSettings.lowStockThreshold)
          : 0,
      blockOutOfStockOrders:
        rawSettings.blockOutOfStockOrders !== undefined
          ? Boolean(rawSettings.blockOutOfStockOrders)
          : true,
      bankDetails: Array.isArray(rawSettings.bankDetails)
        ? rawSettings.bankDetails
        : [],
      deliveryRates: Array.isArray(rawSettings.deliveryRates)
        ? rawSettings.deliveryRates
        : [],
    };

    const activeCampaigns: WebCampaign[] = Array.isArray(raw.activeCampaigns)
      ? raw.activeCampaigns
      : [];

    return {
      settings,
      activeCampaigns,
    };
  },
};
