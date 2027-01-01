import { useEffect, useState } from 'react';
import { Badge, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { Category } from '../../interfaces/CategoryInterface';
import { categoryService } from '../../services/categoryService';
import { AdminLayout } from '../AdminLayout';
import './admin-categories.css';

export const Categories = () => {
  useDocumentTitle('Admin Categories');
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    void categoryService.getCategories().then((res) => setCategories(res.data));
  }, []);

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="section-heading">Categories ({categories.length})</h1>
        <Link to="/admin/categories/new"><Button tone="primary">+ Add Category</Button></Link>
      </div>
      <div className="noire-admin-cat-panel">
        <Table responsive hover className="mb-0">
          <thead>
            <tr><th>Name</th><th>Slug</th><th>Department</th><th>Status</th></tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td className="fw-semibold">{cat.name}</td>
                <td className="font-mono-meta">{cat.slug}</td>
                <td className="text-uppercase font-mono-meta">{cat.department}</td>
                <td><Badge bg={cat.isActive ? 'dark' : 'secondary'}>{cat.isActive ? 'Active' : 'Hidden'}</Badge></td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </AdminLayout>
  );
};
