import { Col, Container, Row, Stack } from 'react-bootstrap';
import { BsCashCoin, BsCreditCard2Front, BsInstagram, BsPinterest, BsTiktok, BsFacebook } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { brandConfig } from '../../config/brand-config';
import {
  footerAboutLinks,
  footerCustomerServiceLinks,
  footerShopLinks,
} from '../../config/navigation-config';
import { useCategories } from '../../hooks/useCategories';
import { Newsletter } from './Newsletter';
import './footer.css';

export const Footer = () => {
  const { categories } = useCategories();
  const menLinks = categories.filter((c) => c.department === 'men' && !c.parentId).slice(0, 4);
  const womenLinks = categories.filter((c) => c.department === 'women' && !c.parentId).slice(0, 5);

  return (
    <footer className="noire-footer">
      <Container fluid="xl">
        <Row className="g-5 pb-5">
          <Col xs={12} lg={4}>
            <Link to="/" className="noire-footer__brand">
              {brandConfig.name}
            </Link>
            <p className="noire-footer__desc">{brandConfig.description}</p>
            <Newsletter />
            <Stack direction="horizontal" gap={3} className="mt-4 noire-footer__socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <BsInstagram size={16} />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok">
                <BsTiktok size={16} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <BsFacebook size={16} />
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest">
                <BsPinterest size={16} />
              </a>
            </Stack>
          </Col>

          <Col xs={6} md={3} lg={2}>
            <h4 className="noire-footer__heading">Shop</h4>
            <ul className="noire-footer__list">
              {footerShopLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/accessories">Accessories</Link>
              </li>
            </ul>
          </Col>

          <Col xs={6} md={3} lg={2}>
            <h4 className="noire-footer__heading">Men</h4>
            <ul className="noire-footer__list">
              <li>
                <Link to="/men">All Men</Link>
              </li>
              {menLinks.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/shop/men/${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </Col>

          <Col xs={6} md={3} lg={2}>
            <h4 className="noire-footer__heading">Women</h4>
            <ul className="noire-footer__list">
              <li>
                <Link to="/women">All Women</Link>
              </li>
              {womenLinks.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/shop/women/${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </Col>

          <Col xs={6} md={3} lg={2}>
            <h4 className="noire-footer__heading">Support</h4>
            <ul className="noire-footer__list">
              {footerCustomerServiceLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
              {footerAboutLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </Col>
        </Row>

        <div className="noire-footer__bottom">
          <Row className="g-3 align-items-center">
            <Col xs={12} md={6}>
              <div className="noire-footer__contact">
                <span>{brandConfig.address}</span>
                <span>•</span>
                <a href={`mailto:${brandConfig.email}`}>{brandConfig.email}</a>
                <span>•</span>
                <span>{brandConfig.phone}</span>
              </div>
              <p className="noire-footer__copy">
                © {new Date().getFullYear()} {brandConfig.name}. All rights reserved.{' '}
                <Link to="/privacy-policy">Privacy</Link> · <Link to="/terms">Terms</Link> ·{' '}
                <Link to="/admin">Admin Demo</Link>
              </p>
            </Col>
            <Col xs={12} md={6} className="d-flex justify-content-md-end align-items-center gap-3">
              <span className="noire-footer__payment" title="Cash on Delivery (visual preview)">
                <BsCashCoin size={16} /> COD
              </span>
              <span className="noire-footer__payment" title="Card (visual preview)">
                <BsCreditCard2Front size={16} /> Card
              </span>
            </Col>
          </Row>
        </div>
      </Container>
    </footer>
  );
};
