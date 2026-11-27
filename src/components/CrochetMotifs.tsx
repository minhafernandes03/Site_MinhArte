import React, { useState } from 'react';

/**
 * Logótipo Oficial MinhArte Handmade — carregado diretamente dos ficheiros vetoriais oficiais
 * sem deformações (proporções originais preservadas com w-auto e object-contain).
 */
export function MinhArteLogo({
  layout = 'vertical',
  size = 'md',
  className = '',
}: {
  layout?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  tone?: 'positive' | 'negative';
  className?: string;
}) {
  const isHorizontal = layout === 'horizontal';

  const heightClass = isHorizontal
    ? size === 'xl'
      ? 'h-16 sm:h-20'
      : size === 'lg'
      ? 'h-14 sm:h-16'
      : size === 'md'
      ? 'h-11 sm:h-14'
      : 'h-9 sm:h-10'
    : size === 'xl'
    ? 'h-36 sm:h-44'
    : size === 'lg'
    ? 'h-24 sm:h-28'
    : size === 'md'
    ? 'h-16 sm:h-20'
    : 'h-14';

  return (
    <img
      src={isHorizontal ? '/assets/logo-minharte-horizontal.svg' : '/assets/logo-minharte-oficial.svg'}
      alt="MinhArte Handmade"
      className={`${heightClass} w-auto object-contain select-none shrink-0 ${className}`}
    />
  );
}

/**
 * Símbolo Oficial Isolado MinhArte Handmade (coração de fios com agulha e círculo tracejado)
 */
export function MinhArteSymbol({
  className = 'w-10 h-10',
}: {
  className?: string;
  variant?: 'color' | 'mono' | 'negative';
}) {
  return (
    <img
      src="/assets/logo-minharte-simbolo.svg"
      alt=""
      aria-hidden="true"
      className={`object-contain select-none ${className}`}
    />
  );
}

export function CrochetStitchDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 py-3 ${className}`} aria-hidden="true">
      <svg className="w-28 h-3 text-[#839FB6]/60" viewBox="0 0 120 12" fill="none">
        <path
          d="M2 6C8 2 14 2 20 6C26 10 32 10 38 6C44 2 50 2 56 6C62 10 68 10 74 6C80 2 86 2 92 6C98 10 104 10 110 6C114 3.5 117 3.5 119 6"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <MinhArteSymbol className="w-8 h-8" />
      <svg className="w-28 h-3 text-[#839FB6]/60" viewBox="0 0 120 12" fill="none">
        <path
          d="M2 6C8 2 14 2 20 6C26 10 32 10 38 6C44 2 50 2 56 6C62 10 68 10 74 6C80 2 86 2 92 6C98 10 104 10 110 6C114 3.5 117 3.5 119 6"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function BotanicalLineAccent({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M40 72C40 50 40 28 40 12"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M40 54C30 50 24 41 25 32C33 34 39 43 40 54Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M40 42C50 38 56 29 55 20C47 22 41 31 40 42Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="12" r="4" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = '' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#B5DCE6]/35 via-[#FFFFFF] to-[#EECAB9]/35 text-[#171717] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <MinhArteSymbol className="w-12 h-12 mb-2 opacity-85" />
        <span className="font-subtitle text-xs font-light tracking-wide text-[#171717]/75 max-w-[20ch]">
          {alt}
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
