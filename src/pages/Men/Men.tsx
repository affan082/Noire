import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { SafeImage } from '../../components/common/SafeImage';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { ProductGrid } from '../../components/product/ProductGrid';
import { useCategories } from '../../hooks/useCategories';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useProducts } from '../../hooks/useProducts';
import './men.css';

export const Men = () => {
  useDocumentTitle('Men');
  const { categories } = useCategories('men');
  const { products, loading } = useProducts({ filters: { departments: ['men'] }, pageSize: 20 });

  const parentCategories = categories.filter((c) => !c.parentId && c.isActive);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <PageWrapper>
      <div className="noire-men">
        <Container fluid="xl" className="pt-4">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Men' }]} />

          <section className="noire-dept-hero">
            <SafeImage
              src="/assets/banners/dept-men.jpg"
              alt="Men department banner"
              className="noire-dept-hero__img"
            />
            <div className="noire-dept-hero__scrim" aria-hidden="true" />
            <div className="noire-dept-hero__content">
              <h1 className="noire-dept-hero__title">Men</h1>
              <p className="noire-dept-hero__copy">
                Structured wool overcoats, heavyweight fleece essentials, and relaxed monochrome
                tailoring.
              </p>
            </div>
          </section>

          <section className="noire-dept-block">
            <h2 className="section-heading mb-4">Featured Categories</h2>
            <Row className="g-3">
              {parentCategories.map((cat) => (
                <Col key={cat.id} xs={6} md={3}>
                  <Link to={`/shop/men/${cat.slug}`} className="noire-dept-cat-card">
                    <div className="noire-dept-cat-card__media">
                      <SafeImage src={cat.image} alt={cat.name} />
                    </div>
                    <span className="noire-dept-cat-card__label">{cat.name}</span>
                  </Link>
                </Col>
              ))}
            </Row>
          </section>

          <section className="noire-dept-block">
            <div className="noire-dept-block__head">
              <h2 className="section-heading">New Arrivals</h2>
              <Link to="/shop/men" className="noire-section-link">
                View All Men →
              </Link>
            </div>
            <ProductGrid products={newArrivals} loading={loading} />
          </section>

          <section className="noire-dept-block">
            <div className="noire-dept-block__head">
              <h2 className="section-heading">Best Sellers</h2>
              <Link to="/best-sellers" className="noire-section-link">
                View All →
              </Link>
            </div>
            <ProductGrid products={bestSellers} loading={loading} />
          </section>

          <section className="noire-dept-block pb-5">
            <div className="noire-dept-block__head">
              <h2 className="section-heading">All Men&apos;s Pieces</h2>
              <Link to="/shop/men" className="noire-section-link">
                Filter &amp; Sort →
              </Link>
            </div>
            <ProductGrid products={products} loading={loading} />
          </section>
        </Container>
      </div>
    </PageWrapper>
  );
};
