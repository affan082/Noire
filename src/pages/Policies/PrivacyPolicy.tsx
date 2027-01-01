import { Container } from 'react-bootstrap';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './policies.css';

export const PrivacyPolicy = () => {
  useDocumentTitle('Privacy Policy');
  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
        <article className="noire-policy-card">
          <h1 className="section-heading mb-3">Privacy Policy</h1>
          <h2>Frontend Preview Notice</h2>
          <p>This MVP stores only non-sensitive cart, wishlist, and mock session metadata in your browser. Passwords and payment details are never stored.</p>
          <h2>Future Backend Integration</h2>
          <p>Production privacy terms will be updated when backend services and payment providers are connected.</p>
        </article>
      </Container>
    </PageWrapper>
  );
};
