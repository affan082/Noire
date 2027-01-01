import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './about.css';

export const About = () => {
  useDocumentTitle('About NOIRE');

  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
        <Row className="g-5 align-items-center">
          <Col xs={12} lg={6}>
            <span className="section-eyebrow">Our House</span>
            <h1 className="noire-about__title mt-2">Minimal Form. Enduring Presence.</h1>
            <p className="mb-3">
              Founded in Pakistan, NOIRE crafts restrained monochrome silhouettes rooted in
              architectural tailoring and tactile heavyweight fabrics. We reject disposable trend
              cycles in favor of cohesive seasonal drops that integrate effortlessly.
            </p>
            <p className="mb-4">
              Every coat, knit, trouser, and accessory is developed around proportion, matte
              textures, and clean construction — designed to move calmly through the city.
            </p>
            <Link to="/shop">
              <Button tone="primary">Explore the Archive</Button>
            </Link>
          </Col>
          <Col xs={12} lg={6}>
            <div className="noire-about__media">
              <SafeImage src="/assets/banners/promo-banner.jpg" alt="NOIRE campaign editorial" />
            </div>
          </Col>
        </Row>
      </Container>
    </PageWrapper>
  );
};
