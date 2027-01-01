import { useEffect, useState } from 'react';
import { Col, Container, Pagination, Row } from 'react-bootstrap';
import { BsSliders } from 'react-icons/bs';
import { useParams } from 'react-router-dom';
import { Breadcrumbs, type BreadcrumbItem } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { Drawer } from '../../components/common/Drawer';
import { SafeImage } from '../../components/common/SafeImage';
import { ProductFilters } from '../../components/filters/ProductFilters';
import { ProductSort } from '../../components/filters/ProductSort';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { ProductGrid } from '../../components/product/ProductGrid';
import { siteConfig } from '../../config/site-config';
import { useCategories } from '../../hooks/useCategories';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useProducts } from '../../hooks/useProducts';
import type { DepartmentSlug } from '../../interfaces/CategoryInterface';
import type {
  ProductFilters as ProductFiltersType,
  SortOption,
} from '../../interfaces/FiltersInterface';
import './category-listing.css';

interface CategoryListingProps {
  presetDepartment?: DepartmentSlug;
  collection?: 'new-arrivals' | 'best-sellers' | 'sale' | 'trending';
  titleOverride?: string;
  descriptionOverride?: string;
}

const emptyFilters: ProductFiltersType = {
  departments: [],
  categories: [],
  genders: [],
  sizes: [],
  colors: [],
};

