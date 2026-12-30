import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroCampaignBanner } from '@/features/home/components/HeroCampaignBanner';
import { CombosSection } from '@/features/home/components/CombosSection';
import { ProductCard } from '@/features/home/components/ProductCard';
import { CatalogSkeleton } from '@/features/catalog';
import { DynamicSectionBlock, useSectionsStore } from '@/features/sections';
import { useHomeData } from '@/features/home/hooks/useHomeData';
import { Sparkles, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { WebRoutes, getSectionRoute } from '@/navigation/routes';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const combosRef = useRef<HTMLDivElement>(null);

  const {
    campaign,
    campaigns,
    combos,
    isLoadingCombos,
    products,
    isLoadingProducts,
    activeCategory,
  } = useHomeData();

  const sections = useSectionsStore((state) => state.sections);
  const homeSections = sections.filter(
    (s) => s.isActive && s.showInHome && s.products.length > 0
  );

  const showCombosBlock = isLoadingCombos || combos.length > 0;

  // Orden unificado en portada: Combos = 1, Individuales = 2, secciones dinámicas según su displayOrder
  const orderedHomeBlocks: Array<{
    key: string;
    order: number;
    priority: number;
    node: React.ReactNode;
  }> = [
    ...(showCombosBlock
      ? [
          {
            key: 'builtin-combos',
            order: 1,
            priority: 0,
            node: (
              <div ref={combosRef}>
                <CombosSection
                  combos={combos}
                  isLoading={isLoadingCombos}
                  onViewAllCombos={() => navigate(WebRoutes.COMBOS)}
                />
              </div>
            ),
          },
        ]
      : []),
    {
      key: 'builtin-individual',
      order: 2,
      priority: 0,
      node: (
        <section>
          <div className="relative flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-stone-200/80 gap-4">
            <span
              aria-hidden="true"
              className="absolute bottom-[-1px] left-0 w-14 h-[2px] bg-[#5a061a] rounded-full"
            />
            <div>
              <span className="text-[#9b7036] text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Catálogo de Fragancias Importadas
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1.5 tracking-tight">
                Colecciones Individuales
              </h2>
              <p className="text-stone-500 text-xs sm:text-sm mt-1.5">
                Fragancias de alta fijación listas para entrega inmediata
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate(WebRoutes.CATALOG)}
                className="inline-flex items-center gap-2 bg-rose-50 hover:bg-rose-100 text-[#5a061a] border border-rose-200/80 font-bold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all cursor-pointer"
              >
                <span>Ver todas las colecciones</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <div className="hidden md:flex items-center gap-2 text-xs text-stone-500 font-medium">
                <SlidersHorizontal className="w-4 h-4 text-stone-400" />
                <span>{products.length} fragancias destacadas</span>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {isLoadingProducts ? (
            <CatalogSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {!isLoadingProducts && products.length === 0 && (
            <div className="py-16 text-center text-stone-400 bg-white rounded-2xl border border-dashed border-stone-200">
              <p className="font-serif text-base text-stone-600">No se encontraron fragancias para tu búsqueda</p>
              <p className="text-xs text-stone-400 mt-1">Prueba con otra palabra clave o selecciona otra categoría.</p>
            </div>
          )}
        </section>
      ),
    },
    ...homeSections.map((section) => ({
      key: `section-${section.id}`,
      order: section.displayOrder,
      priority: 1,
      node: (
        <DynamicSectionBlock
          section={section}
          onViewAll={(slug) => {
            navigate(getSectionRoute(slug));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ),
    })),
  ].sort((a, b) => a.order - b.order || a.priority - b.priority);

  const handleScrollToCombos = () => {
    combosRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCategory = (cat: string) => {
    if (cat === 'Todos') {
      navigate(WebRoutes.CATALOG);
    } else {
      navigate(`${WebRoutes.CATALOG}?categoria=${encodeURIComponent(cat)}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfcfb] flex flex-col pb-20 md:pb-0">
      {/* Full Width Sticky Header */}
      <Header
        activeCategory={activeCategory}
        totalProductsCount={products.length}
        onScrollToCombos={() => navigate(WebRoutes.COMBOS)}
        onSelectCategory={handleSelectCategory}
      />

      {/* Main Content Container */}
      <main className="flex-1 w-full">
        {/* Hero Campaign Banner (solo si existen campañas activas en BD) */}
        {campaign && (
          <div className="w-full bg-[#fdfcfb] border-b border-stone-200/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
              <HeroCampaignBanner
                campaign={campaign}
                campaigns={campaigns}
                onExploreClick={handleScrollToCombos}
                onNavigateToCombos={() => navigate(WebRoutes.COMBOS)}
              />
            </div>
          </div>
        )}

        {/* Secciones de la Portada en bandas alternadas para separación clara al hacer scroll */}
        {orderedHomeBlocks.map((block, index) => {
          const isTintedBand = index % 2 === 1;
          const isFirstWithoutHero = index === 0 && !campaign;

          return (
            <div
              key={block.key}
              className={`w-full transition-colors ${
                isTintedBand
                  ? 'bg-[#f5f0ea]/75 border-y border-stone-200/85'
                  : 'bg-[#fdfcfb]'
              }`}
            >
              <div
                className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
                  isFirstWithoutHero
                    ? 'pt-8 sm:pt-12 pb-12 sm:pb-16'
                    : 'py-12 sm:py-16'
                }`}
              >
                {block.node}
              </div>
            </div>
          );
        })}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
