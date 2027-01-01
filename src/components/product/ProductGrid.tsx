import { Col, Row } from 'react-bootstrap';
import type { Product } from '../../interfaces/ProductInterface';
import { EmptyState } from '../common/EmptyState';
import { Skeleton } from '../common/Skeleton';
import { ProductCard } from './ProductCard';
import './product-grid.css';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

export const ProductGrid = ({
  products,
  loading = false,
  emptyTitle = 'No products found',
  emptyDescription = 'Try adjusting your selected filters or browse another category.',
}: ProductGridProps) => {
  if (loading) return <Skeleton count={4} />;

  if (products.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionLabel="Shop All"
        actionTo="/shop"
      />
    );
  }

  return (
    <Row className="g-3 g-md-4 noire-product-grid">
      {products.map((product) => (
        <Col key={product.id} xs={6} sm={6} md={4} lg={3}>
          <ProductCard product={product} />
        </Col>
      ))}
    </Row>
  );
};
