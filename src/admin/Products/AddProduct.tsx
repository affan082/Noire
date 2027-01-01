import { useState, type FormEvent } from 'react';
import { Form, Stack } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { productService } from '../../services/productService';
import { slugify } from '../../utils/slugify';
import { AdminLayout } from '../AdminLayout';
import './admin-products.css';

export const AddProduct = () => {
  useDocumentTitle('Add Product');
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [departmentId, setDepartmentId] = useState<'men' | 'women' | 'accessories'>('men');
  const [price, setPrice] = useState('5900');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await productService.addMockProduct({
      id: `prod-mock-${Date.now()}`,
      name: name.trim(),
      slug: slugify(name),
      description,
      shortDescription: description.slice(0, 80),
      departmentId,
      categoryId: departmentId === 'men' ? 'men-clothing' : departmentId === 'women' ? 'women-tops' : 'acc-bags',
      price: Number(price) || 0,
      currency: 'PKR',
      mainImage: '/assets/placeholders/noire-fallback.svg',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [{ name: 'Obsidian Black', hex: '#111111' }],
      isAvailable: true,
      isNewArrival: true,
      gender: departmentId === 'accessories' ? 'unisex' : departmentId,
      createdAt: new Date().toISOString(),
    });
    navigate('/admin/products');
  };

  return (
    <AdminLayout>
      <h1 className="section-heading mb-4">Add Mock Product</h1>
      <Form onSubmit={handleSubmit} className="noire-admin-panel" style={{ maxWidth: 620 }}>
        <Stack gap={3}>
          <Form.Group>
            <Form.Label>Name *</Form.Label>
            <Form.Control required value={name} onChange={(e) => setName(e.target.value)} />
          </Form.Group>
          <Form.Group>
            <Form.Label>Department</Form.Label>
            <Form.Select value={departmentId} onChange={(e) => setDepartmentId(e.target.value as 'men' | 'women' | 'accessories')}>
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="accessories">Accessories</option>
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Price (PKR)</Form.Label>
            <Form.Control type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)} />
          </Form.Group>
          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
          </Form.Group>
          <Button type="submit" tone="primary">Save Product (Mock)</Button>
        </Stack>
      </Form>
    </AdminLayout>
  );
};
