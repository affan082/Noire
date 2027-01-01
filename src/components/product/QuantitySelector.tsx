import { BsDash, BsPlus } from 'react-icons/bs';
import './quantity-selector.css';

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}

export const QuantitySelector = ({
  value,
  min = 1,
  max = 99,
  onChange,
}: QuantitySelectorProps) => (
  <div className="noire-qty" role="group" aria-label="Quantity selector">
    <button
      type="button"
      className="noire-qty__btn"
      aria-label="Decrease quantity"
      disabled={value <= min}
      onClick={() => onChange(Math.max(min, value - 1))}
    >
      <BsDash size={16} />
    </button>
    <span className="noire-qty__value" aria-live="polite">
      {value}
    </span>
    <button
      type="button"
      className="noire-qty__btn"
      aria-label="Increase quantity"
      disabled={value >= max}
      onClick={() => onChange(Math.min(max, value + 1))}
    >
      <BsPlus size={16} />
    </button>
  </div>
);
