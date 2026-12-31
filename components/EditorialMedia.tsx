'use client';

import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface EditorialMediaProps {
  src: string;
  alt: string;
  placeholderNote?: string;
  className?: string;
  imgClassName?: string;
  showPlaceholderBadge?: boolean;
}

export default function EditorialMedia({
  src,
  alt,
  placeholderNote,
  className = '',
  imgClassName = '',
  showPlaceholderBadge = false,
}: EditorialMediaProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#2D1A12] ${className}`}
    >
      {!hasError && src ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#3A2217] via-[#26150E] to-[#1B100B] p-6 text-center text-[#FBF7F0]/75">
          <ImageIcon className="h-6 w-6 text-[#FFBD79]" aria-hidden="true" />
          <span className="text-xs font-medium tracking-wide">
            {placeholderNote || alt}
          </span>
        </div>
      )}
      {showPlaceholderBadge && placeholderNote && !hasError && (
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-[#1B100B]/65 px-2.5 py-1 text-[11px] font-medium text-[#FBF7F0]/85 backdrop-blur-sm">
          {placeholderNote}
        </div>
      )}
    </div>
  );
}
