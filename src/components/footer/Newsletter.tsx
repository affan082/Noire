import { useState, type FormEvent } from 'react';
import { Form } from 'react-bootstrap';
import { newsletterService } from '../../services/newsletterService';
import { isValidEmail } from '../../utils/validation';
import { Button } from '../common/Button';
import './newsletter.css';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('loading');
    setMessage('');
    try {
      const res = await newsletterService.subscribe(email);
      setStatus('success');
      setMessage(res.message ?? 'Subscribed successfully.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Unable to subscribe right now. Please try again.');
    }
  };

  return (
    <div className="noire-newsletter">
      <h4 className="noire-newsletter__title">Newsletter</h4>
      <p className="noire-newsletter__copy">
        Early access to drops, private restocks, and editorial dispatches.
      </p>
      <Form onSubmit={handleSubmit} noValidate className="noire-newsletter__form">
        <Form.Control
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== 'idle') setStatus('idle');
          }}
          className="noire-newsletter__input"
          aria-label="Newsletter email address"
          isInvalid={status === 'error'}
        />
        <Button type="submit" tone="primary" loading={status === 'loading'} className="noire-newsletter__btn">
          Join
        </Button>
      </Form>
      {message && (
        <p
          className={`noire-newsletter__feedback ${
            status === 'error' ? 'is-error' : 'is-success'
          }`}
          role="status"
        >
          {message}
        </p>
      )}
    </div>
  );
};
