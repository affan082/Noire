import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { brandConfig } from '../../../config/brand-config';
import { Button } from '../../../components/common/Button';
import './brand-story-section.css';

export const BrandStorySection = () => (
  <section className="noire-brand-story">
    <Container fluid="xl">
      <div className="noire-brand-story__panel">
        <Row className="g-4 align-items-end">
          <Col xs={12} lg={8}>
            <span className="noire-brand-story__eyebrow">08 / Manifesto</span>
            <h2 className="noire-brand-story__title">
              {brandConfig.name} IS MORE THAN <em>FASHION.</em>
            </h2>
          </Col>
          <Col xs={12} lg={4}>
            <p className="noire-brand-story__copy">
              Built on quiet discipline, architectural cuts, and a restrained monochrome palette. We
              design timeless essentials engineered to endure beyond seasonal noise.
            </p>
            <Link to="/about">
              <Button tone="outline" className="noire-brand-story__btn mt-3">
                About Us
              </Button>
            </Link>
          </Col>
        </Row>
      </div>
    </Container>
  </section>
);
