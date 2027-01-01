import { useState, type FormEvent } from 'react';
import { Alert, Container, Form, InputGroup, Stack } from 'react-bootstrap';
import { BsEye, BsEyeSlash, BsGoogle, BsApple } from 'react-icons/bs';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useAuth } from '../../hooks/useAuth';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { isNonEmpty, isValidEmail } from '../../utils/validation';
import './login.css';

export const Login = () => {
  useDocumentTitle('Sign In');
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loginAsDemoAdmin } = useAuth();
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/account';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: { email?: string; password?: string } = {};
    if (!isValidEmail(email)) next.email = 'Please enter a valid email address.';
    if (!isNonEmpty(password)) next.password = 'Password is required.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    await login({ email, password });
    setLoading(false);
    navigate(redirectTo, { replace: true });
  };

  const handleDemoAdmin = async () => {
    setLoading(true);
    await loginAsDemoAdmin();
    setLoading(false);
    navigate('/admin', { replace: true });
  };

  return (
    <PageWrapper>
      <Container fluid="xl" className="py-5">
        <div className="noire-auth-card">
          <span className="section-eyebrow">NOIRE / Member Access</span>
          <h1 className="noire-auth-card__title">Sign In</h1>
          <Alert variant="secondary" className="small mb-4">
            <strong>Mock Auth Preview:</strong> Any valid email &amp; password signs in locally.
            Passwords are never stored.
          </Alert>

          <Form onSubmit={handleSubmit} noValidate>
            <Stack gap={3}>
              <Form.Group>
                <Form.Label>Email *</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  isInvalid={Boolean(errors.email)}
                />
                <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group>
                <Form.Label>Password *</Form.Label>
                <InputGroup hasValidation>
                  <Form.Control
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    isInvalid={Boolean(errors.password)}
                  />
                  <Button
                    type="button"
                    tone="outline"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <BsEyeSlash /> : <BsEye />}
                  </Button>
                  <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                </InputGroup>
              </Form.Group>

              <div className="d-flex justify-content-end">
                <Link to="/forgot-password" className="small text-muted-noire text-decoration-underline">
                  Forgot password?
                </Link>
              </div>

              <Button type="submit" tone="primary" loading={loading} className="w-100">
                Sign In
              </Button>

              <Button type="button" tone="outline" onClick={handleDemoAdmin} disabled={loading} className="w-100">
                Enter Demo Admin Session
              </Button>
            </Stack>
          </Form>

          <div className="noire-auth-divider"><span>or continue with (visual preview)</span></div>

          <Stack direction="horizontal" gap={2}>
            <Button type="button" tone="outline" className="flex-fill" disabled>
              <BsGoogle /> Google
            </Button>
            <Button type="button" tone="outline" className="flex-fill" disabled>
              <BsApple /> Apple
            </Button>
          </Stack>

          <p className="text-center small mt-4 mb-0">
            New to NOIRE?{' '}
            <Link to="/register" className="fw-semibold text-decoration-underline">
              Create an account
            </Link>
          </p>
        </div>
      </Container>
    </PageWrapper>
  );
};
