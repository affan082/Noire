import { Badge, Table } from 'react-bootstrap';
import { mockUsers } from '../../data/mock/users';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatDate } from '../../utils/formatDate';
import { AdminLayout } from '../AdminLayout';
import './customers.css';

export const Customers = () => {
  useDocumentTitle('Admin Customers');
  return (
    <AdminLayout>
      <h1 className="section-heading mb-4">Customers (Mock)</h1>
      <div className="noire-admin-customers">
        <Table responsive hover className="mb-0">
          <thead>
            <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr>
          </thead>
          <tbody>
            {mockUsers.map((u) => (
              <tr key={u.id}>
                <td className="fw-semibold">{u.name}</td>
                <td>{u.email}</td>
                <td><Badge bg={u.role === 'admin' ? 'dark' : 'secondary'} className="text-uppercase">{u.role}</Badge></td>
                <td>{formatDate(u.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </AdminLayout>
  );
};
