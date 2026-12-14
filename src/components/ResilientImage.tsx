import { useState } from 'react';
import { Monitor } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-[#F3F5F8] dark:bg-[#182030] text-[#475569] dark:text-[#94A3B8] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Monitor className="w-8 h-8 opacity-60" strokeWidth={1.5} />
        <p className="text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
