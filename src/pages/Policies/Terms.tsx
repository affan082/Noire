import { Container } from 'react-bootstrap';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './policies.css';

export const Terms = () => {
  useDocumentTitle('Terms & Conditions');
  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms' }]} />
        <article className="noire-policy-card">
          <h1 className="section-heading mb-3">Terms &amp; Conditions</h1>
          <h2>Simulated Storefront</h2>
          <p>Orders placed inside this frontend preview are mock simulations and do not constitute commercial purchases.</p>
          <h2>Pricing &amp; Availability</h2>
          <p>All catalog prices are shown in PKR using placeholder mock inventory data.</p>
        </article>
      </Container>
    </PageWrapper>
  );
};
