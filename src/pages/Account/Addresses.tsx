import { useContext, useState, type FormEvent } from 'react';
import { Badge, Col, Container, Form, Row, Stack } from 'react-bootstrap';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { Address } from '../../interfaces/AddressInterface';
import { UserContext } from '../../reducers/UserProvider';
import './addresses.css';

const emptyAddr: Address = {
  id: '',
  fullName: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  isDefault: false,
};

export const Addresses = () => {
  useDocumentTitle('Saved Addresses');
  const userCtx = useContext(UserContext);
  const [form, setForm] = useState<Address>(emptyAddr);
  const addresses = userCtx?.addresses ?? [];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.addressLine1 || !form.city) return;
    await userCtx?.saveAddress({
      ...form,
      id: form.id || `addr-${Date.now()}`,
    });
    setForm(emptyAddr);
  };

  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Account', to: '/account' }, { label: 'Addresses' }]} />
        <h1 className="section-heading mb-4">Saved Addresses</h1>

        <Row className="g-4">
          <Col xs={12} lg={7}>
            <Stack gap={3}>
              {addresses.length === 0 ? (
                <p>No saved addresses yet.</p>
              ) : (
                addresses.map((addr) => (
                  <div key={addr.id} className="noire-addr-card">
                    <div className="d-flex justify-content-between align-items-start gap-2">
                      <div>
                        <strong>{addr.fullName}</strong>{' '}
                        {addr.isDefault && <Badge bg="dark" className="ms-1">Default</Badge>}
                        <p className="mb-1 mt-1 small">{addr.addressLine1} {addr.addressLine2}</p>
                        <p className="mb-0 small">{addr.city}, {addr.state} · {addr.phone}</p>
                      </div>
                      <Stack direction="horizontal" gap={2}>
                        <Button tone="outline" onClick={() => setForm(addr)}>Edit</Button>
                        <Button tone="ghost" onClick={() => void userCtx?.deleteAddress(addr.id)}>Delete</Button>
                      </Stack>
                    </div>
                  </div>
                ))
              )}
            </Stack>
          </Col>

          <Col xs={12} lg={5}>
            <Form onSubmit={handleSubmit} className="noire-addr-card">
              <h2 className="h6 text-uppercase fw-bold mb-3">{form.id ? 'Edit Address' : 'Add Address'}</h2>
              <Stack gap={3}>
                <Form.Control required placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
                <Form.Control required placeholder="Phone (03123456789)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <Form.Control required placeholder="Address line 1" value={form.addressLine1} onChange={(e) => setForm({ ...form, addressLine1: e.target.value })} />
                <Form.Control placeholder="Address line 2 (optional)" value={form.addressLine2 ?? ''} onChange={(e) => setForm({ ...form, addressLine2: e.target.value })} />
                <Row className="g-2">
                  <Col xs={6}>
                    <Form.Control required placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                  </Col>
                  <Col xs={6}>
                    <Form.Control required placeholder="Province" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
                  </Col>
                </Row>
                <Form.Check
                  type="checkbox"
                  id="addr-default"
                  label="Set as default address"
                  checked={form.isDefault}
                  onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
                />
                <Stack direction="horizontal" gap={2}>
                  <Button type="submit" tone="primary" className="flex-fill">Save Address</Button>
                  {form.id && <Button type="button" tone="outline" onClick={() => setForm(emptyAddr)}>Cancel</Button>}
                </Stack>
              </Stack>
            </Form>
          </Col>
        </Row>
      </Container>
    </PageWrapper>
  );
};
