import React, { useState } from 'react';
import { Home } from 'lucide-react';

export function SmartImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-neutral-100 text-neutral-500 ${className}`}
      >
        <Home className="w-8 h-8 opacity-60 mb-1.5" />
        <span className="text-[11px] font-semibold text-neutral-600">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
