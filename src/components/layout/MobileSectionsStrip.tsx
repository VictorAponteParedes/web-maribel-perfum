import React, { useEffect, useRef, useState } from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { WebSection, getSectionIconComponent } from '@/features/sections';
import { getSectionRoute } from '@/navigation/routes';

interface MobileSectionsStripProps {
  sections: WebSection[];
  currentPath: string;
  isCombosActive: boolean;
  isCatalogActive: boolean;
  onCombosClick: () => void;
  onProductsClick: () => void;
  onSectionClick: (slug: string) => void;
}

const AUTO_SCROLL_SPEED_PX_PER_SEC = 20;
const RESUME_DELAY_MS = 2800;

export const MobileSectionsStrip: React.FC<MobileSectionsStripProps> = ({
  sections,
  currentPath,
  isCombosActive,
  isCatalogActive,
  onCombosClick,
  onProductsClick,
  onSectionClick,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInteractingRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const directionRef = useRef<1 | -1>(1);
  const [hasOverflow, setHasOverflow] = useState(false);

  // Detectar si los botones superan el ancho disponible
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const checkOverflow = () => {
      setHasOverflow(el.scrollWidth > el.clientWidth + 6);
    };

    checkOverflow();
    const observer = new ResizeObserver(checkOverflow);
    observer.observe(el);

    return () => observer.disconnect();
  }, [sections]);

  // Auto-desplazamiento suave solo si hay desbordamiento (muchas secciones)
  useEffect(() => {
    if (!hasOverflow) return;
    const el = scrollRef.current;
    if (!el) return;

    let rafId = 0;
    let lastTime = performance.now();
    let subPixelAcc = 0;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!isInteractingRef.current) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 4) {
          subPixelAcc += AUTO_SCROLL_SPEED_PX_PER_SEC * dt * directionRef.current;
          if (Math.abs(subPixelAcc) >= 1) {
            const delta = Math.trunc(subPixelAcc);
            subPixelAcc -= delta;
            el.scrollLeft += delta;

            if (el.scrollLeft >= maxScroll - 1) {
              directionRef.current = -1;
            } else if (el.scrollLeft <= 1) {
              directionRef.current = 1;
            }
          }
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, [hasOverflow]);

  const pauseAutoScroll = () => {
    isInteractingRef.current = true;
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  };

  const scheduleResumeAutoScroll = () => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      isInteractingRef.current = false;
    }, RESUME_DELAY_MS);
  };

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        onTouchStart={pauseAutoScroll}
        onTouchEnd={scheduleResumeAutoScroll}
        onPointerDown={pauseAutoScroll}
        onPointerUp={scheduleResumeAutoScroll}
        onMouseEnter={pauseAutoScroll}
        onMouseLeave={scheduleResumeAutoScroll}
        onWheel={pauseAutoScroll}
        className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto py-0.5 pr-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden touch-pan-x"
      >
        {/* Fijos: Combos e Individuales */}
        <button
          type="button"
          onClick={onCombosClick}
          className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            isCombosActive
              ? 'bg-[#5a061a] text-white border-[#5a061a] shadow-xs'
              : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-[#5a061a]/40 hover:text-[#5a061a]'
          }`}
        >
          <Gift className="w-3.5 h-3.5 shrink-0" />
          <span className="sm:hidden">Combos</span>
          <span className="hidden sm:inline">Sets & Combos</span>
        </button>

        <button
          type="button"
          onClick={onProductsClick}
          className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            isCatalogActive
              ? 'bg-[#5a061a] text-white border-[#5a061a] shadow-xs'
              : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-[#5a061a]/40 hover:text-[#5a061a]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span className="sm:hidden">Individuales</span>
          <span className="hidden sm:inline">Productos Individuales</span>
        </button>

        {/* Secciones dinámicas */}
        {sections.map((section) => {
          const IconComponent = getSectionIconComponent(section.icon);
          const isSectionActive = currentPath === getSectionRoute(section.slug);
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onSectionClick(section.slug)}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isSectionActive
                  ? 'bg-[#5a061a] text-white border-[#5a061a] shadow-xs'
                  : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-[#5a061a]/40 hover:text-[#5a061a]'
              }`}
            >
              {IconComponent && <IconComponent className="w-3.5 h-3.5 shrink-0" />}
              <span>{section.title}</span>
            </button>
          );
        })}
      </div>

      {/* Sutil difuminado derecho cuando hay más secciones */}
      {hasOverflow && (
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white/95 to-transparent" />
      )}
    </div>
  );
};
