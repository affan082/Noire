import { Spinner as BsSpinner, Stack } from 'react-bootstrap';
import './spinner.css';

export const Spinner = ({ label = 'Loading...' }: { label?: string }) => (
  <Stack className="noire-spinner align-items-center justify-content-center" gap={2}>
    <BsSpinner animation="border" role="status" className="noire-spinner__ring" />
    <span className="font-mono-meta text-muted-noire">{label}</span>
  </Stack>
);
