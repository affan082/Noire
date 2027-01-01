import { useEffect, useState, type ImgHTMLAttributes } from 'react';
import { siteConfig } from '../../config/site-config';
import './safe-image.css';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export const SafeImage = ({
  src,
  alt,
  fallbackSrc = siteConfig.placeholderImage,
  className = '',
  loading = 'lazy',
  ...rest
}: SafeImageProps) => {
  const [imgSrc, setImgSrc] = useState<string>(src || fallbackSrc);

  useEffect(() => {
    setImgSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      className={`noire-safe-image ${className}`}
      onError={() => {
        if (imgSrc !== fallbackSrc) setImgSrc(fallbackSrc);
      }}
      {...rest}
    />
  );
};
