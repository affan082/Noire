import { BsBag } from 'react-icons/bs';
import { EmptyState } from '../common/EmptyState';
import './empty-cart.css';

export const EmptyCart = ({ onClose }: { onClose?: () => void }) => (
  <div className="noire-empty-cart">
    <EmptyState
      icon={<BsBag />}
      title="Your bag is empty"
      description="Discover monochrome essentials crafted for Men, Women, and Accessories."
      actionLabel="Continue Shopping"
      actionTo="/shop"
      onAction={onClose}
    />
  </div>
);
