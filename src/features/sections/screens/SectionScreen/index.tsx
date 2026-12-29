import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Pagination } from '@/components/ui/Pagination';
import {
  CatalogGrid,
  CatalogSkeleton,
  CatalogEmptyState,
} from '@/features/catalog';
import { sortProducts } from '@/features/catalog/utils/catalog.utils';
import { CatalogSortOption } from '@/features/catalog/types/catalog.types';
import { WebRoutes } from '@/navigation/routes';
import { sectionsService } from '../../services/sections.service';
import { WebSection } from '../../types/section.types';
import { getSectionIconComponent } from '../../utils/sectionIcons';

export const SectionScreen: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [section, setSection] = useState<WebSection | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<CatalogSortOption>('default');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!slug) return;

    let isMounted = true;
    setIsLoading(true);
    setError(null);
    setCurrentPage(1);

    sectionsService
      .fetchSectionBySlug(slug)
      .then((data) => {
        if (isMounted) setSection(data);
      })
      .catch(() => {
        if (isMounted) {
          setError('No pudimos encontrar la sección solicitada.');
          setSection(null);
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const sortedProducts = useMemo(() => {
    if (!section?.products) return [];
    return sortProducts(section.products, sortBy);
  }, [section, sortBy]);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedProducts.slice(start, start + pageSize);
  }, [sortedProducts, currentPage, pageSize]);

  const IconComponent = getSectionIconComponent(section?.icon);

  return (
    <div className="min-h-screen bg-stone-50/50 flex flex-col pb-20 md:pb-0">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Back button & Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-stone-200/80">
          <div>
            <button
              type="button"
              onClick={() => navigate(WebRoutes.HOME)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-[#5a061a] mb-3 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver al inicio</span>
            </button>

            {section?.kicker && (
              <span className="text-[#9b7036] text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase flex items-center gap-1.5">
                {IconComponent && <IconComponent className="w-3.5 h-3.5" />}
                {section.kicker}
              </span>
            )}

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1 tracking-tight">
              {section?.title || (isLoading ? 'Cargando sección...' : 'Sección')}
            </h2>

            {section?.subtitle && (
              <p className="text-stone-500 text-xs sm:text-sm mt-1.5 max-w-2xl">
                {section.subtitle}
              </p>
            )}
          </div>

          {section && sortedProducts.length > 0 && (
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs text-stone-500 font-medium">Ordenar:</span>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as CatalogSortOption);
                  setCurrentPage(1);
                }}
                className="bg-white border border-stone-200 rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 focus:outline-none focus:border-[#5a061a]"
              >
                <option value="default">Destacados</option>
                <option value="price_asc">Menor precio</option>
                <option value="price_desc">Mayor precio</option>
                <option value="name_asc">Nombre A-Z</option>
              </select>
            </div>
          )}
        </div>

        {/* Body */}
        {isLoading ? (
          <CatalogSkeleton count={8} />
        ) : error ? (
          <CatalogEmptyState error={error} />
        ) : sortedProducts.length > 0 ? (
          <>
            <CatalogGrid products={paginatedProducts} />
            <div className="mt-8">
              <Pagination
                currentPage={currentPage}
                totalItems={sortedProducts.length}
                pageSize={pageSize}
                pageSizeOptions={[8, 12, 16, 24]}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
                onPageSizeChange={(newSize) => {
                  setPageSize(newSize);
                  setCurrentPage(1);
                }}
                showPageSizeSelector={true}
                showInfo={true}
              />
            </div>
          </>
        ) : (
          <div className="py-16 text-center text-stone-400 bg-white rounded-2xl border border-dashed border-stone-200">
            <p className="font-serif text-base text-stone-600">
              Esta sección aún no tiene productos disponibles
            </p>
            <p className="text-xs text-stone-400 mt-1">
              Vuelve pronto o explora nuestras demás colecciones.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default SectionScreen;
