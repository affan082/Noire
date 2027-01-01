import { BsHeart, BsHeartFill } from 'react-icons/bs';
import { useWishlist } from '../../hooks/useWishlist';
import './wishlist-button.css';

interface WishlistButtonProps {
  productId: string;
  color?: string;
  size?: 'sm' | 'md';
  label?: boolean;
}

export const WishlistButton = ({
  productId,
  color,
  size = 'sm',
  label = false,
}: WishlistButtonProps) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const active = isInWishlist(productId);

  return (
    <button
      type="button"
      className={`noire-wishlist-btn noire-wishlist-btn--${size} ${active ? 'is-active' : ''}`}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(productId, color);
      }}
    >
      {active ? (
        <BsHeartFill size={size === 'sm' ? 14 : 17} />
      ) : (
        <BsHeart size={size === 'sm' ? 14 : 17} />
      )}
      {label && <span>{active ? 'Saved' : 'Save'}</span>}
    </button>
  );
};
