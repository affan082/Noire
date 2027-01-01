import { useState, type FormEvent } from 'react';
import { Alert, Container, Form, InputGroup, Stack } from 'react-bootstrap';
import { BsEye, BsEyeSlash, BsEnvelopeCheck } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useAuth } from '../../hooks/useAuth';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { isNonEmpty, isValidEmail, isValidPakistanPhone, minLength } from '../../utils/validation';
import './register.css';

export const Register = () => {
  useDocumentTitle('Create Account');
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [verifySent, setVerifySent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!isNonEmpty(name)) next.name = 'Full name is required.';
    if (!isValidEmail(email)) next.email = 'Valid email is required.';
    if (phone.trim() && !isValidPakistanPhone(phone)) next.phone = 'Use format 03123456789.';
    if (!minLength(password, 6)) next.password = 'Password must be at least 6 characters.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    await register({ name, email, phone, password });
    setLoading(false);
    setVerifySent(true);
  };

  return (
    <PageWrapper>
      <Container fluid="xl" className="py-5">
        <div className="noire-register-card">
          {verifySent ? (
            <div className="text-center py-3">
              <BsEnvelopeCheck size={42} className="mb-3" />
              <h1 className="noire-register-card__title">Verify Your Email</h1>
              <p className="mb-4">
                A simulated verification link has been prepared for <strong>{email}</strong>. Your
                mock account session is now active.
              </p>
              <Link to="/account">
                <Button tone="primary">Go to Account Dashboard</Button>
              </Link>
            </div>
          ) : (
            <>
              <span className="section-eyebrow">NOIRE / Join</span>
              <h1 className="noire-register-card__title">Create Account</h1>
              <Alert variant="secondary" className="small mb-4">
                Mock registration only — passwords are never persisted in browser storage.
              </Alert>
              <Form onSubmit={handleSubmit} noValidate>
                <Stack gap={3}>
                  <Form.Group>
                    <Form.Label>Full Name *</Form.Label>
                    <Form.Control
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      isInvalid={Boolean(errors.name)}
                    />
                    <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group>
                    <Form.Label>Email *</Form.Label>
                    <Form.Control
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      isInvalid={Boolean(errors.email)}
                    />
                    <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group>
                    <Form.Label>Phone (optional)</Form.Label>
                    <Form.Control
                      placeholder="03123456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      isInvalid={Boolean(errors.phone)}
                    />
                    <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group>
                    <Form.Label>Password *</Form.Label>
                    <InputGroup hasValidation>
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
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

                  <Button type="submit" tone="primary" loading={loading} className="w-100">
                    Create Account
                  </Button>
                </Stack>
              </Form>

              <p className="text-center small mt-4 mb-0">
                Already a member?{' '}
                <Link to="/login" className="fw-semibold text-decoration-underline">
                  Sign in
                </Link>
              </p>
            </>
          )}
        </div>
      </Container>
    </PageWrapper>
  );
};
