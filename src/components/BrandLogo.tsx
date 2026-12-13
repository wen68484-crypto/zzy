import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
}) => {
  const iconDims =
    size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-10 h-10' : 'w-7 h-7';
  const textDims =
    size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base';

  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      <img
        src="/assets/official_logo.png"
        alt="智臻源官方标识"
        className={`${iconDims} object-contain drop-shadow-[0_4px_10px_rgba(37,99,235,0.22)] shrink-0`}
      />
      {showText && (
        <span className={`${textDims} font-bold tracking-tight text-slate-900`}>
          智臻源
        </span>
      )}
    </div>
  );
};
