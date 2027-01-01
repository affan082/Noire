import { Container } from 'react-bootstrap';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './policies.css';

export const ReturnsPolicy = () => {
  useDocumentTitle('Returns Policy');
  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Returns Policy' }]} />
        <article className="noire-policy-card">
          <h1 className="section-heading mb-3">Returns &amp; Exchanges</h1>
          <h2>14-Day Return Window</h2>
          <p>Unworn garments with original tags and packaging are eligible for return or exchange within 14 days of delivery.</p>
          <h2>How to Request</h2>
          <p>Contact client care with your order reference number to arrange a courier pickup or exchange.</p>
        </article>
      </Container>
    </PageWrapper>
  );
};
