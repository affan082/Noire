import { useState, type FormEvent } from 'react';
import { Col, Container, Form, Row } from 'react-bootstrap';
import { CartItem } from '../../components/cart/CartItem';
import { CartSummary } from '../../components/cart/CartSummary';
import { EmptyCart } from '../../components/cart/EmptyCart';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useCart } from '../../hooks/useCart';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './cart.css';

export const Cart = () => {
  useDocumentTitle('Shopping Bag');
  const { items, totals, couponCode, couponMessage, updateQuantity, removeItem, applyCoupon, removeCoupon } =
    useCart();
  const [codeInput, setCodeInput] = useState('');
  const [applying, setApplying] = useState(false);

  const handleCoupon = async (e: FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    setApplying(true);
    const ok = await applyCoupon(codeInput);
    if (ok) setCodeInput('');
    setApplying(false);
  };

  return (
    <PageWrapper>
      <div className="noire-cart-page">
        <Container fluid="xl" className="pt-4 pb-5">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
          <h1 className="section-heading mb-4">Your Bag ({totals.itemCount})</h1>

          {items.length === 0 ? (
            <EmptyCart />
          ) : (
            <Row className="g-4">
              <Col xs={12} lg={8}>
                <div className="noire-cart-page__list">
                  {items.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onUpdateQty={updateQuantity}
                      onRemove={removeItem}
                    />
                  ))}
                </div>

                <Form onSubmit={handleCoupon} className="noire-cart-page__coupon mt-4">
                  <Form.Control
                    placeholder="Coupon code (try NOIRE10 or WELCOME500)"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    className="noire-cart-page__coupon-input"
                  />
                  <Button type="submit" tone="outline" loading={applying}>
                    Apply
                  </Button>
                  {couponCode && (
                    <Button type="button" tone="ghost" onClick={removeCoupon}>
                      Remove {couponCode}
                    </Button>
                  )}
                </Form>
                {couponMessage && <p className="font-mono-meta text-muted-noire mt-2">{couponMessage}</p>}
              </Col>

              <Col xs={12} lg={4}>
                <CartSummary totals={totals} couponCode={couponCode} />
              </Col>
            </Row>
          )}
        </Container>
      </div>
    </PageWrapper>
  );
};
