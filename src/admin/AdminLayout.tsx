import type { ReactNode } from 'react';
import { Badge, Col, Container, Row, Stack } from 'react-bootstrap';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { brandConfig } from '../config/brand-config';
import { Button } from '../components/common/Button';
import { useAuth } from '../hooks/useAuth';
import './admin-layout.css';

const links = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/categories', label: 'Categories' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/customers', label: 'Customers' },
  { to: '/admin/analytics', label: 'Analytics' },
];

export const AdminLayout = ({ children }: { children: ReactNode }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="noire-admin">
      <div className="noire-admin__topbar">
        <Container fluid className="d-flex justify-content-between align-items-center gap-2">
          <div className="d-flex align-items-center gap-2">
            <Link to="/" className="noire-admin__brand">{brandConfig.name}</Link>
            <Badge bg="secondary" className="font-mono-meta">Demo Admin</Badge>
          </div>
          <Stack direction="horizontal" gap={2}>
            <Link to="/"><Button tone="outline" className="noire-admin__topbtn">Storefront</Button></Link>
            <Button tone="primary" className="noire-admin__topbtn" onClick={() => { logout(); navigate('/'); }}>Exit</Button>
          </Stack>
        </Container>
      </div>

      <Container fluid className="py-4">
        <Row className="g-4">
          <Col xs={12} md={3} lg={2}>
            <nav className="noire-admin__nav" aria-label="Admin navigation">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) => `noire-admin__nav-link ${isActive ? 'is-active' : ''}`}
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </Col>
          <Col xs={12} md={9} lg={10}>{children}</Col>
        </Row>
      </Container>
    </div>
  );
};
