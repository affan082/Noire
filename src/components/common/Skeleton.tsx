import { Col, Row } from 'react-bootstrap';
import './skeleton.css';

export const Skeleton = ({ count = 4 }: { count?: number }) => (
  <Row className="g-3">
    {Array.from({ length: count }).map((_, idx) => (
      <Col key={idx} xs={6} md={4} lg={3}>
        <div className="noire-skeleton-card">
          <div className="noire-skeleton-card__media" />
          <div className="noire-skeleton-card__line noire-skeleton-card__line--lg" />
          <div className="noire-skeleton-card__line noire-skeleton-card__line--sm" />
        </div>
      </Col>
    ))}
  </Row>
);
