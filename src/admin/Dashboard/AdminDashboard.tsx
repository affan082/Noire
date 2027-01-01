import { useEffect, useState } from 'react';
import { Alert, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { categoryService } from '../../services/categoryService';
import { orderService } from '../../services/orderService';
import { productService } from '../../services/productService';
import { formatCurrency } from '../../utils/formatCurrency';
import { AdminLayout } from '../AdminLayout';
import './admin-dashboard.css';

export const AdminDashboard = () => {
  useDocumentTitle('Admin Dashboard');
  const [counts, setCounts] = useState({ products: 0, categories: 0, orders: 0, revenue: 0 });

  useEffect(() => {
    void Promise.all([
      productService.getAllProducts(),
      categoryService.getCategories(),
      orderService.getOrders(),
    ]).then(([p, c, o]) => {
      const revenue = o.data.reduce((sum, ord) => sum + ord.total, 0);
      setCounts({
        products: p.data.length,
        categories: c.data.length,
        orders: o.data.length,
        revenue,
      });
    });
  }, []);

  return (
    <AdminLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
        <div>
          <span className="section-eyebrow">Mock Admin Workspace</span>
          <h1 className="section-heading mt-1">Dashboard</h1>
        </div>
        <Link to="/admin/products/new"><Button tone="primary">+ Add Product</Button></Link>
      </div>
      <Alert variant="secondary" className="small mb-4">
        Clearly labeled mock admin session. Changes exist in browser memory only until backend APIs are connected.
      </Alert>

      <Row className="g-3">
        <Col xs={6} lg={3}><div className="noire-kpi"><span>Products</span><strong>{counts.products}</strong></div></Col>
        <Col xs={6} lg={3}><div className="noire-kpi"><span>Categories</span><strong>{counts.categories}</strong></div></Col>
        <Col xs={6} lg={3}><div className="noire-kpi"><span>Orders</span><strong>{counts.orders}</strong></div></Col>
        <Col xs={6} lg={3}><div className="noire-kpi"><span>Mock Revenue</span><strong>{formatCurrency(counts.revenue)}</strong></div></Col>
      </Row>
    </AdminLayout>
  );
};
