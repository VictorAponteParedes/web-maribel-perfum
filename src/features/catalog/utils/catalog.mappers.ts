import { Product } from '@/types/product.types';
import { useWebSettingsStore } from '@/features/web-settings';
import { BackendProduct } from '../types/catalog.types';

export const parseVolumeMl = (size?: string): number | undefined => {
  if (!size) return undefined;
  const match = size.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : undefined;
};

export const mapBackendProductToProduct = (raw: BackendProduct): Product => {
  const rawStock =
    typeof raw.stock === 'object' && raw.stock !== null
      ? raw.stock.currentStock
      : raw.stock;
  const stock = Number(rawStock ?? 0);
  const sellingPrice = Number(raw.price ?? raw.sellingPrice ?? 0);
  const webPrice =
    raw.webPrice !== null && raw.webPrice !== undefined
      ? Number(raw.webPrice)
      : null;

  // Si tiene precio web configurado, ese es el precio de venta en tienda web
  const finalPrice = webPrice && webPrice > 0 ? webPrice : sellingPrice;
  // Si el precio de tienda física es mayor que el precio web, se muestra tachado como originalPrice
  const originalPrice =
    webPrice && sellingPrice > webPrice ? sellingPrice : undefined;

  const lowStockThreshold =
    useWebSettingsStore.getState().settings.lowStockThreshold;

  const cleanWebBadge =
    raw.webBadge && raw.webBadge.trim().toLowerCase() !== 'ninguno'
      ? raw.webBadge.trim()
      : undefined;
  let badge: string | undefined = cleanWebBadge;
  if (!badge && lowStockThreshold > 0 && stock > 0 && stock <= lowStockThreshold) {
    badge = 'Últimas unidades';
  }

  // Soporte para múltiples imágenes (array de URLs)
  const rawImages = (raw as { images?: string[] }).images;
  const resolvedRawImages =
    Array.isArray(rawImages) && rawImages.length > 0
      ? rawImages.filter((img) => Boolean(img?.trim()))
      : [];

  const imageUrl = resolvedRawImages[0] || raw.imageUrl || raw.image?.url || '';
  const images =
    resolvedRawImages.length > 0
      ? resolvedRawImages
      : imageUrl
      ? [imageUrl]
      : [];

  const descriptionTitle = raw.descriptionTitle?.trim() || undefined;
  const description = raw.description?.trim() || undefined;

  // Extraer nombre de marca de forma segura (objeto o string)
  let brandName = '';
  if (typeof raw.brand === 'object' && raw.brand !== null) {
    brandName = (raw.brand as { name?: string }).name?.trim() || '';
  } else if (typeof raw.brand === 'string') {
    brandName = raw.brand.trim();
  }

  // Extraer nombre de categoría de forma segura (objeto o string)
  let categoryName = '';
  if (typeof raw.category === 'object' && raw.category !== null) {
    categoryName = (raw.category as { name?: string }).name?.trim() || '';
  } else if (typeof raw.category === 'string') {
    categoryName = raw.category.trim();
  }

  const size = raw.size?.trim() || undefined;

  return {
    id: raw.id,
    barcode: raw.barcode || raw.id,
    name: raw.name,
    brand: brandName,
    category: categoryName,
    size,
    volumeMl: parseVolumeMl(size),
    price: finalPrice,
    originalPrice,
    imageUrl,
    images,
    descriptionTitle,
    description,
    stock: Number.isNaN(stock) ? 0 : stock,
    badge,
  };
};
