import { useState } from 'react';
import type { ProductImage } from '../../interfaces/ProductInterface';
import { SafeImage } from '../common/SafeImage';
import './product-gallery.css';

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export const ProductGallery = ({ images, productName }: ProductGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = images[activeIndex] ?? images[0];

  return (
    <div className="noire-gallery">
      <div className="noire-gallery__main">
        <SafeImage
          src={current?.url}
          alt={current?.alt || productName}
          loading="eager"
          className="noire-gallery__main-img"
        />
      </div>

      {images.length > 1 && (
        <div className="noire-gallery__thumbs" role="tablist" aria-label="Product images">
          {images.map((img, idx) => (
            <button
              key={`${img.url}-${idx}`}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`noire-gallery__thumb ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              <SafeImage src={img.url} alt={img.alt || `${productName} thumbnail ${idx + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
