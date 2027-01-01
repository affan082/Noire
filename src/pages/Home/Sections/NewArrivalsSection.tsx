import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ProductGrid } from '../../../components/product/ProductGrid';
import { useProducts } from '../../../hooks/useProducts';
import './new-arrivals-section.css';

export const NewArrivalsSection = () => {
  const { products, loading } = useProducts({
    filters: { collection: 'new-arrivals' },
    sort: 'newest',
    pageSize: 4,
  });

  return (
    <section className="noire-new-arrivals">
      <Container fluid="xl">
        <div className="noire-section-head">
          <div>
            <h2 className="section-heading mt-1">New Arrivals</h2>
          </div>
          <Link to="/new-arrivals" className="noire-section-link">
            View All →
          </Link>
        </div>
        <ProductGrid products={products} loading={loading} />
      </Container>
    </section>
  );
};
