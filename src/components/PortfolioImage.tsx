import { useState } from 'react';
import { Layers } from 'lucide-react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function PortfolioImage({
  src,
  alt,
  title,
  className = '',
  containerClassName = '',
  loading = 'lazy',
}: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#ECEFF4] via-[#E2E7F0] to-[#D5DCE8] dark:from-[#1A1F2B] dark:via-[#141822] dark:to-[#0F131B] text-[#4B5565] dark:text-[#9AA4B5] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-8 h-8 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        {title && (
          <span className="font-display text-sm font-semibold tracking-tight text-[#1E2430] dark:text-[#E5E9F0]">
            {title}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#ECEFF4] dark:bg-[#171B23] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
