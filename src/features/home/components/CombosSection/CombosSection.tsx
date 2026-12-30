import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Combo } from '@/types/product.types';
import { ComboCard } from '../ComboCard';
import { CombosSectionHeader } from './CombosSectionHeader';
import { CombosSectionSkeleton } from './CombosSectionSkeleton';

interface CombosSectionProps {
  combos: Combo[];
  isLoading?: boolean;
  onViewAllCombos?: () => void;
}

const CARD_GAP_PX = 24;
const AUTO_SCROLL_INTERVAL_MS = 4500;

export const CombosSection: React.FC<CombosSectionProps> = ({
  combos,
  isLoading = false,
  onViewAllCombos,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const getStepWidth = useCallback((): number => {
    const track = trackRef.current;
    if (!track) return 340;
    const firstCard = track.firstElementChild as HTMLElement | null;
    if (!firstCard) return track.clientWidth;
    return firstCard.offsetWidth + CARD_GAP_PX;
  }, []);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    const overflowing = maxScrollLeft > 4;
    setIsOverflowing(overflowing);
    setCanScrollLeft(track.scrollLeft > 4);
    setCanScrollRight(track.scrollLeft < maxScrollLeft - 4);

    const step = getStepWidth();
    if (step > 0) {
      const idx = Math.round(track.scrollLeft / step);
      setActiveIndex(Math.max(0, Math.min(idx, Math.max(0, combos.length - 1))));
    }
  }, [combos.length, getStepWidth]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState, combos.length, isLoading]);

  const scrollByCard = useCallback(
    (direction: 'left' | 'right') => {
      const track = trackRef.current;
      if (!track) return;

      const step = getStepWidth();
      const maxScrollLeft = track.scrollWidth - track.clientWidth;

      if (direction === 'right') {
        if (track.scrollLeft >= maxScrollLeft - 8) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: step, behavior: 'smooth' });
        }
      } else {
        track.scrollBy({ left: -step, behavior: 'smooth' });
      }
    },
    [getStepWidth],
  );

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const step = getStepWidth();
      track.scrollTo({ left: index * step, behavior: 'smooth' });
    },
    [getStepWidth],
  );

  // Auto-desplazamiento suave de izquierda a derecha (pausa al interactuar)
  useEffect(() => {
    if (isLoading || !isOverflowing || isPaused || combos.length <= 1) return;

    const timer = window.setInterval(() => {
      scrollByCard('right');
    }, AUTO_SCROLL_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isLoading, isOverflowing, isPaused, combos.length, scrollByCard]);

  // Si no está cargando y no hay ningún combo activo, no mostramos la sección vacía en el Home
  if (!isLoading && combos.length === 0) {
    return null;
  }

  return (
    <section>
      <CombosSectionHeader
        onViewAllCombos={onViewAllCombos}
        showCarouselControls={!isLoading && isOverflowing}
        canScrollLeft={canScrollLeft}
        canScrollRight={canScrollRight}
        onScrollLeft={() => scrollByCard('left')}
        onScrollRight={() => scrollByCard('right')}
      />

      {isLoading ? (
        <CombosSectionSkeleton count={3} />
      ) : (
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div
            ref={trackRef}
            onScroll={updateScrollState}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2 -my-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {combos.map((combo) => (
              <div
                key={combo.id}
                className="w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)] shrink-0 snap-start flex"
              >
                <ComboCard combo={combo} />
              </div>
            ))}
          </div>

          {/* Indicadores inferiores cuando hay más combos que los visibles */}
          {isOverflowing && combos.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              {combos.map((combo, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={combo.id}
                    type="button"
                    onClick={() => scrollToIndex(index)}
                    aria-label={`Ir al combo ${index + 1}: ${combo.title}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-7 bg-[#5a061a]'
                        : 'w-2 bg-stone-300 hover:bg-stone-400'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
