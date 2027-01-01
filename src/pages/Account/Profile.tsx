import { useContext, useState, type FormEvent } from 'react';
import { Alert, Col, Container, Form, Row, Stack } from 'react-bootstrap';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { UserContext } from '../../reducers/UserProvider';
import './profile.css';

export const Profile = () => {
  useDocumentTitle('Profile');
  const userCtx = useContext(UserContext);
  const [name, setName] = useState(userCtx?.profile?.name ?? '');
  const [email, setEmail] = useState(userCtx?.profile?.email ?? '');
  const [phone, setPhone] = useState(userCtx?.profile?.phone ?? '');
  const [savedMsg, setSavedMsg] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [newPw, setNewPw] = useState('');

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    await userCtx?.updateProfile({ name, email, phone });
    setSavedMsg('Profile updated in mock session.');
  };

  const handlePasswordChange = (e: FormEvent) => {
    e.preventDefault();
    if (newPw.length < 6) {
      setPwMsg('Password must be at least 6 characters.');
      return;
    }
    setNewPw('');
    setPwMsg('Password change simulated (not persisted).');
  };

  return (
    <PageWrapper>
      <Container fluid="xl" className="pt-4 pb-5">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Account', to: '/account' }, { label: 'Profile' }]} />
        <h1 className="section-heading mb-4">Profile Settings</h1>

        <Row className="g-4">
          <Col xs={12} lg={7}>
            <Form onSubmit={handleSaveProfile} className="noire-profile-card">
              <h2 className="h6 text-uppercase fw-bold mb-3">Personal Information</h2>
              <Stack gap={3}>
                <Form.Group>
                  <Form.Label>Name</Form.Label>
                  <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
                </Form.Group>
                <Form.Group>
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </Form.Group>
                <Form.Group>
                  <Form.Label>Phone</Form.Label>
                  <Form.Control value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03123456789" />
                </Form.Group>
                <Button type="submit" tone="primary">Save Changes</Button>
                {savedMsg && <Alert variant="secondary" className="small mb-0">{savedMsg}</Alert>}
              </Stack>
            </Form>
          </Col>

          <Col xs={12} lg={5}>
            <Form onSubmit={handlePasswordChange} className="noire-profile-card">
              <h2 className="h6 text-uppercase fw-bold mb-3">Change Password (UI Only)</h2>
              <Stack gap={3}>
                <Form.Group>
                  <Form.Label>New Password</Form.Label>
                  <Form.Control type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} />
                </Form.Group>
                <Button type="submit" tone="outline">Update Password (Mock)</Button>
                {pwMsg && <p className="small text-muted-noire mb-0">{pwMsg}</p>}
              </Stack>
            </Form>
          </Col>
        </Row>
      </Container>
    </PageWrapper>
  );
};
