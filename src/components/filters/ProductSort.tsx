import { Form } from 'react-bootstrap';
import { productConfig } from '../../config/product-config';
import type { SortOption } from '../../interfaces/FiltersInterface';
import './product-sort.css';

interface ProductSortProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export const ProductSort = ({ value, onChange }: ProductSortProps) => (
  <div className="noire-sort">
    <Form.Label htmlFor="noire-sort-select" className="noire-sort__label">
      Sort
    </Form.Label>
    <Form.Select
      id="noire-sort-select"
      value={value}
      onChange={(e) => onChange(e.target.value as SortOption)}
      className="noire-sort__select"
    >
      {productConfig.sortOptions.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </Form.Select>
  </div>
);
