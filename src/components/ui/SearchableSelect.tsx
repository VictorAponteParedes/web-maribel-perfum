import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

export interface SearchableSelectOption {
  value: string;
  label: string;
  badge?: string;
}

export interface SearchableSelectProps {
  id?: string;
  label: string;
  value: string;
  options: SearchableSelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  leftIcon?: React.ReactNode;
  disabled?: boolean;
}

export const SearchableSelect: React.FC<SearchableSelectProps> = ({
  id,
  label,
  value,
  options,
  onChange,
  placeholder = 'Seleccionar...',
  searchPlaceholder = 'Buscar...',
  leftIcon,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) || null,
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
      setTimeout(() => searchInputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <div ref={containerRef} className="flex flex-col gap-1.5 relative">
      <label
        htmlFor={id}
        className="text-xs sm:text-sm font-semibold text-stone-700"
      >
        {label}
      </label>

      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-3 rounded-xl border text-left transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
          isOpen
            ? 'bg-white border-[#5a061a] ring-2 ring-[#5a061a]/12 shadow-sm'
            : 'bg-[#fdfbf9] border-stone-200/90 hover:border-stone-300 hover:bg-white'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          <span
            className={`text-sm truncate ${
              selectedOption ? 'text-stone-900 font-medium' : 'text-stone-400'
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {selectedOption?.badge && (
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-[#5a061a] border border-rose-200/70">
              {selectedOption.badge}
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 text-stone-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[#5a061a]' : ''
            }`}
          />
        </div>
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 bg-white rounded-2xl shadow-2xl border border-stone-200/90 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          {/* Buscador interno */}
          {options.length > 5 && (
            <div className="p-2.5 border-b border-stone-100 bg-stone-50/70">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-stone-200 rounded-xl text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-[#5a061a] focus:ring-2 focus:ring-[#5a061a]/10"
                />
              </div>
            </div>
          )}

          {/* Lista de opciones */}
          <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
            {filteredOptions.map((option) => {
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-rose-50/90 text-[#5a061a] font-bold'
                      : 'text-stone-700 hover:bg-stone-50 font-medium'
                  }`}
                >
                  <span className="truncate">{option.label}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    {option.badge && (
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          isSelected
                            ? 'bg-[#5a061a] text-white'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {option.badge}
                      </span>
                    )}
                    {isSelected && (
                      <Check className="w-4 h-4 text-[#5a061a] stroke-[2.5]" />
                    )}
                  </div>
                </button>
              );
            })}

            {filteredOptions.length === 0 && (
              <div className="py-6 text-center text-xs text-stone-400">
                No se encontraron resultados.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
