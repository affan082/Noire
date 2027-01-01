import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { SafeImage } from '../../../components/common/SafeImage';
import './category-section.css';

const featuredTiles = [
  {
    label: 'Outerwear',
    to: '/shop/men/clothing/coats',
    image: '/assets/categories/cat-outerwear.png',
  },
  { label: 'Tops & Knits', to: '/shop/women/tops', image: '/assets/categories/cat-tops.png' },
  { label: 'Bottoms', to: '/shop/men/bottoms', image: '/assets/categories/cat-bottoms.png' },
  { label: 'Dresses', to: '/shop/women/dresses', image: '/assets/categories/cat-dresses.png' },
  { label: 'Footwear', to: '/shop/men/footwear', image: '/assets/categories/cat-footwear.png' },
  { label: 'Accessories', to: '/accessories', image: '/assets/categories/cat-accessories.png' },
];

export const CategorySection = () => (
  <section className="noire-cat-section">
    <Container fluid="xl">
      <div className="noire-section-head">
        <div>
          <h2 className="section-heading mt-1">Shop by Category</h2>
        </div>
        <Link to="/shop" className="noire-section-link">
          Browse Index →
        </Link>
      </div>

      <Row className="g-3">
        {featuredTiles.map((tile) => (
          <Col key={tile.label} xs={6} md={4} lg={2}>
            <Link to={tile.to} className="noire-cat-tile">
              <div className="noire-cat-tile__media">
                <SafeImage src={tile.image} alt={tile.label} />
              </div>
              {/* <span className="noire-cat-tile__label">{tile.label}</span> */}
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);
