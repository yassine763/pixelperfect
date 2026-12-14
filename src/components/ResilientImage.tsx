import React, { useState } from 'react';
import { SunMedium } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  style,
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1C2D25] via-[#2B4236] to-[#13201A] text-white/80 p-4 text-center"
      >
        <SunMedium className="w-6 h-6 text-[#EFE046]" aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-xs font-medium tracking-tight text-white/90">{fallbackTitle}</span>
        )}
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
      style={style}
      loading="lazy"
    />
  );
};
