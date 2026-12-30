import React from 'react';
import { Sparkles } from 'lucide-react';

interface ProductDetailOlfactoryProps {
  title?: string;
  description?: string;
}

export const ProductDetailOlfactory: React.FC<ProductDetailOlfactoryProps> = ({
  title,
  description,
}) => {
  if (!description?.trim()) return null;

  return (
    <div className="mt-8 p-5 rounded-2xl bg-white border border-stone-200">
      <h3 className="font-serif font-bold text-stone-900 text-base mb-3 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-amber-500" />
        <span>{title || 'Descripción'}</span>
      </h3>
      <p className="text-xs text-stone-600 leading-relaxed whitespace-pre-line">
        {description}
      </p>
    </div>
  );
};
