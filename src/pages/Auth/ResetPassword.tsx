import { useState, type FormEvent } from 'react';
import { Alert, Container, Form, Stack } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { authService } from '../../services/authService';
import { minLength } from '../../utils/validation';
import './reset-password.css';

export const ResetPassword = () => {
  useDocumentTitle('Reset Password');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!minLength(password, 6)) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    await authService.resetPassword();
    setDone(true);
  };

  return (
    <PageWrapper>
      <Container fluid="xl" className="py-5">
        <div className="noire-rp-card">
          <span className="section-eyebrow">NOIRE / Security</span>
          <h1 className="noire-rp-card__title">Reset Password</h1>
          {done ? (
            <>
              <Alert variant="secondary" className="small">
                Password updated (mock simulation). Nothing was stored.
              </Alert>
              <Link to="/login">
                <Button tone="primary" className="w-100">Return to Sign In</Button>
              </Link>
            </>
          ) : (
            <Form onSubmit={handleSubmit} noValidate>
              <Stack gap={3}>
                <Form.Group>
                  <Form.Label>New Password *</Form.Label>
                  <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </Form.Group>
                <Form.Group>
                  <Form.Label>Confirm Password *</Form.Label>
                  <Form.Control type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
                </Form.Group>
                {error && <p className="small text-danger mb-0">{error}</p>}
                <Button type="submit" tone="primary">Update Password (Mock)</Button>
              </Stack>
            </Form>
          )}
        </div>
      </Container>
    </PageWrapper>
  );
};
