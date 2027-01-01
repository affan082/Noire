import { useState, type FormEvent } from 'react';
import { Alert, Col, Container, Form, Row, Stack } from 'react-bootstrap';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { brandConfig } from '../../config/brand-config';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { isNonEmpty, isValidEmail } from '../../utils/validation';
import './contact.css';

export const Contact = () => {
  useDocumentTitle('Contact Us');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!isNonEmpty(name)) next.name = 'Name is required.';
    if (!isValidEmail(email)) next.email = 'Valid email is required.';
    if (!isNonEmpty(message)) next.message = 'Please enter your message.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
        <Row className="g-4">
          <Col xs={12} lg={5}>
            <span className="section-eyebrow">Client Care</span>
            <h1 className="section-heading mt-1 mb-3">Contact NOIRE</h1>
            <p className="mb-4">Reach our studio team for sizing, styling, or order assistance.</p>
            <Stack gap={2} className="small">
              <div><strong>Email:</strong> {brandConfig.email}</div>
              <div><strong>Phone:</strong> {brandConfig.phone}</div>
              <div><strong>Studio:</strong> {brandConfig.address}</div>
              <div><strong>Hours:</strong> {brandConfig.hours}</div>
            </Stack>
          </Col>

          <Col xs={12} lg={7}>
            <Form onSubmit={handleSubmit} noValidate className="noire-contact-card">
              <Stack gap={3}>
                {sent && <Alert variant="secondary" className="small mb-0">Message received (simulated — backend Pending).</Alert>}
                <Form.Group>
                  <Form.Label>Name *</Form.Label>
                  <Form.Control value={name} onChange={(e) => setName(e.target.value)} isInvalid={Boolean(errors.name)} />
                  <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                </Form.Group>
                <Form.Group>
                  <Form.Label>Email *</Form.Label>
                  <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} isInvalid={Boolean(errors.email)} />
                  <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>
                <Form.Group>
                  <Form.Label>Message *</Form.Label>
                  <Form.Control as="textarea" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} isInvalid={Boolean(errors.message)} />
                  <Form.Control.Feedback type="invalid">{errors.message}</Form.Control.Feedback>
                </Form.Group>
                <Button type="submit" tone="primary">Send Message</Button>
              </Stack>
            </Form>
          </Col>
        </Row>
      </Container>
    </PageWrapper>
  );
};
