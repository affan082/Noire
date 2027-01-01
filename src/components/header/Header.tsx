import { useEffect, useState, type FormEvent } from 'react';
import { Container, Form } from 'react-bootstrap';
import { BsBag, BsHeart, BsList, BsPerson, BsSearch, BsX } from 'react-icons/bs';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { brandConfig } from '../../config/brand-config';
import { mainNavItems } from '../../config/navigation-config';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { useCategories } from '../../hooks/useCategories';
import { useWishlist } from '../../hooks/useWishlist';
import type { DepartmentSlug } from '../../interfaces/CategoryInterface';
import { productService } from '../../services/productService';
import type { Product } from '../../interfaces/ProductInterface';
import { formatCurrency } from '../../utils/formatCurrency';
import { SafeImage } from '../common/SafeImage';
import { MegaMenu } from './MegaMenu';
import { MobileMenu } from './MobileMenu';
import './header.css';

interface HeaderProps {
  overlay?: boolean;
}

export const Header = ({ overlay = false }: HeaderProps) => {
  const navigate = useNavigate();
  const { totals, openMiniCart } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { categories } = useCategories();

  const [scrolled, setScrolled] = useState(false);
  const [activeDept, setActiveDept] = useState<DepartmentSlug | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen || searchQuery.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = window.setTimeout(() => {
      void productService.searchProducts(searchQuery).then((res) => {
        setSuggestions(res.data.slice(0, 4));
      });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [searchOpen, searchQuery]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setSuggestions([]);
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <>
      <header
        className={`noire-header-wrap ${overlay ? 'noire-header-wrap--overlay' : ''}`}
        onMouseLeave={() => setActiveDept(null)}
      >
        <Container fluid="xl" className="noire-header-container">
          <nav
            className={`noire-pill-nav ${scrolled ? 'noire-pill-nav--scrolled' : ''}`}
            aria-label="Main navigation"
          >
            {/* Left: Brand Wordmark + Mobile Menu Trigger */}
            <div className="noire-pill-nav__left">
              <button
                type="button"
                className="noire-icon-btn d-lg-none"
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
              >
                <BsList size={22} />
              </button>
              <Link to="/" className="noire-brand" onClick={() => setActiveDept(null)}>
                <span className="noire-brand__dot" aria-hidden="true" />
                {brandConfig.name}
              </Link>
            </div>

            {/* Center: Men, Women, Accessories */}
            <ul className="noire-pill-nav__links d-none d-lg-flex">
              {mainNavItems.map((item) => (
                <li
                  key={item.label}
                  onMouseEnter={() =>
                    item.hasMegaMenu && item.department && setActiveDept(item.department)
                  }
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `noire-pill-nav__link ${isActive ? 'is-active' : ''}`
                    }
                    onClick={() => setActiveDept(null)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Right: Search, Account, Wishlist, Cart */}
            <div className="noire-pill-nav__actions">
              <button
                type="button"
                className="noire-icon-btn"
                aria-label={searchOpen ? 'Close search' : 'Open search'}
                aria-expanded={searchOpen}
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setActiveDept(null);
                }}
              >
                {searchOpen ? <BsX size={20} /> : <BsSearch size={16} />}
              </button>

              <Link
                to={isAuthenticated ? '/account' : '/login'}
                className="noire-icon-btn noire-account-pill"
                aria-label={isAuthenticated ? 'Account' : 'Login'}
              >
                <BsPerson size={18} />
                <span className="d-none d-xl-inline">{isAuthenticated ? 'Account' : 'Login'}</span>
              </Link>

              <Link to="/wishlist" className="noire-icon-btn noire-count-btn" aria-label="Wishlist">
                <BsHeart size={16} />
                <span className="noire-count-badge">{wishlistCount}</span>
              </Link>

              <button
                type="button"
                // className="noire-cart-pill"
                className="noire-icon-btn noire-count-btn"
                aria-label={`Open cart with ${totals.itemCount} items`}
                onClick={openMiniCart}
              >
                <BsBag size={15} />
                {/* <span className="d-none d-sm-inline">Cart</span> */}
                {/* <span className="noire-cart-pill__count">{totals.itemCount}</span> */}
                <span className="noire-count-badge">{totals.itemCount}</span>
              </button>
            </div>

            {/* Expandable Search Panel (only rendered when Search icon clicked) */}
            {searchOpen && (
              <div className="noire-search-popover">
                <Form onSubmit={handleSearchSubmit} className="noire-search-popover__form">
                  <BsSearch size={15} className="noire-search-popover__icon" aria-hidden="true" />
                  <Form.Control
                    type="search"
                    autoFocus
                    placeholder="Search products or categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="noire-search-popover__input"
                    aria-label="Search products"
                  />
                  <button type="submit" className="noire-search-popover__submit">
                    Search
                  </button>
                </Form>

                {suggestions.length > 0 && (
                  <div className="noire-search-suggestions">
                    {suggestions.map((product) => (
                      <Link
                        key={product.id}
                        to={`/products/${product.slug}`}
                        className="noire-search-suggestion"
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                          setSuggestions([]);
                        }}
                      >
                        <div className="noire-search-suggestion__thumb">
                          <SafeImage src={product.mainImage} alt={product.name} />
                        </div>
                        <div className="noire-search-suggestion__info">
                          <span className="noire-search-suggestion__name">{product.name}</span>
                          <span className="noire-search-suggestion__price">
                            {formatCurrency(product.price, product.currency)}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Hover MegaMenu */}
            {activeDept && !searchOpen && (
              <MegaMenu
                department={activeDept}
                categories={categories}
                onClose={() => setActiveDept(null)}
              />
            )}
          </nav>
        </Container>
      </header>

      <MobileMenu show={mobileOpen} onHide={() => setMobileOpen(false)} categories={categories} />
    </>
  );
};
