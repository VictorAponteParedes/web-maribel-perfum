export interface BankDetail {
  bank: string;
  accountType: string;
  accountNumber: string;
  holder: string;
  ruc: string;
}

export interface DeliveryRate {
  city: string;
  cost: number;
}

export interface PaymentMethodConfig {
  code: string;
  label: string;
  description?: string;
  isActive: boolean;
}

export interface WebStoreSettings {
  tradeName: string;
  tagline: string;
  storeBio: string;
  whatsappNumber: string;
  phoneCountryCode: string;
  businessPhone: string;
  storeAddress: string;
  city: string;
  country: string;
  mapsUrl: string;
  storeLatitude: number | null;
  storeLongitude: number | null;
  openingHours: string;
  instagramUrl: string;
  facebookUrl?: string;
  tiktokUrl?: string;
  logoUrl: string;
  footerCopyright: string;
  announcementText: string;
  announcementActive: boolean;
  freeShippingThreshold: number;
  giftWrapText: string;
  showStockInWeb: boolean;
  lowStockThreshold: number;
  blockOutOfStockOrders: boolean;
  bankDetails: BankDetail[];
  paymentMethods: PaymentMethodConfig[];
  deliveryRates: DeliveryRate[];
}

export interface WebCampaign {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  imageUrl?: string | null;
  isActive: boolean;
  displayOrder: number;
}
