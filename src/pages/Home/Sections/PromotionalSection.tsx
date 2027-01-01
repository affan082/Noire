import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { brandConfig } from '../../../config/brand-config';
import { Button } from '../../../components/common/Button';
import { SafeImage } from '../../../components/common/SafeImage';
import './promotional-section.css';

export const PromotionalSection = () => (
  <section className="noire-promo">
    <Container fluid="xl">
      <div className="noire-promo__card">
        <SafeImage
          src="/assets/banners/promo-banner.jpg"
          alt="NOIRE City Armor monochrome campaign"
          className="noire-promo__bg"
        />
        <div className="noire-promo__scrim" aria-hidden="true" />
        <Row className="noire-promo__content align-items-end g-4">
          <Col xs={12} md={8}>
            <span className="noire-promo__eyebrow">{brandConfig.dropLabel}</span>
            <h2 className="noire-promo__title">CITY ARMOR.</h2>
            <p className="noire-promo__copy">
              Structured outerwear engineered in obsidian wool and dense matte cotton. Built for
              contrast against concrete stillness.
            </p>
          </Col>
          <Col xs={12} md={4} className="d-flex justify-content-md-end">
            <Link to="/sale">
              <Button tone="primary" className="noire-promo__cta">
                Shop Seasonal Edit
              </Button>
            </Link>
          </Col>
        </Row>
      </div>
    </Container>
  </section>
);
