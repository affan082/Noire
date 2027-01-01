import { Offcanvas, type OffcanvasProps } from 'react-bootstrap';
import './drawer.css';

interface DrawerProps extends OffcanvasProps {
  title?: string;
}

export const Drawer = ({ title, children, className = '', ...rest }: DrawerProps) => (
  <Offcanvas className={`noire-drawer ${className}`} {...rest}>
    <Offcanvas.Header closeButton className="noire-drawer__header">
      {title && <Offcanvas.Title className="noire-drawer__title">{title}</Offcanvas.Title>}
    </Offcanvas.Header>
    <Offcanvas.Body className="noire-drawer__body">{children}</Offcanvas.Body>
  </Offcanvas>
);
