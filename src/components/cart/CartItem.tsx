import { BsTrash } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import type { CartItem as CartItemType } from '../../interfaces/CartInterface';
import { formatCurrency } from '../../utils/formatCurrency';
import { SafeImage } from '../common/SafeImage';
import { QuantitySelector } from '../product/QuantitySelector';
import './cart-item.css';

interface CartItemProps {
  item: CartItemType;
  onUpdateQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  compact?: boolean;
}

export const CartItem = ({ item, onUpdateQty, onRemove, compact = false }: CartItemProps) => (
  <div className={`noire-cart-item ${compact ? 'noire-cart-item--compact' : ''}`}>
    <Link to={`/products/${item.productSnapshot.slug}`} className="noire-cart-item__media">
      <SafeImage src={item.productSnapshot.mainImage} alt={item.productSnapshot.name} />
    </Link>

    <div className="noire-cart-item__info">
      <div className="noire-cart-item__top">
        <Link to={`/products/${item.productSnapshot.slug}`} className="noire-cart-item__title">
          {item.productSnapshot.name}
        </Link>
        <button
          type="button"
          className="noire-cart-item__remove"
          aria-label={`Remove ${item.productSnapshot.name}`}
          onClick={() => onRemove(item.id)}
        >
          <BsTrash size={14} />
        </button>
      </div>

      <div className="noire-cart-item__meta">
        {item.selectedColor && <span>{item.selectedColor}</span>}
        {item.selectedColor && item.selectedSize && <span>/</span>}
        {item.selectedSize && <span>Size {item.selectedSize}</span>}
      </div>

      <div className="noire-cart-item__bottom">
        <QuantitySelector value={item.quantity} onChange={(qty) => onUpdateQty(item.id, qty)} />
        <span className="noire-cart-item__total">{formatCurrency(item.lineTotal)}</span>
      </div>
    </div>
  </div>
);
