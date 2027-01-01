import { Breadcrumb } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './breadcrumbs.css';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs = ({ items }: { items: BreadcrumbItem[] }) => (
  <Breadcrumb className="noire-breadcrumbs" aria-label="Breadcrumb">
    {items.map((item, idx) => {
      const isLast = idx === items.length - 1;
      return isLast || !item.to ? (
        <Breadcrumb.Item key={`${item.label}-${idx}`} active>
          {item.label}
        </Breadcrumb.Item>
      ) : (
        <Breadcrumb.Item key={`${item.label}-${idx}`} linkAs={Link} linkProps={{ to: item.to }}>
          {item.label}
        </Breadcrumb.Item>
      );
    })}
  </Breadcrumb>
);
