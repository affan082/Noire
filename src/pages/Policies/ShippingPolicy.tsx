import { Container } from 'react-bootstrap';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './policies.css';

export const ShippingPolicy = () => {
  useDocumentTitle('Shipping Policy');
  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shipping Policy' }]} />
        <article className="noire-policy-card">
          <h1 className="section-heading mb-3">Shipping Policy</h1>
          <h2>Standard Shipping</h2>
          <p>Free across Pakistan on orders over Rs. 1,000. Orders below Rs. 1,000 carry a flat Rs. 250 fee.</p>
          <h2>Delivery Windows</h2>
          <p>Standard orders dispatch within 24–48 hours and arrive in 3–5 business days. Express orders arrive in 1–2 business days.</p>
        </article>
      </Container>
    </PageWrapper>
  );
};
