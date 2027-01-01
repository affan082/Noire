import { useEffect, useState } from 'react';
import { Form, Table } from 'react-bootstrap';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { Order, OrderStatus } from '../../interfaces/OrderInterface';
import { orderService } from '../../services/orderService';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import { AdminLayout } from '../AdminLayout';
import './admin-orders.css';

const statuses: OrderStatus[] = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

export const AdminOrders = () => {
  useDocumentTitle('Admin Orders');
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    void orderService.getOrders().then((res) => setOrders(res.data));
  }, []);

  const handleStatusChange = async (id: string, status: OrderStatus) => {
    await orderService.updateMockOrderStatus(id, status);
    const res = await orderService.getOrders();
    setOrders(res.data);
  };

  return (
    <AdminLayout>
      <h1 className="section-heading mb-4">Orders ({orders.length})</h1>
      <div className="noire-admin-orders-panel">
        <Table responsive hover className="mb-0 align-middle">
          <thead>
            <tr><th>Order #</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="font-mono-meta fw-bold">{order.orderNumber}</td>
                <td>{order.shippingAddress.fullName}</td>
                <td>{formatDate(order.createdAt)}</td>
                <td className="font-mono-meta">{formatCurrency(order.total)}</td>
                <td>
                  <Form.Select
                    size="sm"
                    value={order.orderStatus}
                    onChange={(e) => void handleStatusChange(order.id, e.target.value as OrderStatus)}
                    style={{ maxWidth: 160 }}
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>{s.toUpperCase()}</option>
                    ))}
                  </Form.Select>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </AdminLayout>
  );
};
