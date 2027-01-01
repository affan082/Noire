import { Button as BsButton, Spinner as BsSpinner, type ButtonProps } from 'react-bootstrap';
import './button.css';

interface NoireButtonProps extends ButtonProps {
  tone?: 'primary' | 'outline' | 'ghost';
  loading?: boolean;
}

export const Button = ({
  tone = 'primary',
  loading = false,
  className = '',
  children,
  disabled,
  ...rest
}: NoireButtonProps) => (
  <BsButton
    disabled={disabled || loading}
    className={`noire-btn noire-btn--${tone} ${className}`}
    {...rest}
  >
    {loading && <BsSpinner animation="border" size="sm" className="me-2" aria-hidden="true" />}
    {children}
  </BsButton>
);
