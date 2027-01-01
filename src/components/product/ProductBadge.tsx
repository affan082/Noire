import { Badge } from 'react-bootstrap';
import './product-badge.css';

interface ProductBadgeProps {
  label: string;
  tone?: 'dark' | 'sale' | 'muted';
}

export const ProductBadge = ({ label, tone = 'dark' }: ProductBadgeProps) => (
  <Badge className={`noire-product-badge noire-product-badge--${tone}`}>{label}</Badge>
);
