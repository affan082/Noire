import { Accordion, Stack } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { brandConfig } from '../../config/brand-config';
import { mainNavItems } from '../../config/navigation-config';
import type { Category } from '../../interfaces/CategoryInterface';
import { Drawer } from '../common/Drawer';
import './mobile-menu.css';

interface MobileMenuProps {
  show: boolean;
  onHide: () => void;
  categories: Category[];
}

export const MobileMenu = ({ show, onHide, categories }: MobileMenuProps) => (
  <Drawer show={show} onHide={onHide} placement="start" title={brandConfig.name} className="noire-mobile-menu">
    <Stack gap={3}>
      <Accordion flush className="noire-mobile-menu__accordion">
        {mainNavItems.map((item, idx) => {
          const parents = item.department
            ? categories
                .filter((c) => c.department === item.department && !c.parentId && c.isActive)
                .sort((a, b) => a.sortOrder - b.sortOrder)
            : [];

          return (
            <Accordion.Item key={item.label} eventKey={String(idx)}>
              <Accordion.Header>{item.label}</Accordion.Header>
              <Accordion.Body>
                <Stack gap={2}>
                  <Link to={item.to} className="noire-mobile-menu__all-link" onClick={onHide}>
                    View All {item.label}
                  </Link>
                  {parents.map((parent) => (
                    <Link
                      key={parent.id}
                      to={`/shop/${item.department}/${parent.slug}`}
                      className="noire-mobile-menu__sublink"
                      onClick={onHide}
                    >
                      {parent.name}
                    </Link>
                  ))}
                </Stack>
              </Accordion.Body>
            </Accordion.Item>
          );
        })}
      </Accordion>

      <div className="noire-mobile-menu__divider" />

      <Stack gap={2}>
        <Link to="/shop" className="noire-mobile-menu__link" onClick={onHide}>
          Shop All
        </Link>
        <Link to="/new-arrivals" className="noire-mobile-menu__link" onClick={onHide}>
          New Arrivals
        </Link>
        <Link to="/best-sellers" className="noire-mobile-menu__link" onClick={onHide}>
          Best Sellers
        </Link>
        <Link to="/sale" className="noire-mobile-menu__link" onClick={onHide}>
          Sale
        </Link>
      </Stack>

      <div className="noire-mobile-menu__divider" />

      <Stack gap={2}>
        <Link to="/account" className="noire-mobile-menu__sublink" onClick={onHide}>
          Account
        </Link>
        <Link to="/wishlist" className="noire-mobile-menu__sublink" onClick={onHide}>
          Wishlist
        </Link>
        <Link to="/cart" className="noire-mobile-menu__sublink" onClick={onHide}>
          Cart
        </Link>
        <Link to="/admin" className="noire-mobile-menu__sublink" onClick={onHide}>
          Admin Demo
        </Link>
      </Stack>
    </Stack>
  </Drawer>
);
