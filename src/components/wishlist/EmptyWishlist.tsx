import { BsHeart } from 'react-icons/bs';
import { EmptyState } from '../common/EmptyState';
import './empty-wishlist.css';

export const EmptyWishlist = () => (
  <div className="noire-empty-wishlist">
    <EmptyState
      icon={<BsHeart />}
      title="Your wishlist is empty"
      description="Save pieces you love to revisit or move them straight into your bag."
      actionLabel="Explore Collection"
      actionTo="/shop"
    />
  </div>
);
