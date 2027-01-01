import { Stack } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site-config';
import type { CartTotals } from '../../interfaces/CartInterface';
import { formatCurrency } from '../../utils/formatCurrency';
import { Button } from '../common/Button';
import './cart-summary.css';

interface CartSummaryProps {
  totals: CartTotals;
  couponCode?: string | null;
  showCheckoutCta?: boolean;
  onCheckoutClick?: () => void;
}

export const CartSummary = ({
  totals,
  couponCode,
  showCheckoutCta = true,
  onCheckoutClick,
}: CartSummaryProps) => {
  const freeShippingRemaining = Math.max(0, siteConfig.freeShippingThreshold - totals.subtotal);

  return (
    <div className="noire-cart-summary">
      <h3 className="noire-cart-summary__title">Order Summary</h3>

      <Stack gap={2} className="noire-cart-summary__rows">
        <div className="noire-cart-summary__row">
          <span>Subtotal</span>
          <span>{formatCurrency(totals.subtotal)}</span>
        </div>

        {totals.discount > 0 && (
          <div className="noire-cart-summary__row is-discount">
            <span>Discount {couponCode ? `(${couponCode})` : ''}</span>
            <span>-{formatCurrency(totals.discount)}</span>
          </div>
        )}

        <div className="noire-cart-summary__row">
          <span>Shipping estimate</span>
          <span>{totals.shippingCost === 0 ? 'Free' : formatCurrency(totals.shippingCost)}</span>
        </div>
      </Stack>

      {totals.subtotal > 0 && freeShippingRemaining > 0 && (
        <p className="noire-cart-summary__note">
          Add {formatCurrency(freeShippingRemaining)} more for free shipping.
        </p>
      )}

      <div className="noire-cart-summary__total">
        <span>Total</span>
        <span>{formatCurrency(totals.total)}</span>
      </div>

      {showCheckoutCta && (
        <Stack gap={2} className="mt-3">
          <Link to="/checkout" onClick={onCheckoutClick} className="d-grid">
            <Button tone="primary" className="w-100">
              Proceed to Checkout
            </Button>
          </Link>
          <Link to="/shop" onClick={onCheckoutClick} className="d-grid">
            <Button tone="outline" className="w-100">
              Continue Shopping
            </Button>
          </Link>
        </Stack>
      )}
    </div>
  );
};
