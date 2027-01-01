import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { mockProducts } from '../../../data/mock/products';
import { formatCurrency } from '../../../utils/formatCurrency';
import { Button } from '../../../components/common/Button';
import { SafeImage } from '../../../components/common/SafeImage';
import './shop-the-look-section.css';

const curatedLooks = [
  {
    id: 'stl-1',
    title: 'Men / Concrete Tailoring',
    image: '/assets/banners/dept-men.jpg',
    slugs: ['monolith-wool-overcoat', 'tailored-wide-trouser', 'monolith-low-sneaker'],
  },
  {
    id: 'stl-2',
    title: 'Women / Monochrome Form',
    image: '/assets/banners/dept-women.jpg',
    slugs: ['double-breasted-charcoal-blazer', 'fluid-wide-leg-pant', 'structured-leather-handbag'],
  },
];

export const ShopTheLookSection = () => (
  <section className="noire-stl">
    <Container fluid="xl">
      <div className="noire-section-head">
        <div>
          <h2 className="section-heading mt-1">Shop the Look</h2>
        </div>
      </div>

      <Row className="g-4">
        {curatedLooks.map((look) => {
          const items = look.slugs
            .map((slug) => mockProducts.find((p) => p.slug === slug))
            .filter(Boolean);

          return (
            <Col key={look.id} xs={12} lg={6}>
              <div className="noire-stl__card">
                <Row className="g-0 align-items-stretch h-100">
                  <Col xs={12} sm={5}>
                    <div className="noire-stl__hero">
                      <SafeImage src={look.image} alt={look.title} />
                    </div>
                  </Col>
                  <Col xs={12} sm={7}>
                    <div className="noire-stl__body">
                      <span className="section-eyebrow">{look.title}</span>
                      <div className="noire-stl__items">
                        {items.map(
                          (product) =>
                            product && (
                              <Link
                                key={product.id}
                                to={`/products/${product.slug}`}
                                className="noire-stl__item"
                              >
                                <div className="noire-stl__thumb">
                                  <SafeImage src={product.mainImage} alt={product.name} />
                                </div>
                                <div className="noire-stl__item-info">
                                  <span className="noire-stl__item-name">{product.name}</span>
                                  <span className="noire-stl__item-price">
                                    {formatCurrency(product.price)}
                                  </span>
                                </div>
                              </Link>
                            ),
                        )}
                      </div>
                      <Link to="/shop" className="mt-auto">
                        <Button tone="outline" className="w-100">
                          View Full Edit
                        </Button>
                      </Link>
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
          );
        })}
      </Row>
    </Container>
  </section>
);
