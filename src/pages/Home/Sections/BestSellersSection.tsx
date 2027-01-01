import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ProductGrid } from '../../../components/product/ProductGrid';
import { useProducts } from '../../../hooks/useProducts';
import './best-sellers-section.css';

export const BestSellersSection = () => {
  const { products, loading } = useProducts({
    filters: { collection: 'best-sellers' },
    sort: 'best-selling',
    pageSize: 4,
  });

  return (
    <section className="noire-best-sellers">
      <Container fluid="xl">
        <div className="noire-section-head">
          <div>
            <h2 className="section-heading mt-1">Best Sellers</h2>
          </div>
          <Link to="/best-sellers" className="noire-section-link">
            View All →
          </Link>
        </div>
        <ProductGrid products={products} loading={loading} />
      </Container>
    </section>
  );
};
