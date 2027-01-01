import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './not-found.css';

export const NotFound = () => {
  useDocumentTitle('Page Not Found');
  return (
    <PageWrapper>
      <Container fluid="xl" className="py-5">
        <div className="noire-404">
          <span className="noire-404__code">404</span>
          <h1 className="section-heading mb-2">Page Not Found</h1>
          <p className="mb-4">The route you requested does not exist in this archive.</p>
          <Link to="/">
            <Button tone="primary">Return Home</Button>
          </Link>
        </div>
      </Container>
    </PageWrapper>
  );
};
