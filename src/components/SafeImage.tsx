import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority = 'auto',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  const resolvedSrc = src.startsWith('/images/')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;

  if (failed || !resolvedSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#2A2018] via-[#1E1712] to-[#171512] text-[#A9876A] p-4 text-center ${className}`}
      >
        <Coffee className="w-6 h-6 text-[#B77A4D]/80" strokeWidth={1.5} aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-xs font-medium text-[#C9B199]/90 line-clamp-2 max-w-[14ch]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
