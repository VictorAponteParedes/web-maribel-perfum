import { httpClient } from '@/lib/httpClient';
import { mapBackendProductToProduct } from '@/features/catalog/utils/catalog.mappers';
import {
  BackendWebSection,
  WebSection,
  WebSectionIcon,
} from '../types/section.types';

const mapBackendSection = (raw: BackendWebSection): WebSection => ({
  id: raw.id,
  title: raw.title,
  slug: raw.slug,
  kicker: raw.kicker || undefined,
  subtitle: raw.subtitle || undefined,
  icon: (raw.icon as WebSectionIcon) || 'sparkles',
  filterMode: raw.filterMode,
  categoryName: raw.categoryName || undefined,
  showInHome: Boolean(raw.showInHome),
  showInHeader: Boolean(raw.showInHeader),
  isActive: Boolean(raw.isActive),
  displayOrder: Number(raw.displayOrder ?? 0),
  products: Array.isArray(raw.products)
    ? raw.products.map(mapBackendProductToProduct)
    : [],
  productsCount: Number(raw.productsCount ?? raw.products?.length ?? 0),
});

export const sectionsService = {
  fetchActiveSections: async (): Promise<WebSection[]> => {
    const response = await httpClient.get('/web-sections', {
      params: { activeOnly: 'true' },
    });
    const data = response.data?.data ?? response.data;
    const list: BackendWebSection[] = Array.isArray(data) ? data : [];
    return list.map(mapBackendSection);
  },

  fetchSectionBySlug: async (slug: string): Promise<WebSection> => {
    const response = await httpClient.get(
      `/web-sections/slug/${encodeURIComponent(slug)}`
    );
    const raw: BackendWebSection = response.data?.data ?? response.data;
    return mapBackendSection(raw);
  },
};
