import { Product } from '@/types/product.types';
import { BackendProduct } from '@/features/catalog/types/catalog.types';

export type WebSectionFilterMode = 'MANUAL' | 'CATEGORY' | 'DISCOUNT';

export type WebSectionIcon =
  | 'none'
  | 'sparkles'
  | 'flame'
  | 'tag'
  | 'percent'
  | 'gift'
  | 'baby'
  | 'star'
  | 'heart';

export interface BackendWebSection {
  id: string;
  title: string;
  slug: string;
  kicker: string | null;
  subtitle: string | null;
  icon: string;
  filterMode: WebSectionFilterMode;
  categoryName: string | null;
  showInHome: boolean;
  showInHeader: boolean;
  isActive: boolean;
  displayOrder: number;
  productIds: string[];
  products: BackendProduct[];
  productsCount: number;
}

export interface WebSection {
  id: string;
  title: string;
  slug: string;
  kicker?: string;
  subtitle?: string;
  icon: WebSectionIcon;
  filterMode: WebSectionFilterMode;
  categoryName?: string;
  showInHome: boolean;
  showInHeader: boolean;
  isActive: boolean;
  displayOrder: number;
  products: Product[];
  productsCount: number;
}
