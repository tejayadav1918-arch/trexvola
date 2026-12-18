import { useState } from 'react';
import { Package } from 'lucide-react';

/**
 * Image with lazy loading and a branded fallback if the image fails to load.
 * The parent should control size (e.g. `h-full w-full` or an aspect ratio).
 */
export default function SmartImage({ src, alt, className = '', eager = false, zoom = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-navy-deep via-navy to-navy-deep ${className}`}
      >
        <Package className="h-10 w-10 text-brand-orange/70" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${zoom ? 'transition-transform duration-700 group-hover:scale-105' : ''} ${className}`}
    />
  );
}
