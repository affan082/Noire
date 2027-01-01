import type { ProductColor } from '../../interfaces/ProductInterface';
import type { ProductVariant } from '../../interfaces/ProductVariantInterface';
import './variant-selector.css';

interface VariantSelectorProps {
  colors?: ProductColor[];
  sizes?: string[];
  variants?: ProductVariant[];
  selectedColor?: string;
  selectedSize?: string;
  onSelectColor: (colorName: string) => void;
  onSelectSize: (size: string) => void;
  sizeError?: string;
}

export const VariantSelector = ({
  colors = [],
  sizes = [],
  variants = [],
  selectedColor,
  selectedSize,
  onSelectColor,
  onSelectSize,
  sizeError,
}: VariantSelectorProps) => {
  const isSizeUnavailable = (size: string): boolean => {
    if (variants.length === 0) return false;
    const matching = variants.filter(
      (v) => v.size === size && (!selectedColor || v.color.name === selectedColor),
    );
    if (matching.length === 0) return false;
    return matching.every((v) => !v.isAvailable || v.stockQuantity <= 0);
  };

  return (
    <div className="noire-variants">
      {colors.length > 0 && (
        <div className="noire-variants__group">
          <span className="noire-variants__label">
            Color: <strong>{selectedColor || 'Select'}</strong>
          </span>
          <div className="noire-variants__options">
            {colors.map((color) => (
              <button
                key={color.name}
                type="button"
                className={`noire-swatch ${selectedColor === color.name ? 'is-selected' : ''}`}
                aria-label={color.name}
                aria-pressed={selectedColor === color.name}
                title={color.name}
                onClick={() => onSelectColor(color.name)}
              >
                <span
                  className="noire-swatch__dot"
                  style={{ backgroundColor: color.hex }}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {sizes.length > 0 && (
        <div className="noire-variants__group">
          <span className="noire-variants__label">
            Size: <strong>{selectedSize || 'Required'}</strong>
          </span>
          <div className="noire-variants__options">
            {sizes.map((size) => {
              const disabled = isSizeUnavailable(size);
              return (
                <button
                  key={size}
                  type="button"
                  disabled={disabled}
                  className={`noire-size-pill ${selectedSize === size ? 'is-selected' : ''}`}
                  aria-pressed={selectedSize === size}
                  onClick={() => onSelectSize(size)}
                >
                  {size}
                </button>
              );
            })}
          </div>
          {sizeError && <span className="noire-variants__error">{sizeError}</span>}
        </div>
      )}
    </div>
  );
};
