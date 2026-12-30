import React from 'react';
import { Sparkles, Tag, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface CombosSectionHeaderProps {
  onViewAllCombos?: () => void;
  showCarouselControls?: boolean;
  canScrollLeft?: boolean;
  canScrollRight?: boolean;
  onScrollLeft?: () => void;
  onScrollRight?: () => void;
}

export const CombosSectionHeader: React.FC<CombosSectionHeaderProps> = ({
  onViewAllCombos,
  showCarouselControls = false,
  canScrollLeft = false,
  canScrollRight = false,
  onScrollLeft,
  onScrollRight,
}) => {
  return (
    <div className="relative flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-stone-200/80 gap-4">
      <span
        aria-hidden="true"
        className="absolute bottom-[-1px] left-0 w-14 h-[2px] bg-[#5a061a] rounded-full"
      />
      <div>
        <span className="text-[#9b7036] text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          Packs listos para regalar
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1.5 tracking-tight">
          Combos & Sets de Regalo
        </h2>
        <p className="text-stone-500 text-xs sm:text-sm mt-1.5">
          Ahorro garantizado y presentación de alta perfumería con caja de lujo
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 text-[#5a061a] border border-rose-200/80 text-xs font-bold">
          <Tag className="w-3.5 h-3.5 stroke-[2]" />
          <span>Ahorro exclusivo</span>
        </div>

        {showCarouselControls && (
          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={onScrollLeft}
              disabled={!canScrollLeft}
              aria-label="Ver combos anteriores"
              className="w-9 h-9 rounded-xl border border-stone-200 bg-white text-stone-700 hover:border-[#5a061a]/40 hover:text-[#5a061a] hover:bg-rose-50/60 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-stone-200 flex items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.25]" />
            </button>
            <button
              type="button"
              onClick={onScrollRight}
              disabled={!canScrollRight}
              aria-label="Ver siguientes combos"
              className="w-9 h-9 rounded-xl border border-stone-200 bg-white text-stone-700 hover:border-[#5a061a]/40 hover:text-[#5a061a] hover:bg-rose-50/60 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-stone-200 flex items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.25]" />
            </button>
          </div>
        )}

        {onViewAllCombos && (
          <button
            type="button"
            onClick={onViewAllCombos}
            className="inline-flex items-center gap-2 bg-[#5a061a] hover:bg-[#720c24] active:scale-95 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-md shadow-[#5a061a]/20 transition-all cursor-pointer"
          >
            <span>Ver todos los combos</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        )}
      </div>
    </div>
  );
};
