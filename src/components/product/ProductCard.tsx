import { BsStarFill } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import type { Product } from '../../interfaces/ProductInterface';
import { SafeImage } from '../common/SafeImage';
import { WishlistButton } from '../wishlist/WishlistButton';
import { ProductBadge } from './ProductBadge';
import { ProductPrice } from './ProductPrice';
import './product-card.css';

export const ProductCard = ({ product }: { product: Product }) => {
  const inStock = product.isAvailable && (product.stockQuantity ?? 1) > 0;

  return (
    <article className="noire-product-card">
      <div className="noire-product-card__media-wrap">
        <Link to={`/products/${product.slug}`} className="noire-product-card__media-link">
          <SafeImage
            src={product.mainImage}
            alt={product.name}
            className="noire-product-card__img"
          />
        </Link>

        <div className="noire-product-card__badges">
          {product.isNewArrival && <ProductBadge label="New" tone="dark" />}
          {product.isOnSale && <ProductBadge label="Sale" tone="sale" />}
          {!product.isNewArrival && product.isBestSeller && (
            <ProductBadge label="Best Seller" tone="muted" />
          )}
        </div>

        <div className="noire-product-card__wishlist">
          <WishlistButton productId={product.id} size="sm" />
        </div>
      </div>

      <div className="noire-product-card__body">
        <Link to={`/products/${product.slug}`} className="noire-product-card__title">
          {product.name}
        </Link>

        <ProductPrice
          price={product.price}
          compareAtPrice={product.compareAtPrice}
          currency={product.currency}
          size="sm"
        />

        <div className="noire-product-card__meta">
          {typeof product.rating === 'number' && (
            <span className="noire-product-card__rating">
              <BsStarFill size={10} aria-hidden="true" />
              {product.rating.toFixed(1)}
              {typeof product.reviewCount === 'number' && ` (${product.reviewCount})`}
            </span>
          )}
          <span className={`noire-product-card__stock ${inStock ? 'is-in' : 'is-out'}`}>
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>
    </article>
  );
};
