import { Col, Container, Row } from 'react-bootstrap';
import { BsStarFill } from 'react-icons/bs';
import { mockReviews } from '../../../data/mock/reviews';
import './reviews-section.css';

export const ReviewsSection = () => (
  <section className="noire-reviews">
    <Container fluid="xl">
      <div className="noire-section-head">
        <div>
          <h2 className="section-heading mt-1">Customer Reviews</h2>
        </div>
      </div>

      <Row className="g-3 g-md-4">
        {mockReviews.slice(0, 4).map((review) => (
          <Col key={review.id} xs={12} md={6} lg={3}>
            <article className="noire-review-card">
              <div
                className="noire-review-card__stars"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <BsStarFill key={idx} size={12} />
                ))}
              </div>
              <h3 className="noire-review-card__title">{review.title}</h3>
              <p className="noire-review-card__comment">&ldquo;{review.comment}&rdquo;</p>
              <div className="noire-review-card__author">
                <span>{review.userDisplayName}</span>
                {review.verifiedPurchase && (
                  <span className="noire-review-card__verified">Verified</span>
                )}
              </div>
            </article>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);
