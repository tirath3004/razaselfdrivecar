'use client';

import Image from 'next/image';
import { useState } from 'react';

const FALLBACK_SRC = '/img/placeholder.svg';

export default function SafeImage({ src, alt, width, height, priority = false, className = '', sizes, unoptimized = false }) {
  const [currentSrc, setCurrentSrc] = useState(src || FALLBACK_SRC);

  return (
    <Image
      src={currentSrc || FALLBACK_SRC}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      className={className}
      unoptimized={unoptimized}
      onError={() => {
        if (currentSrc !== FALLBACK_SRC) setCurrentSrc(FALLBACK_SRC);
      }}
    />
  );
}
