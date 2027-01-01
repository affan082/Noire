import type { ReactNode } from 'react';
import { Stack } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import './empty-state.css';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
}

export const EmptyState = ({
  icon,
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
}: EmptyStateProps) => (
  <Stack className="noire-empty-state align-items-center text-center" gap={3}>
    {icon && <div className="noire-empty-state__icon">{icon}</div>}
    <h3 className="noire-empty-state__title">{title}</h3>
    <p className="noire-empty-state__desc">{description}</p>
    {actionLabel && actionTo && (
      <Link to={actionTo}>
        <Button tone="primary">{actionLabel}</Button>
      </Link>
    )}
    {actionLabel && !actionTo && onAction && (
      <Button tone="primary" onClick={onAction}>
        {actionLabel}
      </Button>
    )}
  </Stack>
);
