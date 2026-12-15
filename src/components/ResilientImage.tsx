import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

/**
 * Image component adhering to Zero-Broken-Image Policy:
 * always passes referrerPolicy="no-referrer" and renders a styled hardware
 * fallback container if loading fails.
 */
export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5F5F7] to-[#E5E5EA] text-[#6E6E73] p-6 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <Smartphone className="w-10 h-10 text-[#FF6A00] mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-center text-[#111113]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
