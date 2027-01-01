import { useEffect, useState, type FormEvent } from 'react';
import { Form, Stack } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { productService } from '../../services/productService';
import { AdminLayout } from '../AdminLayout';
import './admin-products.css';

export const EditProduct = () => {
  useDocumentTitle('Edit Product');
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);

  useEffect(() => {
    void productService.getProductById(id ?? '').then((res) => {
      if (res.data) {
        setName(res.data.name);
        setPrice(String(res.data.price));
        setIsAvailable(res.data.isAvailable);
      }
    });
  }, [id]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!id) return;
    await productService.updateMockProduct(id, { name, price: Number(price) || 0, isAvailable });
    navigate('/admin/products');
  };

  return (
    <AdminLayout>
      <h1 className="section-heading mb-4">Edit Product</h1>
      <Form onSubmit={handleSubmit} className="noire-admin-panel" style={{ maxWidth: 620 }}>
        <Stack gap={3}>
          <Form.Group>
            <Form.Label>Name</Form.Label>
            <Form.Control value={name} onChange={(e) => setName(e.target.value)} />
          </Form.Group>
          <Form.Group>
            <Form.Label>Price (PKR)</Form.Label>
            <Form.Control type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
          </Form.Group>
          <Form.Check
            type="switch"
            id="edit-available"
            label="Visible in storefront"
            checked={isAvailable}
            onChange={(e) => setIsAvailable(e.target.checked)}
          />
          <Button type="submit" tone="primary">Update Product (Mock)</Button>
        </Stack>
      </Form>
    </AdminLayout>
  );
};
