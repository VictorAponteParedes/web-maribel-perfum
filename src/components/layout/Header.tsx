import React, { useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ShoppingCart, Sparkles, MessageCircle } from 'lucide-react';
import { useCartStore } from '@/features/cart/store/useCartStore';
import { useWebSettingsStore } from '@/features/web-settings';
import { useCategoriesStore } from '@/features/categories/store/useCategoriesStore';
import { useCatalogStore } from '@/features/catalog/store/useCatalogStore';
import { useSectionsStore } from '@/features/sections';
import { CategoryDropdown } from '@/components/CategoryDropdown';
import { MobileSectionsStrip } from './MobileSectionsStrip';
import { formatCurrency } from '@/utils/formatCurrency';
import { logoAdmin } from '@/assets';
import { WebRoutes, getSectionRoute } from '@/navigation/routes';

interface HeaderProps {
  activeCategory?: string;
  totalProductsCount?: number;
  onScrollToCombos?: () => void;
  onSelectCategory?: (category: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  totalProductsCount,
  onScrollToCombos,
  onSelectCategory,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const totalItemsCount = useCartStore((state) => state.getTotalItemsCount());
  const totalPrice = useCartStore((state) => state.getTotalPrice());
  const openDrawer = useCartStore((state) => state.openDrawer);

  const settings = useWebSettingsStore((state) => state.settings);
  const fetchWebSettings = useWebSettingsStore((state) => state.fetchWebSettings);
  const getCleanWhatsAppNumber = useWebSettingsStore((state) => state.getCleanWhatsAppNumber);

  const categories = useCategoriesStore((state) => state.categories);
  const fetchCategories = useCategoriesStore((state) => state.fetchCategories);
  const catalogProductsCount = useCatalogStore((state) => state.products.length);

  const sections = useSectionsStore((state) => state.sections);
  const fetchSections = useSectionsStore((state) => state.fetchSections);

  useEffect(() => {
    fetchWebSettings();
    fetchCategories();
    fetchSections();
  }, [fetchWebSettings, fetchCategories, fetchSections]);

  const headerSections = sections.filter((s) => s.isActive && s.showInHeader);

  const resolvedActiveCategory =
    activeCategory ?? searchParams.get('categoria') ?? 'Todos';
  const resolvedProductsCount =
    totalProductsCount ?? (catalogProductsCount > 0 ? catalogProductsCount : undefined);

  const isCombosActive = location.pathname === WebRoutes.COMBOS;
  const isCatalogActive = location.pathname === WebRoutes.CATALOG;

  const handleWhatsappAdvisor = () => {
    const phone = getCleanWhatsAppNumber();
    if (!phone) return;
    const storeName = settings.tradeName || 'la tienda';
    const msg = encodeURIComponent(
      `Hola ${storeName}, me gustaría recibir asesoría personalizada sobre fragancias y regalos`
    );
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
  };

  const handleLogoClick = () => {
    navigate(WebRoutes.HOME);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryNav = (cat: string) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    } else if (cat === 'Todos') {
      navigate(WebRoutes.CATALOG);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(`${WebRoutes.CATALOG}?categoria=${encodeURIComponent(cat)}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCombosNav = () => {
    if (onScrollToCombos) {
      onScrollToCombos();
    } else {
      navigate(WebRoutes.COMBOS);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleProductsNav = () => {
    navigate(WebRoutes.CATALOG);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionNav = (slug: string) => {
    navigate(getSectionRoute(slug));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
      {/* Top Luxury Announcement Bar */}
      {settings.announcementActive && settings.announcementText && (
        <div className="bg-gradient-to-r from-[#5a061a] via-[#750c25] to-[#5a061a] text-white text-[11px] sm:text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <span>{settings.announcementText}</span>
        </div>
      )}

      {/* Row 1: Brand + Desktop Category Filter + WhatsApp + Cart */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer group shrink-0"
          onClick={handleLogoClick}
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden shadow-md shadow-[#5a061a]/25 shrink-0 border border-stone-200/80 group-hover:scale-105 transition-transform">
            <img
              src={settings.logoUrl || logoAdmin}
              alt={settings.tradeName}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#5a061a] leading-none whitespace-nowrap">
              {settings.tradeName}
            </h1>
            {settings.tagline && (
              <span className="text-[9.5px] sm:text-[10px] font-bold tracking-[0.25em] text-[#9b7036] uppercase mt-1 whitespace-nowrap">
                {settings.tagline}
              </span>
            )}
          </div>
        </div>

        {/* Desktop Category Filter */}
        <div className="hidden md:flex items-center justify-center flex-1 min-w-0">
          <CategoryDropdown
            categories={categories}
            activeCategory={resolvedActiveCategory}
            onSelectCategory={handleCategoryNav}
            totalProductsCount={resolvedProductsCount}
            compact
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Asesoría VIP WhatsApp Button */}
          {getCleanWhatsAppNumber() && (
            <button
              type="button"
              onClick={handleWhatsappAdvisor}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#25D366]/40 bg-emerald-50/60 text-emerald-800 hover:bg-emerald-100/70 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366] shrink-0" />
              <span>Asesoría WhatsApp</span>
            </button>
          )}

          {/* Cart Button */}
          <button
            type="button"
            onClick={openDrawer}
            className="flex items-center gap-2.5 bg-[#5a061a] hover:bg-[#720c24] active:scale-95 text-white px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full shadow-md shadow-[#5a061a]/20 transition-all cursor-pointer whitespace-nowrap"
            aria-label="Ver carrito de compras"
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5 stroke-[2]" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-amber-400 text-stone-900 text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItemsCount}
                </span>
              )}
            </div>
            <div className="hidden sm:flex flex-col text-left leading-none">
              <span className="text-[10px] text-rose-200 font-medium">Mi Carrito</span>
              <span className="text-xs font-bold mt-0.5">
                {totalItemsCount > 0 ? formatCurrency(totalPrice) : 'Gs. 0'}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Row 2: Mobile Category Dropdown + Full-Width Sections Strip (Desktop & Mobile) */}
      <div className="border-t border-stone-100/90 bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 space-y-2">
          {/* Mobile-only Category Filter */}
          <div className="md:hidden">
            <CategoryDropdown
              categories={categories}
              activeCategory={resolvedActiveCategory}
              onSelectCategory={handleCategoryNav}
              totalProductsCount={resolvedProductsCount}
              compact
              className="w-full"
            />
          </div>

          {/* Unified Sections Navigation Strip (Combos + Individuales + Dynamic Sections) */}
          <MobileSectionsStrip
            sections={headerSections}
            currentPath={location.pathname}
            isCombosActive={isCombosActive}
            isCatalogActive={isCatalogActive}
            onCombosClick={handleCombosNav}
            onProductsClick={handleProductsNav}
            onSectionClick={handleSectionNav}
          />
        </div>
      </div>
    </header>
  );
};
