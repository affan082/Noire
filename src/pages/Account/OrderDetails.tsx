import { useEffect, useState } from 'react';
import { Badge, Col, Container, Row, Stack } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { ErrorState } from '../../components/common/ErrorState';
import { SafeImage } from '../../components/common/SafeImage';
import { Spinner } from '../../components/common/Spinner';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { Order } from '../../interfaces/OrderInterface';
import { orderService } from '../../services/orderService';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import './order-details.css';

const steps = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];

export const OrderDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useDocumentTitle(order ? `Order ${order.orderNumber}` : 'Order Details');

  useEffect(() => {
    void orderService.getOrderById(id ?? '').then((res) => {
      setOrder(res.data);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <PageWrapper>
        <Container fluid="xl" className="py-5"><Spinner /></Container>
      </PageWrapper>
    );
  }

  if (!order) {
    return (
      <PageWrapper>
        <Container fluid="xl" className="py-5">
          <ErrorState title="Order not found" message="We couldn't locate that mock order." />
        </Container>
      </PageWrapper>
    );
  }

  const activeIdx = steps.indexOf(order.orderStatus);

  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Orders', to: '/account/orders' },
            { label: order.orderNumber },
          ]}
        />
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <h1 className="section-heading">Order {order.orderNumber}</h1>
          <Badge bg="dark" className="text-uppercase">{order.orderStatus}</Badge>
        </div>

        {/* Status Timeline */}
        <div className="noire-timeline mb-4">
          {steps.map((step, idx) => (
            <div key={step} className={`noire-timeline__step ${idx <= activeIdx ? 'is-done' : ''}`}>
              <span className="noire-timeline__dot" />
              <span className="noire-timeline__label">{step}</span>
            </div>
          ))}
        </div>

        <Row className="g-4">
          <Col xs={12} lg={8}>
            <div className="noire-od-card">
              <h2 className="h6 text-uppercase fw-bold mb-3">Items</h2>
              <Stack gap={3}>
                {order.items.map((item) => (
                  <div key={item.id} className="d-flex align-items-center gap-3">
                    <div className="noire-od-thumb">
                      <SafeImage src={item.productSnapshot.mainImage} alt={item.productSnapshot.name} />
                    </div>
                    <div className="flex-grow-1">
                      <strong>{item.productSnapshot.name}</strong>
                      <div className="font-mono-meta text-muted-noire">
                        Qty {item.quantity} · {item.selectedSize ?? ''} {item.selectedColor ?? ''}
                      </div>
                    </div>
                    <strong className="font-mono-meta">{formatCurrency(item.lineTotal)}</strong>
                  </div>
                ))}
              </Stack>
            </div>
          </Col>

          <Col xs={12} lg={4}>
            <Stack gap={3}>
              <div className="noire-od-card">
                <h2 className="h6 text-uppercase fw-bold mb-2">Summary</h2>
                <p className="small mb-1">Placed: {formatDate(order.createdAt)}</p>
                <p className="small mb-2">Payment: {order.paymentMethod.toUpperCase()} (simulated)</p>
                <div className="d-flex justify-content-between small"><span>Subtotal</span><span>{formatCurrency(order.subtotal)}</span></div>
                <div className="d-flex justify-content-between small"><span>Discount</span><span>-{formatCurrency(order.discount)}</span></div>
                <div className="d-flex justify-content-between small"><span>Shipping</span><span>{order.shippingCost === 0 ? 'Free' : formatCurrency(order.shippingCost)}</span></div>
                <div className="d-flex justify-content-between fw-bold mt-2 pt-2 border-top"><span>Total</span><span>{formatCurrency(order.total)}</span></div>
              </div>
              <div className="noire-od-card">
                <h2 className="h6 text-uppercase fw-bold mb-2">Shipping Address</h2>
                <p className="small mb-0">
                  {order.shippingAddress.fullName}<br />
                  {order.shippingAddress.addressLine1}<br />
                  {order.shippingAddress.city}, {order.shippingAddress.state}<br />
                  {order.shippingAddress.phone}
                </p>
              </div>
            </Stack>
          </Col>
        </Row>
      </Container>
    </PageWrapper>
  );
};
