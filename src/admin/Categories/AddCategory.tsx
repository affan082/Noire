import { useState, type FormEvent } from 'react';
import { Form, Stack } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { DepartmentSlug } from '../../interfaces/CategoryInterface';
import { categoryService } from '../../services/categoryService';
import { slugify } from '../../utils/slugify';
import { AdminLayout } from '../AdminLayout';
import './admin-categories.css';

export const AddCategory = () => {
  useDocumentTitle('Add Category');
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [department, setDepartment] = useState<DepartmentSlug>('men');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await categoryService.addMockCategory({
      id: `cat-mock-${Date.now()}`,
      name: name.trim(),
      slug: slugify(name),
      department,
      isActive: true,
      sortOrder: 99,
    });
    navigate('/admin/categories');
  };

  return (
    <AdminLayout>
      <h1 className="section-heading mb-4">Add Mock Category</h1>
      <Form onSubmit={handleSubmit} className="noire-admin-cat-panel" style={{ maxWidth: 520 }}>
        <Stack gap={3}>
          <Form.Group>
            <Form.Label>Category Name *</Form.Label>
            <Form.Control required value={name} onChange={(e) => setName(e.target.value)} />
          </Form.Group>
          <Form.Group>
            <Form.Label>Department</Form.Label>
            <Form.Select value={department} onChange={(e) => setDepartment(e.target.value as DepartmentSlug)}>
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="accessories">Accessories</option>
            </Form.Select>
          </Form.Group>
          <Button type="submit" tone="primary">Save Category (Mock)</Button>
        </Stack>
      </Form>
    </AdminLayout>
  );
};
