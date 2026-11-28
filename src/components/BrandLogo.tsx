import React from 'react';
import { assetUrl } from '../utils/assets';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  const imgHeightClass =
    size === 'sm'
      ? 'h-10 sm:h-11'
      : size === 'lg'
      ? 'h-20 sm:h-24'
      : 'h-14 sm:h-16';

  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <img
        src={assetUrl('assets/logo/logo.png')}
        alt="Kinder Story Space"
        className={`${imgHeightClass} w-auto object-contain drop-shadow-sm transition-transform duration-200 hover:scale-105`}
        loading="eager"
      />
      {showTagline && (
        <span className="block text-xs font-semibold text-[#56607E] mt-1 tracking-wide">
          Ruang Cerita Anak &amp; Pembelajaran PGPAUD
        </span>
      )}
    </div>
  );
};

