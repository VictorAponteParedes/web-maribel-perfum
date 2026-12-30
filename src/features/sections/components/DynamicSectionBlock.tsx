import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '@/features/home/components/ProductCard';
import { WebSection } from '../types/section.types';
import { getSectionIconComponent } from '../utils/sectionIcons';

interface DynamicSectionBlockProps {
  section: WebSection;
  onViewAll: (slug: string) => void;
}

export const DynamicSectionBlock: React.FC<DynamicSectionBlockProps> = ({
  section,
  onViewAll,
}) => {
  if (!section.products || section.products.length === 0) return null;

  const IconComponent = getSectionIconComponent(section.icon);
  const previewProducts = section.products.slice(0, 4);

  return (
    <section>
      <div className="relative flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-stone-200/80 gap-4">
        <span
          aria-hidden="true"
          className="absolute bottom-[-1px] left-0 w-14 h-[2px] bg-[#5a061a] rounded-full"
        />
        <div>
          {section.kicker && (
            <span className="text-[#9b7036] text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase flex items-center gap-1.5">
              {IconComponent && <IconComponent className="w-3.5 h-3.5" />}
              {section.kicker}
            </span>
          )}
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1.5 tracking-tight flex items-center gap-2.5">
            {!section.kicker && IconComponent && (
              <IconComponent className="w-7 h-7 text-[#9b7036]" />
            )}
            <span>{section.title}</span>
          </h2>
          {section.subtitle && (
            <p className="text-stone-500 text-xs sm:text-sm mt-1.5">
              {section.subtitle}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onViewAll(section.slug)}
          className="inline-flex items-center gap-2 bg-rose-50 hover:bg-rose-100 text-[#5a061a] border border-rose-200/80 font-bold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all cursor-pointer self-start sm:self-auto"
        >
          <span>Ver toda la sección ({section.products.length})</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6">
        {previewProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
