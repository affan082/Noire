import { Stack } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import { Button } from '../common/Button';
import { Drawer } from '../common/Drawer';
import { CartItem } from './CartItem';
import { EmptyCart } from './EmptyCart';
import './mini-cart-drawer.css';

export const MiniCartDrawer = () => {
  const { items, totals, isMiniCartOpen, closeMiniCart, updateQuantity, removeItem } = useCart();

  return (
    <Drawer
      show={isMiniCartOpen}
      onHide={closeMiniCart}
      placement="end"
      title={`Bag (${totals.itemCount})`}
      className="noire-minicart"
    >
      {items.length === 0 ? (
        <EmptyCart onClose={closeMiniCart} />
      ) : (
        <div className="noire-minicart__layout">
          <div className="noire-minicart__items">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                compact
                onUpdateQty={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>

          <div className="noire-minicart__footer">
            <div className="noire-minicart__subtotal">
              <span>Subtotal</span>
              <strong>{formatCurrency(totals.subtotal)}</strong>
            </div>
            <p className="noire-minicart__hint">
              {totals.shippingCost === 0
                ? 'You qualify for free shipping.'
                : 'Shipping & discounts calculated at checkout.'}
            </p>
            <Stack gap={2}>
              <Link to="/checkout" onClick={closeMiniCart}>
                <Button tone="primary" className="w-100">
                  Checkout
                </Button>
              </Link>
              <Link to="/cart" onClick={closeMiniCart}>
                <Button tone="outline" className="w-100">
                  View Full Bag
                </Button>
              </Link>
            </Stack>
          </div>
        </div>
      )}
    </Drawer>
  );
};
