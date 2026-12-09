import { useState } from 'react';

/**
 * Image with a graceful, on-brand fallback.
 * If the photo has not been added to /public/images yet, the visitor sees a
 * warm textured tile instead of a broken icon — and YOU see the exact filename
 * you need to drop in.
 */
export default function Img({ src, alt = '', className = '', caption, ...rest }) {
  const [failed, setFailed] = useState(false);
  const filename = src?.split('/').pop();

  if (failed || !src) {
    return (
      <div
        className={`relative flex h-full w-full items-end overflow-hidden bg-gradient-to-br from-paper3 via-paper2 to-paper ${className}`}
        {...rest}
      >
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: 'repeating-linear-gradient(135deg, rgba(154,117,38,0.12) 0 2px, transparent 2px 9px)',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 48 48" className="h-10 w-10 text-brass/50" fill="none" stroke="currentColor" strokeWidth="1.2">
            <rect x="7" y="14" width="34" height="24" rx="4" />
            <path d="M7 30l9-8 7 6 6-5 12 10" />
            <circle cx="31" cy="22" r="3" />
            <path d="M17 14V9h14v5" />
          </svg>
        </div>
        <p className="relative z-10 w-full px-4 pb-3 font-sans text-[10px] uppercase tracking-[0.18em] text-brass">
          {import.meta.env.DEV ? `Add ${filename}` : 'Photo coming soon'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || caption || ''}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
      {...rest}
    />
  );
}
