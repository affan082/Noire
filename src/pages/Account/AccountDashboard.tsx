import { Col, Container, Row, Stack } from 'react-bootstrap';
import { BsBoxSeam, BsGeoAlt, BsHeart, BsPerson, BsBoxArrowRight } from 'react-icons/bs';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useAuth } from '../../hooks/useAuth';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useWishlist } from '../../hooks/useWishlist';
import './account-dashboard.css';

export const AccountDashboard = () => {
  useDocumentTitle('Account');
  const { user, isAdmin, logout } = useAuth();
  const { count } = useWishlist();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Account' }]} />
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <span className="section-eyebrow">Member Dashboard (Mock Session)</span>
            <h1 className="section-heading mt-1">Welcome, {user?.name ?? 'Guest'}</h1>
          </div>
          <Stack direction="horizontal" gap={2}>
            {isAdmin && (
              <Link to="/admin">
                <Button tone="primary">Open Admin Demo</Button>
              </Link>
            )}
            <Button tone="outline" onClick={handleLogout}>
              <BsBoxArrowRight /> Logout
            </Button>
          </Stack>
        </div>

        <Row className="g-4">
          <Col xs={12} md={6} lg={3}>
            <Link to="/account/profile" className="noire-acct-tile">
              <BsPerson size={24} />
              <h3>Profile &amp; Password</h3>
              <p>{user?.email}</p>
            </Link>
          </Col>
          <Col xs={12} md={6} lg={3}>
            <Link to="/account/addresses" className="noire-acct-tile">
              <BsGeoAlt size={24} />
              <h3>Saved Addresses</h3>
              <p>{user?.addresses.length ?? 0} saved addresses</p>
            </Link>
          </Col>
          <Col xs={12} md={6} lg={3}>
            <Link to="/account/orders" className="noire-acct-tile">
              <BsBoxSeam size={24} />
              <h3>Order History</h3>
              <p>Track mock orders &amp; details</p>
            </Link>
          </Col>
          <Col xs={12} md={6} lg={3}>
            <Link to="/wishlist" className="noire-acct-tile">
              <BsHeart size={24} />
              <h3>Wishlist</h3>
              <p>{count} saved items</p>
            </Link>
          </Col>
        </Row>
      </Container>
    </PageWrapper>
  );
};
