import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { SafeImage } from '../../components/common/SafeImage';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { ProductGrid } from '../../components/product/ProductGrid';
import { useCategories } from '../../hooks/useCategories';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useProducts } from '../../hooks/useProducts';
import './women.css';

export const Women = () => {
  useDocumentTitle('Women');
  const { categories } = useCategories('women');
  const { products, loading } = useProducts({ filters: { departments: ['women'] }, pageSize: 24 });

  const parentCategories = categories.filter((c) => !c.parentId && c.isActive);
  const tops = products.filter((p) => p.categoryId === 'women-tops').slice(0, 4);
  const bottoms = products.filter((p) => p.categoryId === 'women-bottoms').slice(0, 4);
  const dresses = products.filter((p) => p.categoryId === 'women-dresses').slice(0, 4);
  const footwear = products.filter((p) => p.categoryId === 'women-footwear').slice(0, 4);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <PageWrapper>
      <div className="noire-women">
        <Container fluid="xl" className="pt-4">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Women' }]} />

          <section className="noire-women-hero">
            <SafeImage
              src="/assets/banners/dept-women.jpg"
              alt="Women department banner"
              className="noire-women-hero__img"
            />
            <div className="noire-women-hero__scrim" aria-hidden="true" />
            <div className="noire-women-hero__content">
              <h1 className="noire-women-hero__title">Women</h1>
              <p className="noire-women-hero__copy">
                Sculpted blazers, fluid wide-leg tailoring, evening dresses, and architectural
                footwear.
              </p>
            </div>
          </section>

          <section className="noire-women-block">
            <h2 className="section-heading mb-4">Featured Categories</h2>
            <Row className="g-3">
              {parentCategories.map((cat) => (
                <Col key={cat.id} xs={6} md={4} lg={2}>
                  <Link to={`/shop/women/${cat.slug}`} className="noire-women-cat-card">
                    <div className="noire-women-cat-card__media">
                      <SafeImage src={cat.image} alt={cat.name} />
                    </div>
                    <span className="noire-women-cat-card__label">{cat.name}</span>
                  </Link>
                </Col>
              ))}
            </Row>
          </section>

          <section className="noire-women-block">
            <div className="noire-women-block__head">
              <h2 className="section-heading">Tops</h2>
              <Link to="/shop/women/tops" className="noire-section-link">
                View Tops →
              </Link>
            </div>
            <ProductGrid products={tops} loading={loading} />
          </section>

          <section className="noire-women-block">
            <div className="noire-women-block__head">
              <h2 className="section-heading">Bottoms</h2>
              <Link to="/shop/women/bottoms" className="noire-section-link">
                View Bottoms →
              </Link>
            </div>
            <ProductGrid products={bottoms} loading={loading} />
          </section>

          <section className="noire-women-block">
            <div className="noire-women-block__head">
              <h2 className="section-heading">Dresses</h2>
              <Link to="/shop/women/dresses" className="noire-section-link">
                View Dresses →
              </Link>
            </div>
            <ProductGrid products={dresses} loading={loading} />
          </section>

          <section className="noire-women-block">
            <div className="noire-women-block__head">
              <h2 className="section-heading">Heels &amp; Footwear</h2>
              <Link to="/shop/women/footwear" className="noire-section-link">
                View Footwear →
              </Link>
            </div>
            <ProductGrid products={footwear} loading={loading} />
          </section>

          <section className="noire-women-block">
            <div className="noire-women-block__head">
              <h2 className="section-heading">New Arrivals</h2>
              <Link to="/new-arrivals" className="noire-section-link">
                View All →
              </Link>
            </div>
            <ProductGrid products={newArrivals} loading={loading} />
          </section>

          <section className="noire-women-block">
            <div className="noire-women-block__head">
              <h2 className="section-heading">Best Sellers</h2>
              <Link to="/best-sellers" className="noire-section-link">
                View All →
              </Link>
            </div>
            <ProductGrid products={bestSellers} loading={loading} />
          </section>

          <section className="noire-women-block pb-5">
            <div className="noire-women-block__head">
              <h2 className="section-heading">All Women&apos;s Pieces</h2>
              <Link to="/shop/women" className="noire-section-link">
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
