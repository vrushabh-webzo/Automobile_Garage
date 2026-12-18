// src/components/ui/LazyImage.jsx
import { useState } from 'react';

export function LazyImage({
  src,
  alt,
  width = 800,
  height = 540,
  className = '',
  eager = false,
}) {
  const [loaded, setLoaded] = useState(false);

  // Build responsive srcset for Unsplash URLs cleanly
  const hasQuery = src.includes('?');
  const srcSet = src.includes('images.unsplash.com')
    ? `${src}&w=480 480w, ${src}&w=900 900w, ${src}&w=1400 1400w`
    : undefined;

  return (
    <div className={`relative overflow-hidden bg-steel-800/30 ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-steel-800/40 backdrop-blur-sm" />
      )}
      <img
        src={src}
        srcSet={srcSet}
        sizes="(max-width: 768px) 100vw, 50vw"
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-700 ${
          loaded ? 'scale-100 blur-0 opacity-100' : 'scale-105 blur-md opacity-80'
        }`}
      />
      {!hasQuery && null}
    </div>
  );
}
