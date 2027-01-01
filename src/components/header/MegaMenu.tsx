import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import type { Category, DepartmentSlug } from '../../interfaces/CategoryInterface';
import { SafeImage } from '../common/SafeImage';
import './mega-menu.css';

interface MegaMenuProps {
  department: DepartmentSlug;
  categories: Category[];
  onClose: () => void;
}

export const MegaMenu = ({ department, categories, onClose }: MegaMenuProps) => {
  const deptCategories = categories.filter((c) => c.department === department && c.isActive);
  const parents = deptCategories
    .filter((c) => !c.parentId)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const featured = deptCategories.find((c) => c.featured && c.image) ?? deptCategories[0];

  return (
    <div className="noire-megamenu" onMouseLeave={onClose}>
      <Container fluid className="noire-megamenu__inner">
        <Row className="g-4 align-items-start">
          <Col lg={9}>
            <Row className="g-4">
              {parents.map((parent) => {
                const children = deptCategories
                  .filter((c) => c.parentId === parent.id)
                  .sort((a, b) => a.sortOrder - b.sortOrder);

                return (
                  <Col key={parent.id} xs={6} md={3}>
                    <Link
                      to={`/shop/${department}/${parent.slug}`}
                      className="noire-megamenu__group-title"
                      onClick={onClose}
                    >
                      {parent.name}
                    </Link>
                    {children.length > 0 && (
                      <ul className="noire-megamenu__list">
                        {children.map((child) => (
                          <li key={child.id}>
                            <Link
                              to={`/shop/${department}/${parent.slug}/${child.slug}`}
                              className="noire-megamenu__link"
                              onClick={onClose}
                            >
                              {child.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Col>
                );
              })}
            </Row>
            <div className="noire-megamenu__footer">
              <Link
                to={department === 'accessories' ? '/accessories' : `/${department}`}
                className="noire-megamenu__cta"
                onClick={onClose}
              >
                Explore all {department} →
              </Link>
              <Link to="/shop" className="noire-megamenu__cta" onClick={onClose}>
                Shop All Collection →
              </Link>
            </div>
          </Col>

          {featured && (
            <Col lg={3} className="d-none d-lg-block">
              <Link
                to={department === 'accessories' ? '/accessories' : `/${department}`}
                className="noire-megamenu__feature"
                onClick={onClose}
              >
                <div className="noire-megamenu__feature-media">
                  <SafeImage src={featured.bannerImage || featured.image} alt={featured.name} />
                </div>
                <span className="noire-megamenu__feature-label">
                  {department.toUpperCase()} / {featured.name}
                </span>
              </Link>
            </Col>
          )}
        </Row>
      </Container>
    </div>
  );
};
