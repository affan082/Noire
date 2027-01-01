import { Stack } from 'react-bootstrap';
import { BsExclamationTriangle } from 'react-icons/bs';
import { Button } from './Button';
import './error-state.css';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState = ({
  title = 'Something went wrong',
  message,
  onRetry,
}: ErrorStateProps) => (
  <Stack className="noire-error-state align-items-center text-center" gap={3}>
    <BsExclamationTriangle className="noire-error-state__icon" aria-hidden="true" />
    <h3 className="noire-error-state__title">{title}</h3>
    <p className="noire-error-state__msg">{message}</p>
    {onRetry && (
      <Button tone="outline" onClick={onRetry}>
        Try Again
      </Button>
    )}
  </Stack>
);
