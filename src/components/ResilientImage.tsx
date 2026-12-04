import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  onClick?: () => void;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  onClick,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        onClick={onClick}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1E4936] via-[#193B2C] to-[#122B20] text-[#FAF7F0] p-6 text-center ${className}`}
      >
        <Coffee className="w-8 h-8 text-[#D4B982] mb-3 opacity-80" strokeWidth={1.5} />
        <span className="font-editorial text-lg font-bold tracking-wide">
          {fallbackTitle || 'کافه'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      onClick={onClick}
      className={className}
      loading="eager"
    />
  );
}
