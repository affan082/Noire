import { Modal as BsModal, type ModalProps } from 'react-bootstrap';
import './modal.css';

interface NoireModalProps extends ModalProps {
  title?: string;
}

export const Modal = ({ title, children, className = '', ...rest }: NoireModalProps) => (
  <BsModal centered className={`noire-modal ${className}`} {...rest}>
    {title && (
      <BsModal.Header closeButton className="noire-modal__header">
        <BsModal.Title className="noire-modal__title">{title}</BsModal.Title>
      </BsModal.Header>
    )}
    <BsModal.Body className="noire-modal__body">{children}</BsModal.Body>
  </BsModal>
);
