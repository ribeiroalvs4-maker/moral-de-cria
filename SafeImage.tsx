import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  objectPosition?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  objectPosition = 'center center',
  className = '',
  loading = 'lazy',
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1A1D] via-[#111113] to-[#0A0A0B] text-ash p-6 text-center ${className}`}
      >
        <ImageOff className="w-6 h-6 mb-3 opacity-60" strokeWidth={1.5} />
        <span className="text-xs leading-relaxed max-w-[28ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : loading}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{objectPosition}}
      className={`object-cover ${className}`}
    />
  );
}