export const CategoryListing = ({
  presetDepartment,
  collection,
  titleOverride,
  descriptionOverride,
}: CategoryListingProps) => {
  const params = useParams<{ department?: string; category?: string; subcategory?: string }>();
  const activeDept = (presetDepartment ?? params.department) as DepartmentSlug | undefined;
  const activeCatSlug = params.category;
  const activeSubSlug = params.subcategory;

  const { departments, categories } = useCategories();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sort, setSort] = useState<SortOption>('featured');
  const [page, setPage] = useState(1);
  const [visibleLimit, setVisibleLimit] = useState<number>(siteConfig.paginationPageSize);

  const [filters, setFilters] = useState<ProductFiltersType>({
    ...emptyFilters,
    departments: activeDept ? [activeDept] : [],
    categories: activeSubSlug ? [activeSubSlug] : activeCatSlug ? [activeCatSlug] : [],
    collection,
  });

  useEffect(() => {
    setFilters({
      ...emptyFilters,
      departments: activeDept ? [activeDept] : [],
      categories: activeSubSlug ? [activeSubSlug] : activeCatSlug ? [activeCatSlug] : [],
      collection,
    });
    setPage(1);
    setVisibleLimit(siteConfig.paginationPageSize);
  }, [activeDept, activeCatSlug, activeSubSlug, collection]);

  const deptObj = departments.find((d) => d.slug === activeDept);
  const catObj = categories.find((c) => c.department === activeDept && c.slug === activeCatSlug);
  const subObj = categories.find((c) => c.department === activeDept && c.slug === activeSubSlug);

  const heading =
    titleOverride ??
    subObj?.name ??
    catObj?.name ??
    deptObj?.name ??
    (collection === 'new-arrivals'
      ? 'New Arrivals'
      : collection === 'best-sellers'
        ? 'Best Sellers'
        : collection === 'sale'
          ? 'Seasonal Sale'
          : 'Shop All');

  const description =
    descriptionOverride ??
    subObj?.description ??
    catObj?.description ??
    deptObj?.description ??
    'Explore the complete NOIRE monochrome archive across Men, Women, and Accessories.';

  const bannerImg =
    subObj?.bannerImage ??
    catObj?.bannerImage ??
    deptObj?.bannerImage ??
    '/assets/banners/promo-banner.jpg';

  useDocumentTitle(heading);

  // const subcategories = useMemo(() => {
  //   if (!activeDept) return [];
  //   if (catObj) {
  //     return categories.filter((c) => c.parentId === catObj.id && c.isActive);
  //   }
  //   return categories.filter((c) => c.department === activeDept && !c.parentId && c.isActive);
  // }, [activeDept, catObj, categories]);

  const { products, total, totalPages, loading } = useProducts({
    filters,
    sort,
    page,
    pageSize: visibleLimit,
  });

  const breadcrumbs: BreadcrumbItem[] = [{ label: 'Home', to: '/' }];
  if (deptObj) {
    breadcrumbs.push({
      label: deptObj.name,
      to: deptObj.slug === 'accessories' ? '/accessories' : `/${deptObj.slug}`,
    });
  } else {
    breadcrumbs.push({ label: 'Shop', to: '/shop' });
  }
  if (catObj && activeDept) {
    breadcrumbs.push({ label: catObj.name, to: `/shop/${activeDept}/${catObj.slug}` });
  }
  if (subObj) {
    breadcrumbs.push({ label: subObj.name });
  } else if (titleOverride || collection) {
    breadcrumbs.push({ label: heading });
  }

  return (
    <PageWrapper>
      <div className="noire-listing">
        <Container fluid="xl" className="pt-4 pb-5">
          <Breadcrumbs items={breadcrumbs} />

          <section className="noire-listing__banner">
            <SafeImage src={bannerImg} alt={heading} className="noire-listing__banner-img" />
            <div className="noire-listing__banner-scrim" aria-hidden="true" />
            <div className="noire-listing__banner-content">
              <h1 className="noire-listing__title">{heading}</h1>
              <p className="noire-listing__desc">{description}</p>
            </div>
          </section>

          {/* {subcategories.length > 0 && (
            <div className="noire-listing__subcats">
              {subcategories.map((sub) => (
                <Link
                  key={sub.id}
                  to={
                    catObj
                      ? `/shop/${activeDept}/${catObj.slug}/${sub.slug}`
                      : `/shop/${activeDept}/${sub.slug}`
                  }
                  className={`noire-listing__subcat-pill ${activeSubSlug === sub.slug ? 'is-active' : ''}`}
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          )} */}

          <Row className="g-4 mt-1">
            <Col lg={3} className="d-none d-lg-block">
              <ProductFilters
                filters={filters}
                departments={departments}
                categories={categories}
                onChange={(next) => {
                  setFilters(next);
                  setPage(1);
                }}
                onClear={() => {
                  setFilters({ ...emptyFilters, collection });
                  setPage(1);
                }}
              />
            </Col>

            <Col xs={12} lg={9}>
              <div className="noire-listing__toolbar">
                <div className="d-flex align-items-center gap-3">
                  <Button tone="outline" className="d-lg-none" onClick={() => setDrawerOpen(true)}>
                    <BsSliders size={14} /> Filters
                  </Button>
                  <span className="font-mono-meta text-muted-noire">
                    {total} {total === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <ProductSort
                  value={sort}
                  onChange={(next) => {
                    setSort(next);
                    setPage(1);
                  }}
                />
              </div>

              <ProductGrid products={products} loading={loading} />

              {!loading && total > 0 && (
                <div className="noire-listing__pagination">
                  {products.length < total && (
                    <Button
                      tone="outline"
                      onClick={() =>
                        setVisibleLimit((prev) => prev + siteConfig.paginationPageSize)
                      }
                    >
                      Load More
                    </Button>
                  )}

                  {totalPages > 1 && (
                    <Pagination className="noire-bs-pagination mb-0">
                      {Array.from({ length: totalPages }).map((_, idx) => (
                        <Pagination.Item
                          key={idx + 1}
                          active={page === idx + 1}
                          onClick={() => setPage(idx + 1)}
                        >
                          {idx + 1}
                        </Pagination.Item>
                      ))}
                    </Pagination>
                  )}
                </div>
              )}
            </Col>
          </Row>
        </Container>
      </div>

      <Drawer
        show={drawerOpen}
        onHide={() => setDrawerOpen(false)}
        placement="start"
        title="Filters"
      >
        <ProductFilters
          filters={filters}
          departments={departments}
          categories={categories}
          onChange={(next) => {
            setFilters(next);
            setPage(1);
          }}
          onClear={() => {
            setFilters({ ...emptyFilters, collection });
            setPage(1);
          }}
        />
        <Button tone="primary" className="w-100 mt-3" onClick={() => setDrawerOpen(false)}>
          View {total} Results
        </Button>
      </Drawer>
    </PageWrapper>
  );
};
