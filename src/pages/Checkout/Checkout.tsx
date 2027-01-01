import { useState, type FormEvent } from 'react';
import { Alert, Col, Container, Form, Row, Stack } from 'react-bootstrap';
import { BsCheckCircleFill } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { EmptyCart } from '../../components/cart/EmptyCart';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { siteConfig } from '../../config/site-config';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { Order, PaymentMethod } from '../../interfaces/OrderInterface';
import { orderService } from '../../services/orderService';
import { formatCurrency } from '../../utils/formatCurrency';
import { isNonEmpty, isValidEmail, isValidPakistanPhone } from '../../utils/validation';
import './checkout.css';

export const Checkout = () => {
  useDocumentTitle('Checkout (Simulated)');
  const { items, totals, couponCode, couponMessage, applyCoupon, clearCart } = useCart();
  const { user } = useAuth();

  const [email, setEmail] = useState(user?.email ?? '');
  const [fullName, setFullName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [addressLine1, setAddressLine1] = useState(user?.addresses[0]?.addressLine1 ?? '');
  const [city, setCity] = useState(user?.addresses[0]?.city ?? '');
  const [state, setState] = useState(user?.addresses[0]?.state ?? '');
  const [sameBilling, setSameBilling] = useState(true);
  const [billingAddress1, setBillingAddress1] = useState('');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [couponInput, setCouponInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const extraShipping =
    shippingMethod === 'express'
      ? siteConfig.expressShippingFee
      : totals.shippingCost;
  const grandTotal = Math.max(0, totals.subtotal - totals.discount + extraShipping);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!isValidEmail(email)) next.email = 'Valid email is required.';
    if (!isNonEmpty(fullName)) next.fullName = 'Full name is required.';
    if (!isValidPakistanPhone(phone)) next.phone = 'Use Pakistani format e.g. 03123456789.';
    if (!isNonEmpty(addressLine1)) next.addressLine1 = 'Street address is required.';
    if (!isNonEmpty(city)) next.city = 'City is required.';
    if (!isNonEmpty(state)) next.state = 'Province / State is required.';
    if (!sameBilling && !isNonEmpty(billingAddress1)) next.billingAddress1 = 'Billing address required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || items.length === 0) return;
    setSubmitting(true);
    const shippingAddress = {
      id: `addr-${Date.now()}`,
      fullName,
      phone,
      addressLine1,
      city,
      state,
      isDefault: false,
    };
    const billingAddress = sameBilling
      ? shippingAddress
      : { ...shippingAddress, addressLine1: billingAddress1 };

    const res = await orderService.createMockOrder({
      id: `ord-${Date.now()}`,
      orderNumber: `NR-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerEmail: email,
      items,
      shippingAddress,
      billingAddress,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shippingCost: extraShipping,
      total: grandTotal,
      currency: 'PKR',
      paymentMethod,
      paymentStatus: 'mock_simulated',
      orderStatus: 'confirmed',
      couponCode: couponCode ?? undefined,
      isMockOrder: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setConfirmedOrder(res.data);
    clearCart();
    setSubmitting(false);
  };

  if (confirmedOrder) {
    return (
      <PageWrapper>
        <Container fluid="xl" className="py-5">
          <div className="noire-checkout-confirm">
            <BsCheckCircleFill size={44} className="mb-3" />
            <h1 className="section-heading mb-2">Mock Order Confirmed</h1>
            <p className="font-mono-meta mb-3">Reference: {confirmedOrder.orderNumber}</p>
            <Alert variant="secondary" className="text-start small mb-4">
              <strong>Simulation Notice:</strong> No real order, payment, or shipment has been
              processed. Payment integration and backend fulfillment are pending.
            </Alert>
            <p className="mb-4">
              Total (simulated): <strong>{formatCurrency(confirmedOrder.total)}</strong> via{' '}
              <strong>{confirmedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card (UI Preview)'}</strong>.
            </p>
            <Stack direction="horizontal" gap={3} className="justify-content-center flex-wrap">
              <Link to="/account/orders">
                <Button tone="primary">View Orders</Button>
              </Link>
              <Link to="/shop">
                <Button tone="outline">Continue Shopping</Button>
              </Link>
            </Stack>
          </div>
        </Container>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="noire-checkout">
        <Container fluid="xl" className="pt-4 pb-5">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
          <h1 className="section-heading mb-2">Checkout</h1>
          <Alert variant="secondary" className="small mb-4">
            <strong>Frontend Preview:</strong> Checkout is simulated with mock data. No real payments are charged.
          </Alert>

          {items.length === 0 ? (
            <EmptyCart />
          ) : (
            <Form onSubmit={handleSubmit} noValidate>
              <Row className="g-4">
                <Col xs={12} lg={7}>
                  <Stack gap={4}>
                    <div className="noire-checkout__card">
                      <h2 className="noire-checkout__heading">1. Contact Information</h2>
                      <Form.Group className="mb-3">
                        <Form.Label>Email *</Form.Label>
                        <Form.Control
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          isInvalid={Boolean(errors.email)}
                        />
                        <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                      </Form.Group>
                    </div>

                    <div className="noire-checkout__card">
                      <h2 className="noire-checkout__heading">2. Shipping Address</h2>
                      <Row className="g-3">
                        <Col md={6}>
                          <Form.Label>Full Name *</Form.Label>
                          <Form.Control
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            isInvalid={Boolean(errors.fullName)}
                          />
                          <Form.Control.Feedback type="invalid">{errors.fullName}</Form.Control.Feedback>
                        </Col>
                        <Col md={6}>
                          <Form.Label>Phone *</Form.Label>
                          <Form.Control
                            placeholder="03123456789"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            isInvalid={Boolean(errors.phone)}
                          />
                          <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                        </Col>
                        <Col xs={12}>
                          <Form.Label>Address Line 1 *</Form.Label>
                          <Form.Control
                            value={addressLine1}
                            onChange={(e) => setAddressLine1(e.target.value)}
                            isInvalid={Boolean(errors.addressLine1)}
                          />
                          <Form.Control.Feedback type="invalid">{errors.addressLine1}</Form.Control.Feedback>
                        </Col>
                        <Col md={6}>
                          <Form.Label>City *</Form.Label>
                          <Form.Control
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            isInvalid={Boolean(errors.city)}
                          />
                          <Form.Control.Feedback type="invalid">{errors.city}</Form.Control.Feedback>
                        </Col>
                        <Col md={6}>
                          <Form.Label>State / Province *</Form.Label>
                          <Form.Control
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                            isInvalid={Boolean(errors.state)}
                          />
                          <Form.Control.Feedback type="invalid">{errors.state}</Form.Control.Feedback>
                        </Col>
                      </Row>

                      <Form.Check
                        className="mt-3"
                        type="checkbox"
                        id="same-billing"
                        label="Billing address same as shipping"
                        checked={sameBilling}
                        onChange={(e) => setSameBilling(e.target.checked)}
                      />

                      {!sameBilling && (
                        <Form.Group className="mt-3">
                          <Form.Label>Billing Address *</Form.Label>
                          <Form.Control
                            value={billingAddress1}
                            onChange={(e) => setBillingAddress1(e.target.value)}
                            isInvalid={Boolean(errors.billingAddress1)}
                          />
                          <Form.Control.Feedback type="invalid">{errors.billingAddress1}</Form.Control.Feedback>
                        </Form.Group>
                      )}
                    </div>

                    <div className="noire-checkout__card">
                      <h2 className="noire-checkout__heading">3. Shipping Method</h2>
                      <Stack gap={2}>
                        <Form.Check
                          type="radio"
                          id="ship-std"
                          name="shipping"
                          label={`Standard Shipping (${totals.shippingCost === 0 ? 'Free' : formatCurrency(totals.shippingCost)}) — 3–5 business days`}
                          checked={shippingMethod === 'standard'}
                          onChange={() => setShippingMethod('standard')}
                        />
                        <Form.Check
                          type="radio"
                          id="ship-exp"
                          name="shipping"
                          label={`Express Courier (${formatCurrency(siteConfig.expressShippingFee)}) — 1–2 business days`}
                          checked={shippingMethod === 'express'}
                          onChange={() => setShippingMethod('express')}
                        />
                      </Stack>
                    </div>

                    <div className="noire-checkout__card">
                      <h2 className="noire-checkout__heading">4. Payment Method (UI Preview)</h2>
                      <Stack gap={2}>
                        <Form.Check
                          type="radio"
                          id="pay-cod"
                          name="payment"
                          label="Cash on Delivery (COD)"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                        />
                        <Form.Check
                          type="radio"
                          id="pay-card"
                          name="payment"
                          label="Credit / Debit Card (Display only — not integrated yet)"
                          checked={paymentMethod === 'card'}
                          onChange={() => setPaymentMethod('card')}
                        />
                      </Stack>
                      {paymentMethod === 'card' && (
                        <p className="small text-muted-noire mt-2 mb-0">
                          Card fields are intentionally omitted until a real payment gateway is connected.
                        </p>
                      )}
                    </div>
                  </Stack>
                </Col>

                <Col xs={12} lg={5}>
                  <div className="noire-checkout__card">
                    <h2 className="noire-checkout__heading">Order Summary</h2>
                    <Stack gap={3} className="mb-3">
                      {items.map((item) => (
                        <div key={item.id} className="noire-checkout__item">
                          <div className="noire-checkout__thumb">
                            <SafeImage src={item.productSnapshot.mainImage} alt={item.productSnapshot.name} />
                          </div>
                          <div className="flex-grow-1">
                            <div className="fw-semibold small">{item.productSnapshot.name}</div>
                            <div className="font-mono-meta text-muted-noire">
                              Qty {item.quantity} {item.selectedSize ? `· ${item.selectedSize}` : ''}
                            </div>
                          </div>
                          <span className="font-mono-meta fw-bold">{formatCurrency(item.lineTotal)}</span>
                        </div>
                      ))}
                    </Stack>

                    <div className="d-flex gap-2 mb-2">
                      <Form.Control
                        placeholder="Coupon code (NOIRE10)"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                      />
                      <Button type="button" tone="outline" onClick={() => void applyCoupon(couponInput)}>
                        Apply
                      </Button>
                    </div>
                    {couponMessage && <p className="small text-muted-noire mb-3">{couponMessage}</p>}

                    <div className="noire-checkout__totals">
                      <div><span>Subtotal</span><strong>{formatCurrency(totals.subtotal)}</strong></div>
                      {totals.discount > 0 && (
                        <div><span>Discount</span><strong>-{formatCurrency(totals.discount)}</strong></div>
                      )}
                      <div><span>Shipping</span><strong>{extraShipping === 0 ? 'Free' : formatCurrency(extraShipping)}</strong></div>
                      <div className="is-grand"><span>Total</span><strong>{formatCurrency(grandTotal)}</strong></div>
                    </div>

                    <Button type="submit" tone="primary" className="w-100 mt-4" loading={submitting}>
                      Place Mock Order
                    </Button>
                  </div>
                </Col>
              </Row>
            </Form>
          )}
        </Container>
      </div>
    </PageWrapper>
  );
};
