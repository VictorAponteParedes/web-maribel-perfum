import { httpClient } from '@/lib/httpClient';
import { WebStoreSettings, WebCampaign } from '../types/webSettings.types';

export interface WebSettingsResponse {
  settings: WebStoreSettings;
  activeCampaigns: WebCampaign[];
}

export const DEFAULT_WEB_SETTINGS: WebStoreSettings = {
  tradeName: '',
  tagline: '',
  storeBio: '',
  whatsappNumber: '',
  phoneCountryCode: '',
  businessPhone: '',
  storeAddress: '',
  city: '',
  country: '',
  mapsUrl: '',
  storeLatitude: null,
  storeLongitude: null,
  openingHours: '',
  instagramUrl: '',
  facebookUrl: '',
  tiktokUrl: '',
  logoUrl: '',
  footerCopyright: '',
  announcementText: '',
  announcementActive: false,
  freeShippingThreshold: 0,
  giftWrapText: '',
  showStockInWeb: true,
  lowStockThreshold: 0,
  blockOutOfStockOrders: true,
  bankDetails: [],
  paymentMethods: [],
  deliveryRates: [],
};

export const webSettingsService = {
  fetchWebSettings: async (): Promise<WebSettingsResponse> => {
    const response = await httpClient.get('/web-settings');
    const raw = response.data?.data ?? response.data ?? {};

    const rawSettings = raw.settings ?? raw ?? {};
    const settings: WebStoreSettings = {
      tradeName: rawSettings.tradeName ?? '',
      tagline: rawSettings.tagline ?? '',
      storeBio: rawSettings.storeBio ?? '',
      whatsappNumber: rawSettings.whatsappNumber ?? '',
      phoneCountryCode: rawSettings.phoneCountryCode ?? '',
      businessPhone: rawSettings.businessPhone ?? '',
      storeAddress: rawSettings.storeAddress ?? '',
      city: rawSettings.city ?? '',
      country: rawSettings.country ?? '',
      mapsUrl: rawSettings.mapsUrl ?? '',
      storeLatitude:
        rawSettings.storeLatitude !== undefined &&
        rawSettings.storeLatitude !== null
          ? Number(rawSettings.storeLatitude)
          : null,
      storeLongitude:
        rawSettings.storeLongitude !== undefined &&
        rawSettings.storeLongitude !== null
          ? Number(rawSettings.storeLongitude)
          : null,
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
      giftWrapText: rawSettings.giftWrapText ?? '',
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
      paymentMethods: Array.isArray(rawSettings.paymentMethods)
        ? rawSettings.paymentMethods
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
