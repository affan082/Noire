import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { departmentConfig } from '../../../config/department-config';
import { SafeImage } from '../../../components/common/SafeImage';
import './department-section.css';

export const DepartmentSection = () => (
  <section className="noire-dept-section">
    <Container fluid="xl">
      <div className="noire-section-head">
        <div>
          <h2 className="section-heading mt-1">Shop by Department</h2>
        </div>
        <Link to="/shop" className="noire-section-link">
          View All →
        </Link>
      </div>

      <Row className="g-3 g-md-4">
        {departmentConfig
          .filter((d) => d.isActive)
          .map((dept) => (
            <Col key={dept.id} xs={12} md={4}>
              <Link to={`/${dept.slug}`} className="noire-dept-card">
                <div className="noire-dept-card__media">
                  <SafeImage src={dept.image} alt={`${dept.name} department`} />
                  <div className="noire-dept-card__scrim" aria-hidden="true" />
                </div>
                <div className="noire-dept-card__content">
                  <span className="noire-dept-card__eyebrow">Department</span>
                  <h3 className="noire-dept-card__title">{dept.name}</h3>
                  <p className="noire-dept-card__desc">{dept.description}</p>
                  <span className="noire-dept-card__cta">Explore {dept.name} →</span>
                </div>
              </Link>
            </Col>
          ))}
      </Row>
    </Container>
  </section>
);
