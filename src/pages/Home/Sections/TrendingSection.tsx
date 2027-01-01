import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ProductGrid } from '../../../components/product/ProductGrid';
import { useProducts } from '../../../hooks/useProducts';
import './trending-section.css';

export const TrendingSection = () => {
  const { products, loading } = useProducts({
    filters: { collection: 'trending' },
    sort: 'featured',
    pageSize: 4,
  });

  return (
    <section className="noire-trending">
      <Container fluid="xl">
        <div className="noire-section-head">
          <div>
            <h2 className="section-heading mt-1">Trending Products</h2>
          </div>
          <Link to="/shop" className="noire-section-link">
            Explore More →
          </Link>
        </div>
        <ProductGrid products={products} loading={loading} />
      </Container>
    </section>
  );
};
