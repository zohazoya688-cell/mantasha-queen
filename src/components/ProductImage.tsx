import React, { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  focusClass?: string;
  fallbackTitle?: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  className = '',
  focusClass = 'object-center',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFFFFF] via-[#FDF0F4] to-[#F8DDE5] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-2xl italic tracking-wide text-[#C4728C]">
          Manty Queen
        </span>
        {fallbackTitle && (
          <span className="mt-2 max-w-[18ch] text-xs font-medium text-[#6D5B61]">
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
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${focusClass} ${className}`}
    />
  );
};
