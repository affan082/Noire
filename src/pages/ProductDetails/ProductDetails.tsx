import { useEffect, useState, type FormEvent } from 'react';
import { Accordion, Alert, Col, Container, Form, Row, Stack } from 'react-bootstrap';
import { BsShieldCheck, BsStarFill, BsTruck } from 'react-icons/bs';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { ErrorState } from '../../components/common/ErrorState';
import { Spinner } from '../../components/common/Spinner';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { ProductBadge } from '../../components/product/ProductBadge';
import { ProductGallery } from '../../components/product/ProductGallery';
import { ProductGrid } from '../../components/product/ProductGrid';
import { ProductPrice } from '../../components/product/ProductPrice';
import { QuantitySelector } from '../../components/product/QuantitySelector';
import { VariantSelector } from '../../components/product/VariantSelector';
import { WishlistButton } from '../../components/wishlist/WishlistButton';
import { useCart } from '../../hooks/useCart';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { Product } from '../../interfaces/ProductInterface';
import type { Review } from '../../interfaces/ReviewInterface';
import { productService } from '../../services/productService';
import { reviewService } from '../../services/reviewService';
import { formatDate } from '../../utils/formatDate';
import './product-details.css';

export const ProductDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addItem, openMiniCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState('');
  const [addedBanner, setAddedBanner] = useState(false);

  // Review form state
  const [revName, setRevName] = useState('');
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revMsg, setRevMsg] = useState('');

  useDocumentTitle(product?.name ?? 'Product');

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      const res = await productService.getProductBySlug(slug ?? '');
      if (!active) return;
      const found = res.data;
      setProduct(found);
      if (found) {
        setSelectedColor(found.colors?.[0]?.name ?? '');
        setSelectedSize(found.sizes?.length === 1 ? found.sizes[0] : '');
        setQuantity(1);
        setSizeError('');
        const [relRes, revRes] = await Promise.all([
          productService.getRelatedProducts(found, 4),
          reviewService.getProductReviews(found.id),
        ]);
        if (active) {
          setRelated(relRes.data);
          setReviews(revRes.data);
        }
      }
      setLoading(false);
    };
    void load();
    return () => {
      active = false;
    };
  }, [slug]);

  const validateSelection = (): boolean => {
    if (!product) return false;
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      setSizeError('Please select a size before adding to bag.');
      return false;
    }
    setSizeError('');
    return true;
  };

  const handleAddToCart = (buyNow = false) => {
    if (!product || !validateSelection()) return;
    addItem(product, {
      size: selectedSize || undefined,
      color: selectedColor || undefined,
      quantity,
    });
    if (buyNow) {
      navigate('/checkout');
      return;
    }
    setAddedBanner(true);
    openMiniCart();
    window.setTimeout(() => setAddedBanner(false), 3000);
  };

  const handleReviewSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!product || !revName.trim() || !revComment.trim()) return;
    const res = await reviewService.submitReview({
      productId: product.id,
      userDisplayName: revName.trim(),
      rating: revRating,
      title: revTitle.trim() || 'Customer Review',
      comment: revComment.trim(),
      verifiedPurchase: false,
    });
    setReviews((prev) => [res.data, ...prev]);
    setRevName('');
    setRevTitle('');
    setRevComment('');
    setRevMsg('Thank you — your review was added (mock session).');
  };

  if (loading) {
    return (
      <PageWrapper>
        <Container fluid="xl" className="py-5">
          <Spinner label="Loading piece..." />
        </Container>
      </PageWrapper>
    );
  }

  if (!product) {
    return (
      <PageWrapper>
        <Container fluid="xl" className="py-5">
          <ErrorState
            title="Product not found"
            message="This item may have been moved or is no longer available."
            onRetry={() => navigate('/shop')}
          />
        </Container>
      </PageWrapper>
    );
  }

  const baseImages =
    product.images && product.images.length > 0
      ? product.images
      : [{ url: product.mainImage, alt: product.name }];

  const colorImage = product.colorImages?.[selectedColor];

  const galleryImages = colorImage
    ? [{ url: colorImage, alt: `${product.name} in ${selectedColor}` }, ...baseImages.slice(1)]
    : baseImages;

  return (
    <PageWrapper>
      <div className="noire-pdp">
        <Container fluid="xl" className="pt-4 pb-5">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              {
                label: product.departmentId.toUpperCase(),
                to: `/${product.departmentId}`,
              },
              { label: product.name },
            ]}
          />

          <Row className="g-4 g-lg-5 align-items-start">
            <Col xs={12} lg={6}>
              <ProductGallery
                key={selectedColor}
                images={galleryImages}
                productName={product.name}
              />
            </Col>

            <Col xs={12} lg={6}>
              <div className="noire-pdp__info">
                <div className="noire-pdp__badges">
                  {product.isNewArrival && <ProductBadge label="New" tone="dark" />}
                  {product.isOnSale && <ProductBadge label="Sale" tone="sale" />}
                  {product.isBestSeller && <ProductBadge label="Best Seller" tone="muted" />}
                </div>

                <h1 className="noire-pdp__title">{product.name}</h1>

                <div className="noire-pdp__meta-row">
                  {product.sku && (
                    <span className="font-mono-meta text-muted-noire">SKU: {product.sku}</span>
                  )}
                  {typeof product.rating === 'number' && (
                    <span className="noire-pdp__rating">
                      <BsStarFill size={12} /> {product.rating.toFixed(1)} (
                      {product.reviewCount ?? reviews.length})
                    </span>
                  )}
                </div>

                <ProductPrice
                  price={product.price}
                  compareAtPrice={product.compareAtPrice}
                  currency={product.currency}
                  size="lg"
                />

                <p className="noire-pdp__desc">{product.description || product.shortDescription}</p>

                <VariantSelector
                  colors={product.colors}
                  sizes={product.sizes}
                  variants={product.variants}
                  selectedColor={selectedColor}
                  selectedSize={selectedSize}
                  sizeError={sizeError}
                  onSelectColor={(color) => setSelectedColor(color)}
                  onSelectSize={(size) => {
                    setSelectedSize(size);
                    setSizeError('');
                  }}
                />

                <div className="noire-pdp__qty-row">
                  <QuantitySelector value={quantity} onChange={setQuantity} />
                  <span className="noire-pdp__stock">
                    {product.isAvailable && (product.stockQuantity ?? 1) > 0
                      ? 'In Stock — Ready to Dispatch'
                      : 'Currently Out of Stock'}
                  </span>
                </div>

                <div className="noire-pdp__actions">
                  <Button
                    tone="primary"
                    disabled={!product.isAvailable}
                    className="flex-grow-1"
                    onClick={() => handleAddToCart(false)}
                  >
                    Add to Bag
                  </Button>
                  <Button
                    tone="outline"
                    disabled={!product.isAvailable}
                    onClick={() => handleAddToCart(true)}
                  >
                    Buy Now
                  </Button>
                  <WishlistButton productId={product.id} color={selectedColor} size="md" label />
                </div>

                {addedBanner && (
                  <Alert variant="secondary" className="py-2 font-mono-meta mb-0">
                    Added to your bag.
                  </Alert>
                )}

                <div className="noire-pdp__perks">
                  <div className="noire-pdp__perk">
                    <BsTruck size={17} />
                    <span>Free shipping across Pakistan on orders over Rs. 1,000.</span>
                  </div>
                  <div className="noire-pdp__perk">
                    <BsShieldCheck size={17} />
                    <span>
                      14-day unworn returns &amp; size exchanges.{' '}
                      <Link to="/size-guide">Size Guide</Link>
                    </span>
                  </div>
                </div>

                <Accordion flush className="noire-pdp__accordion">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>Details &amp; Specifications</Accordion.Header>
                    <Accordion.Body>
                      {product.specifications ? (
                        <ul className="noire-pdp__specs">
                          {Object.entries(product.specifications).map(([key, val]) => (
                            <li key={key}>
                              <span>{key}</span>
                              <strong>{val}</strong>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>
                          Minimalist tailoring crafted in NOIRE&apos;s signature monochrome palette.
                        </p>
                      )}
                    </Accordion.Body>
                  </Accordion.Item>
                  <Accordion.Item eventKey="1">
                    <Accordion.Header>Delivery &amp; Returns</Accordion.Header>
                    <Accordion.Body>
                      <p>
                        Standard delivery within 2–5 business days across Lahore, Karachi,
                        Islamabad, and nationwide. Simulated checkout only during frontend preview.
                      </p>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
            </Col>
          </Row>

          {/* Reviews */}
          <section className="noire-pdp__reviews">
            <h2 className="section-heading mb-4">Reviews ({reviews.length})</h2>
            <Row className="g-4">
              <Col xs={12} lg={7}>
                <Stack gap={3}>
                  {reviews.length === 0 ? (
                    <p>No reviews yet. Be the first to share your thoughts.</p>
                  ) : (
                    reviews.map((rev) => (
                      <div key={rev.id} className="noire-pdp__review-card">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <strong>{rev.userDisplayName}</strong>
                          <span className="font-mono-meta text-muted-noire">
                            {formatDate(rev.createdAt)}
                          </span>
                        </div>
                        <div className="d-flex gap-1 mb-2">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <BsStarFill key={i} size={11} />
                          ))}
                        </div>
                        <h4 className="h6 fw-bold mb-1">{rev.title}</h4>
                        <p className="mb-0">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </Stack>
              </Col>
              <Col xs={12} lg={5}>
                <Form onSubmit={handleReviewSubmit} className="noire-pdp__review-form">
                  <h3 className="h6 text-uppercase fw-bold mb-3">Write a Review (Mock)</h3>
                  <Stack gap={3}>
                    <Form.Control
                      required
                      placeholder="Your name"
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                    />
                    <Form.Select
                      value={revRating}
                      onChange={(e) => setRevRating(Number(e.target.value))}
                      aria-label="Rating"
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                          {n} Star{n > 1 ? 's' : ''}
                        </option>
                      ))}
                    </Form.Select>
                    <Form.Control
                      placeholder="Review title"
                      value={revTitle}
                      onChange={(e) => setRevTitle(e.target.value)}
                    />
                    <Form.Control
                      required
                      as="textarea"
                      rows={3}
                      placeholder="Share fit, fabric, and styling notes..."
                      value={revComment}
                      onChange={(e) => setRevComment(e.target.value)}
                    />
                    <Button type="submit" tone="primary">
                      Submit Review
                    </Button>
                    {revMsg && <p className="small text-success mb-0">{revMsg}</p>}
                  </Stack>
                </Form>
              </Col>
            </Row>
          </section>

          {/* Related */}
          {related.length > 0 && (
            <section className="noire-pdp__related">
              <h2 className="section-heading mb-4">Related Pieces</h2>
              <ProductGrid products={related} />
            </section>
          )}
        </Container>
      </div>
    </PageWrapper>
  );
};
