import { useEffect, useState } from 'react';
import { Badge, Container, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Spinner } from '../../components/common/Spinner';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { Order } from '../../interfaces/OrderInterface';
import { orderService } from '../../services/orderService';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import './orders.css';

export const Orders = () => {
  useDocumentTitle('Order History');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void orderService.getOrders().then((res) => {
      setOrders(res.data);
      setLoading(false);
    });
  }, []);

  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Account', to: '/account' }, { label: 'Orders' }]} />
        <h1 className="section-heading mb-4">Order History (Mock)</h1>

        {loading ? (
          <Spinner />
        ) : (
          <div className="noire-orders-table-wrap">
            <Table responsive hover className="mb-0">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td className="font-mono-meta fw-bold">{order.orderNumber}</td>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>{order.items.reduce((s, i) => s + i.quantity, 0)}</td>
                    <td>
                      <Badge bg="dark" className="text-uppercase">{order.orderStatus}</Badge>
                    </td>
                    <td className="font-mono-meta fw-bold">{formatCurrency(order.total)}</td>
                    <td className="text-end">
                      <Link to={`/account/orders/${order.id}`} className="text-decoration-underline small">
                        Details →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Container>
    </PageWrapper>
  );
};
