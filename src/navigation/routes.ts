export const WebRoutes = {
  HOME: '/',
  COMBOS: '/combos',
  CATALOG: '/catalogo',
  SECTION: '/seccion/:slug',
  PRODUCT_DETAIL: '/producto/:id',
  COMBO_DETAIL: '/combo/:id',
  CHECKOUT: '/checkout',

  // Dynamic route helpers
  productDetail: (id: string | number) => `/producto/${id}`,
  comboDetail: (id: string | number) => `/combo/${id}`,
  section: (slug: string) => `/seccion/${slug}`,
} as const;

export const getProductDetailRoute = (id: string | number) => `/producto/${id}`;
export const getComboDetailRoute = (id: string | number) => `/combo/${id}`;
export const getSectionRoute = (slug: string) => `/seccion/${slug}`;
