import { WebStoreSettings } from '@/features/web-settings';

export interface StoreLocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: WebStoreSettings;
}

export interface StoreCoordinates {
  lat: number;
  lng: number;
}

export const resolveStoreCoordinates = (
  settings: WebStoreSettings
): StoreCoordinates | null => {
  if (
    typeof settings.storeLatitude === 'number' &&
    !Number.isNaN(settings.storeLatitude) &&
    typeof settings.storeLongitude === 'number' &&
    !Number.isNaN(settings.storeLongitude)
  ) {
    return {
      lat: settings.storeLatitude,
      lng: settings.storeLongitude,
    };
  }

  if (settings.mapsUrl) {
    const match = settings.mapsUrl.match(/[-+]?\d*\.\d+,\s*[-+]?\d*\.\d+/);
    if (match) {
      const [latStr, lngStr] = match[0].split(',');
      const lat = parseFloat(latStr.trim());
      const lng = parseFloat(lngStr.trim());
      if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
        return { lat, lng };
      }
    }
  }

  return null;
};
