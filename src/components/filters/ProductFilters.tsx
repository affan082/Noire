import { Accordion, Form, Stack } from 'react-bootstrap';
// import { productConfig } from '../../config/product-config';
import type { Category } from '../../interfaces/CategoryInterface';
import type { Department } from '../../interfaces/DepartmentInterface';
import type { ProductFilters as ProductFiltersType } from '../../interfaces/FiltersInterface';
import { Button } from '../common/Button';
import './product-filters.css';

interface ProductFiltersProps {
  filters: ProductFiltersType;
  departments: Department[];
  categories: Category[];
  onChange: (next: ProductFiltersType) => void;
  onClear: () => void;
}

const toggleValue = <T,>(list: T[], value: T): T[] =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

/**
 * Approved filters ONLY: Department, Category, Gender, Size, Color.
 * (Price range, On Sale, and Availability intentionally excluded per user direction.)
 */
export const ProductFilters = ({
  filters,
  departments,
  categories,
  onChange,
  onClear,
}: ProductFiltersProps) => {
  const topCategories = categories.filter((c) => !c.parentId && c.isActive);
  const hasActive =
    filters.departments.length > 0 ||
    filters.categories.length > 0 ||
    filters.genders.length > 0 ||
    filters.sizes.length > 0 ||
    filters.colors.length > 0;

  return (
    <div className="noire-filters">
      <div className="noire-filters__header">
        <span className="font-mono-meta fw-bold">Filters</span>
        {hasActive && (
          <button type="button" className="noire-filters__clear" onClick={onClear}>
            Clear all
          </button>
        )}
      </div>

      <Accordion
        defaultActiveKey={['0', '1', '2', '3', '4']}
        alwaysOpen
        flush
        className="noire-filters__acc"
      >
        <Accordion.Item eventKey="0">
          <Accordion.Header>Department</Accordion.Header>
          <Accordion.Body>
            <Stack gap={2}>
              {departments.map((dept) => (
                <Form.Check
                  key={dept.id}
                  id={`filter-dept-${dept.id}`}
                  type="checkbox"
                  label={dept.name}
                  checked={filters.departments.includes(dept.slug)}
                  onChange={() =>
                    onChange({
                      ...filters,
                      departments: toggleValue(filters.departments, dept.slug),
                    })
                  }
                />
              ))}
            </Stack>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="1">
          <Accordion.Header>Category</Accordion.Header>
          <Accordion.Body>
            <Stack gap={2}>
              {Array.from(new Map(topCategories.map((c) => [c.slug, c])).values()).map((cat) => (
                <Form.Check
                  key={cat.id}
                  id={`filter-cat-${cat.id}`}
                  type="checkbox"
                  label={cat.name}
                  checked={filters.categories.includes(cat.slug)}
                  onChange={() =>
                    onChange({
                      ...filters,
                      categories: toggleValue(filters.categories, cat.slug),
                    })
                  }
                />
              ))}
            </Stack>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="2">
          <Accordion.Header>Gender</Accordion.Header>
          <Accordion.Body>
            <Stack gap={2}>
              {(['men', 'women', 'unisex'] as const).map((g) => (
                <Form.Check
                  key={g}
                  id={`filter-gender-${g}`}
                  type="checkbox"
                  label={g.charAt(0).toUpperCase() + g.slice(1)}
                  checked={filters.genders.includes(g)}
                  onChange={() =>
                    onChange({
                      ...filters,
                      genders: toggleValue(filters.genders, g),
                    })
                  }
                />
              ))}
            </Stack>
          </Accordion.Body>
        </Accordion.Item>

        {/* <Accordion.Item eventKey="3">
          <Accordion.Header>Size</Accordion.Header>
          <Accordion.Body>
            <div className="noire-filters__pills">
              {productConfig.filterSizes.map((size) => {
                const active = filters.sizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    className={`noire-filters__pill ${active ? 'is-active' : ''}`}
                    onClick={() =>
                      onChange({ ...filters, sizes: toggleValue(filters.sizes, size) })
                    }
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </Accordion.Body>
        </Accordion.Item> */}

        {/* <Accordion.Item eventKey="4">
          <Accordion.Header>Color</Accordion.Header>
          <Accordion.Body>
            <Stack gap={2}>
              {productConfig.filterColors.map((color) => {
                const active = filters.colors.includes(color.name);
                return (
                  <button
                    key={color.name}
                    type="button"
                    className={`noire-filters__color-row ${active ? 'is-active' : ''}`}
                    onClick={() =>
                      onChange({ ...filters, colors: toggleValue(filters.colors, color.name) })
                    }
                  >
                    <span
                      className="noire-filters__color-dot"
                      style={{ backgroundColor: color.hex }}
                      aria-hidden="true"
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </Stack>
          </Accordion.Body>
        </Accordion.Item> */}
      </Accordion>

      {hasActive && (
        <Button tone="outline" className="w-100 mt-3" onClick={onClear}>
          Clear All Filters
        </Button>
      )}
    </div>
  );
};
