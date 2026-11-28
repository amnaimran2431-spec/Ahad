import React, { useState } from 'react';
import { Car } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#151515] via-[#0D0E12] to-[#08090B] text-center p-6 ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-[#C8A96A]/35 flex items-center justify-center mb-3 text-[#C8A96A]">
          <Car className="w-5 h-5" />
        </div>
        <span className="text-xs tracking-[0.2em] text-[#C8A96A] font-medium">
          ZEENAT STUDIO
        </span>
        {fallbackTitle && (
          <span className="mt-1 text-sm text-[#BFC3C9] font-medium">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
