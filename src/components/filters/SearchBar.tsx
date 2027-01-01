import type { FormEvent } from 'react';
import { Form } from 'react-bootstrap';
import { BsSearch } from 'react-icons/bs';
import { Button } from '../common/Button';
import './search-bar.css';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  placeholder?: string;
}

export const SearchBar = ({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search by product name or category...',
}: SearchBarProps) => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(value);
  };

  return (
    <Form onSubmit={handleSubmit} className="noire-search-bar">
      <BsSearch className="noire-search-bar__icon" size={16} aria-hidden="true" />
      <Form.Control
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="noire-search-bar__input"
        aria-label="Search catalog"
      />
      <Button type="submit" tone="primary">
        Search
      </Button>
    </Form>
  );
};
