import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  fit = 'cover',
  loading = 'lazy',
}: ResilientImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = failedSrc === src;

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#12141D] via-[#191D2B] to-[#090A0F] p-8 text-center ${className}`}
      >
        <svg
          width="72"
          height="72"
          viewBox="0 0 72 72"
          fill="none"
          aria-hidden="true"
          className="mb-4 text-[#82EC88]/80"
        >
          <circle cx="36" cy="26" r="10" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M27 33C22 39 18 46 15 53M31 35C29 43 26 51 24 58M36 36V60M41 35C43 43 46 51 48 58M45 33C50 39 54 46 57 53"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="2 4"
          />
          <circle cx="32" cy="25" r="2" fill="currentColor" />
          <circle cx="40" cy="25" r="2" fill="currentColor" />
        </svg>
        <p className="font-display text-base font-semibold text-[#F5F6FA]">
          {title || 'Octi the Space Octopus'}
        </p>
        <p className="mt-1 max-w-xs text-xs text-[#9DA5B8]">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailedSrc(src)}
        className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${imgClassName}`}
      />
    </div>
  );
}
