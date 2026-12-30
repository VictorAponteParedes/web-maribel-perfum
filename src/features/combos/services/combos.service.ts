import { httpClient } from '@/lib/httpClient';
import { Combo } from '@/types/product.types';
import { BackendCombo, ComboItemDetail } from '../types/combos.types';

export const mapBackendComboToCombo = (raw: BackendCombo): Combo => {
  const price = Number(raw.price || 0);
  const originalPrice = Number(raw.originalPrice || 0);
  const savingsAmount = Number(raw.savingsAmount || 0);

  const items: ComboItemDetail[] = (raw.items || []).map((item) => {
    let brandName = '';
    if (typeof item.product?.brand === 'object' && item.product?.brand !== null) {
      brandName = item.product.brand.name?.trim() || '';
    } else if (typeof item.product?.brand === 'string') {
      brandName = item.product.brand.trim();
    }

    return {
      productId: item.productId,
      productName: item.product?.name?.trim() || '',
      brand: brandName,
      quantity: Number(item.quantity || 1),
      originalPrice: Number(item.unitPrice || 0),
    };
  });

  const totalFragrances = items.reduce((sum, item) => sum + item.quantity, 0);

  const discountPercent =
    originalPrice > 0 && savingsAmount > 0
      ? Math.round((savingsAmount / originalPrice) * 100)
      : 0;

  let discountBadge = '';
  if (savingsAmount > 0) {
    discountBadge = `Ahorrás Gs. ${savingsAmount.toLocaleString('es-PY')}`;
  } else if (discountPercent > 0) {
    discountBadge = `-${discountPercent}% OFF`;
  }

  let fragranceCountLabel = '';
  if (totalFragrances === 1) {
    fragranceCountLabel = '1 Fragancia';
  } else if (totalFragrances > 1) {
    fragranceCountLabel = `${totalFragrances} Fragancias`;
  }

  const rawImages = (raw as { images?: string[] }).images;
  const filteredImages =
    Array.isArray(rawImages) && rawImages.length > 0
      ? rawImages.filter((img) => Boolean(img?.trim()))
      : [];

  const resolvedImage =
    filteredImages[0] || raw.image?.url || raw.imageUrl || '';

  const images =
    filteredImages.length > 0
      ? filteredImages
      : resolvedImage
      ? [resolvedImage]
      : [];

  const explicitTags = Array.isArray(raw.tags)
    ? raw.tags.map((t) => String(t).trim()).filter(Boolean)
    : [];

  const derivedCategoryTags =
    explicitTags.length > 0
      ? []
      : Array.from(
          new Set(
            (raw.items || [])
              .map((item) => {
                const cat = item.product?.category;
                if (typeof cat === 'object' && cat !== null) {
                  return cat.name?.trim() || '';
                }
                if (typeof cat === 'string') {
                  return cat.trim();
                }
                return '';
              })
              .filter(Boolean)
          )
        );

  const tags = explicitTags.length > 0 ? explicitTags : derivedCategoryTags;

  return {
    id: raw.id,
    title: raw.title,
    kicker: raw.kicker?.trim() || '',
    discountBadge,
    savingsAmount,
    fragranceCountLabel,
    description: raw.description?.trim() || '',
    originalPrice,
    price,
    imageUrl: resolvedImage,
    images,
    tags,
    inStock: raw.isActive,
    items,
  };
};

export const combosService = {
  fetchCombos: async (activeOnly = true): Promise<Combo[]> => {
    const response = await httpClient.get('/combos', {
      params: activeOnly ? { activeOnly: 'true' } : undefined,
    });

    const rawList: BackendCombo[] = Array.isArray(response.data?.data)
      ? response.data.data
      : Array.isArray(response.data)
      ? response.data
      : [];

    return rawList.map(mapBackendComboToCombo);
  },

  getComboById: async (id: string): Promise<Combo> => {
    const response = await httpClient.get(`/combos/${id}`);
    const raw: BackendCombo = response.data?.data || response.data;
    return mapBackendComboToCombo(raw);
  },
};
