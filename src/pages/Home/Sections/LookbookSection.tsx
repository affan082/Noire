import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { mockLookbook } from '../../../data/mock/lookbook';
import { SafeImage } from '../../../components/common/SafeImage';
import './lookbook-section.css';

export const LookbookSection = () => (
  <section className="noire-lookbook">
    <Container fluid="xl">
      <div className="noire-section-head">
        <div>
          <span className="section-eyebrow">06 / Editorial</span>
          <h2 className="section-heading mt-1">Lookbook 01</h2>
        </div>
        <Link to="/shop" className="noire-section-link">
          View Collection →
        </Link>
      </div>

      <Row className="g-3">
        {mockLookbook.map((item) => (
          <Col key={item.id} xs={6} lg={3}>
            <Link to={`/products/${item.productSlugs[0]}`} className="noire-lookbook__card">
              <div className="noire-lookbook__media">
                <SafeImage src={item.image} alt={item.title} />
              </div>
              <div className="noire-lookbook__meta">
                <span className="noire-lookbook__title">{item.title}</span>
                <span className="noire-lookbook__sub">{item.subtitle}</span>
              </div>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);
