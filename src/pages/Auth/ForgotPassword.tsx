import { useState, type FormEvent } from 'react';
import { Alert, Container, Form, Stack } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { authService } from '../../services/authService';
import { isValidEmail } from '../../utils/validation';
import './forgot-password.css';

export const ForgotPassword = () => {
  useDocumentTitle('Forgot Password');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setLoading(true);
    const res = await authService.requestPasswordReset(email);
    setMessage(res.message ?? 'Reset link simulated.');
    setLoading(false);
  };

  return (
    <PageWrapper>
      <Container fluid="xl" className="py-5">
        <div className="noire-fp-card">
          <span className="section-eyebrow">NOIRE / Recovery</span>
          <h1 className="noire-fp-card__title">Forgot Password</h1>
          <p className="mb-4 small">
            Enter your email to simulate receiving a password reset link.
          </p>

          {message && (
            <Alert variant="secondary" className="small">
              {message}{' '}
              <Link to="/reset-password" className="fw-semibold text-decoration-underline">
                Preview Reset Screen →
              </Link>
            </Alert>
          )}

          <Form onSubmit={handleSubmit} noValidate>
            <Stack gap={3}>
              <Form.Group>
                <Form.Label>Email *</Form.Label>
                <Form.Control
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  isInvalid={Boolean(error)}
                />
                <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
              </Form.Group>
              <Button type="submit" tone="primary" loading={loading}>
                Send Reset Link (Mock)
              </Button>
            </Stack>
          </Form>

          <p className="text-center small mt-4 mb-0">
            <Link to="/login" className="text-decoration-underline">
              Back to Sign In
            </Link>
          </p>
        </div>
      </Container>
    </PageWrapper>
  );
};
