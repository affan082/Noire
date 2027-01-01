import { useEffect, useState } from 'react';
import { Col, Container, Row, Stack } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { Spinner } from '../../components/common/Spinner';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { ProductPrice } from '../../components/product/ProductPrice';
import { EmptyWishlist } from '../../components/wishlist/EmptyWishlist';
import { useCart } from '../../hooks/useCart';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useWishlist } from '../../hooks/useWishlist';
import type { Product } from '../../interfaces/ProductInterface';
import { productService } from '../../services/productService';
import { getProductImage } from '../../utils/getProductImage';
import './wishlist.css';

export const Wishlist = () => {
  useDocumentTitle('Wishlist');
  const { productIds, colors, removeFromWishlist } = useWishlist();
  const { addItem, openMiniCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      const res = await productService.getAllProducts();
      if (active) {
        setProducts(res.data.filter((p) => productIds.includes(p.id)));
        setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [productIds]);

  const handleMoveToCart = (product: Product) => {
    const firstAvailableSize = product.sizes?.find((s) => {
      const match = product.variants?.find((v) => v.size === s);
      return !match || match.isAvailable;
    });
    addItem(product, { size: firstAvailableSize, color: colors[product.id], quantity: 1 });
    removeFromWishlist(product.id);
    openMiniCart();
  };

  return (
    <PageWrapper>
      <div className="noire-wishlist-page">
        <Container fluid="xl" className="pt-4 pb-5">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />
          <h1 className="section-heading mb-4">Saved Pieces ({productIds.length})</h1>

          {loading ? (
            <Spinner />
          ) : products.length === 0 ? (
            <EmptyWishlist />
          ) : (
            <Row className="g-3 g-md-4">
              {products.map((product) => (
                <Col key={product.id} xs={6} md={4} lg={3}>
                  <div className="noire-wl-card">
                    <Link to={`/products/${product.slug}`} className="noire-wl-card__media">
                      <SafeImage
                        src={getProductImage(product, colors[product.id])}
                        alt={product.name}
                      />
                    </Link>
                    <div className="noire-wl-card__body">
                      <Link to={`/products/${product.slug}`} className="noire-wl-card__title">
                        {product.name}
                      </Link>
                      <ProductPrice
                        price={product.price}
                        compareAtPrice={product.compareAtPrice}
                        currency={product.currency}
                      />
                      <Stack gap={2} className="mt-auto pt-2">
                        <Button
                          tone="primary"
                          className="w-100"
                          onClick={() => handleMoveToCart(product)}
                        >
                          Move to Bag
                        </Button>
                        <Button
                          tone="outline"
                          className="w-100"
                          onClick={() => removeFromWishlist(product.id)}
                        >
                          Remove
                        </Button>
                      </Stack>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </div>
    </PageWrapper>
  );
};
