import React from 'react';

export type MonogramSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type MonogramVariant = 'brand' | 'gold' | 'light' | 'dark' | 'monochrome' | 'receipt';

interface MonogramProps {
  size?: MonogramSize;
  variant?: MonogramVariant;
  showText?: boolean;
  showTagline?: boolean;
  subtext?: string;
  className?: string;
  onClick?: () => void;
}

export const Monogram: React.FC<MonogramProps> = ({
  size = 'md',
  variant = 'brand',
  showText = false,
  showTagline = false,
  subtext,
  className = '',
  onClick,
}) => {
  // Dimension calculations
  const sizeMap: Record<MonogramSize, { svgSize: number; boxClass: string; textSize: string; subtextSize: string }> = {
    xs: { svgSize: 24, boxClass: 'w-6 h-6 rounded-md', textSize: 'text-sm font-semibold', subtextSize: 'text-[10px]' },
    sm: { svgSize: 32, boxClass: 'w-8 h-8 rounded-lg', textSize: 'text-base font-bold', subtextSize: 'text-xs' },
    md: { svgSize: 42, boxClass: 'w-11 h-11 rounded-xl', textSize: 'text-lg font-bold', subtextSize: 'text-xs' },
    lg: { svgSize: 56, boxClass: 'w-14 h-14 rounded-2xl', textSize: 'text-xl font-bold', subtextSize: 'text-sm' },
    xl: { svgSize: 72, boxClass: 'w-20 h-20 rounded-3xl', textSize: 'text-2xl font-extrabold', subtextSize: 'text-sm' },
    '2xl': { svgSize: 96, boxClass: 'w-24 h-24 rounded-3xl', textSize: 'text-3xl font-black', subtextSize: 'text-base' },
  };

  const { svgSize, boxClass, textSize, subtextSize } = sizeMap[size] || sizeMap.md;

  // Variants styling
  const variantStyles: Record<MonogramVariant, { bgGradient: string; stroke: string; textFill: string; goldFill: string; border: string }> = {
    brand: {
      bgGradient: 'from-brand-900 via-brand-800 to-slate-900',
      stroke: '#fbbf24',
      textFill: '#ffffff',
      goldFill: '#fbbf24',
      border: 'border-amber-400/40 shadow-lg shadow-brand-900/30',
    },
    gold: {
      bgGradient: 'from-amber-600 via-yellow-600 to-amber-700',
      stroke: '#ffffff',
      textFill: '#ffffff',
      goldFill: '#ffffff',
      border: 'border-amber-300 shadow-lg shadow-amber-600/30',
    },
    dark: {
      bgGradient: 'from-slate-900 via-slate-800 to-slate-950',
      stroke: '#818cf8',
      textFill: '#ffffff',
      goldFill: '#fbbf24',
      border: 'border-slate-700/80 shadow-md',
    },
    light: {
      bgGradient: 'from-brand-50 via-white to-brand-100',
      stroke: '#4f46e5',
      textFill: '#1e1b4b',
      goldFill: '#d97706',
      border: 'border-brand-200 shadow-sm',
    },
    monochrome: {
      bgGradient: 'from-slate-900 to-black',
      stroke: '#ffffff',
      textFill: '#ffffff',
      goldFill: '#e2e8f0',
      border: 'border-white/20',
    },
    receipt: {
      bgGradient: 'from-white to-white',
      stroke: '#000000',
      textFill: '#000000',
      goldFill: '#000000',
      border: 'border-2 border-black',
    },
  };

  const currentVariant = variantStyles[variant] || variantStyles.brand;

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-3 select-none ${onClick ? 'cursor-pointer transition-transform hover:scale-[1.02]' : ''} ${className}`}
    >
      {/* Monogram Icon Container */}
      <div
        className={`relative flex items-center justify-center shrink-0 border bg-gradient-to-br ${currentVariant.bgGradient} ${currentVariant.border} ${boxClass} transition-all duration-300`}
      >
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full p-[14%]"
        >
          {/* Subtle cloche/hotel arch top dome */}
          <path
            d="M 28 32 C 28 18, 72 18, 72 32 L 72 35 L 28 35 Z"
            fill={currentVariant.goldFill}
            opacity="0.35"
          />
          <circle cx="50" cy="16" r="4.5" fill={currentVariant.goldFill} />

          {/* Interlocking SHFA letters with luxury serif styling */}
          <text
            x="50"
            y="64"
            textAnchor="middle"
            fontFamily="'Cinzel', 'Playfair Display', Georgia, serif"
            fontWeight="900"
            fontSize="27"
            fill={currentVariant.textFill}
            letterSpacing="2.5"
          >
            SHFA
          </text>

          {/* Bottom serving plate line & star accent */}
          <path
            d="M 22 74 L 78 74"
            stroke={currentVariant.stroke}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="50" cy="74" r="3" fill={currentVariant.goldFill} />
        </svg>
      </div>

      {/* Optional Brand Text Beside Monogram */}
      {(showText || subtext || showTagline) && (
        <div className="flex flex-col text-left">
          {showText && (
            <span
              className={`tracking-tight leading-tight text-slate-900 dark:text-white font-serif ${textSize}`}
            >
              Smart Hotel Food Availability
            </span>
          )}
          {subtext && (
            <span className={`text-slate-500 dark:text-slate-400 font-medium ${subtextSize}`}>
              {subtext}
            </span>
          )}
          {showTagline && !subtext && (
            <span className={`text-amber-600 dark:text-amber-400 font-medium tracking-wide ${subtextSize}`}>
              See What's Available • Order to Your Room
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Monogram;
