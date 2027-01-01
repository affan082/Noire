import { calculateDiscountPercent } from '../../utils/calculateDiscount';
import { formatCurrency } from '../../utils/formatCurrency';
import './product-price.css';

interface ProductPriceProps {
  price: number;
  compareAtPrice?: number;
  currency?: string;
  size?: 'sm' | 'lg';
}

export const ProductPrice = ({
  price,
  compareAtPrice,
  currency = 'PKR',
  size = 'sm',
}: ProductPriceProps) => {
  const discount = calculateDiscountPercent(price, compareAtPrice);

  return (
    <div className={`noire-price noire-price--${size}`}>
      <span className="noire-price__current">{formatCurrency(price, currency)}</span>
      {compareAtPrice && compareAtPrice > price && (
        <>
          <span className="noire-price__compare">{formatCurrency(compareAtPrice, currency)}</span>
          {size === 'lg' && discount > 0 && (
            <span className="noire-price__discount">-{discount}%</span>
          )}
        </>
      )}
    </div>
  );
};
