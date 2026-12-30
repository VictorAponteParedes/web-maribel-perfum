import React, { useId } from 'react';

interface ProductCornerRibbonProps {
  label: string;
  size?: 'sm' | 'lg';
}

export const ProductCornerRibbon: React.FC<ProductCornerRibbonProps> = ({
  label,
  size = 'sm',
}) => {
  const uniqueId = useId();
  const pathId = `ribbon-curve-${uniqueId}`;
  const gradId = `ribbon-grad-${uniqueId}`;

  const cleanLabel = label.trim();
  if (!cleanLabel) return null;

  const isLarge = size === 'lg';
  const boxSizeClass = isLarge
    ? 'w-36 h-36 sm:w-40 sm:h-40'
    : 'w-28 h-28 sm:w-32 sm:h-32';

  const fontSize =
    cleanLabel.length > 14 ? 8.6 : cleanLabel.length > 10 ? 9.6 : 10.6;

  return (
    <div
      className={`absolute top-0 left-0 z-10 ${boxSizeClass} pointer-events-none select-none overflow-hidden`}
      aria-label={cleanLabel}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full drop-shadow-[0_5px_12px_rgba(30,5,12,0.48)]"
        preserveAspectRatio="xMinYMin meet"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#430412" />
            <stop offset="50%" stopColor="#6e0b22" />
            <stop offset="100%" stopColor="#4a0515" />
          </linearGradient>

          {/* Arco suave centrado para el texto */}
          <path id={pathId} d="M -2 78 Q 41 41 78 -2" fill="none" />
        </defs>

        {/* Cinta arqueada más gruesa */}
        <path
          d="M -6 58 Q 29 29 58 -6 L 96 -6 Q 53 53 -6 96 Z"
          fill={`url(#${gradId})`}
        />

        {/* Filo dorado superior sutil */}
        <path
          d="M -6 60 Q 30.5 30.5 60 -6"
          fill="none"
          stroke="#e7c67d"
          strokeOpacity="0.7"
          strokeWidth="1"
        />

        {/* Filo dorado inferior sutil */}
        <path
          d="M -6 93.8 Q 51.5 51.5 93.8 -6"
          fill="none"
          stroke="#e7c67d"
          strokeOpacity="0.7"
          strokeWidth="1"
        />

        {/* Texto siguiendo la curvatura de la franja */}
        <text
          fill="#fffaf3"
          fontSize={fontSize}
          fontWeight="700"
          letterSpacing="1"
          dominantBaseline="central"
          className="uppercase"
          style={{ fontFamily: 'inherit' }}
        >
          <textPath
            href={`#${pathId}`}
            startOffset="50%"
            textAnchor="middle"
          >
            {cleanLabel}
          </textPath>
        </text>
      </svg>
    </div>
  );
};
