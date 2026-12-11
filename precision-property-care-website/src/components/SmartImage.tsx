import { useState } from 'react';
import { Home } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFF1F3] text-[#202A35]/70 p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-lg bg-[#202A35]/8 flex items-center justify-center mb-3">
          <Home className="w-5 h-5 text-[#202A35]/60" aria-hidden="true" />
        </div>
        <span className="text-sm font-medium text-[#202A35]/80">
          {fallbackTitle || 'Property Care Visual'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
