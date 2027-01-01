import { useEffect, useState } from 'react';
import { Badge, Stack, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { Product } from '../../interfaces/ProductInterface';
import { productService } from '../../services/productService';
import { formatCurrency } from '../../utils/formatCurrency';
import { AdminLayout } from '../AdminLayout';
import './admin-products.css';

export const Products = () => {
  useDocumentTitle('Admin Products');
  const [products, setProducts] = useState<Product[]>([]);

  const load = async () => {
    const res = await productService.getAllProducts();
    setProducts(res.data);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleDelete = async (id: string) => {
    await productService.deleteMockProduct(id);
    await load();
  };

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="section-heading">Products ({products.length})</h1>
        <Link to="/admin/products/new"><Button tone="primary">+ Add Product</Button></Link>
      </div>
      <div className="noire-admin-panel">
        <Table responsive hover className="mb-0 align-middle">
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Price</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td className="fw-semibold">{p.name}</td>
                <td className="text-uppercase font-mono-meta">{p.departmentId}</td>
                <td className="font-mono-meta">{formatCurrency(p.price)}</td>
                <td><Badge bg={p.isAvailable ? 'dark' : 'secondary'}>{p.isAvailable ? 'Active' : 'Hidden'}</Badge></td>
                <td className="text-end">
                  <Stack direction="horizontal" gap={2} className="justify-content-end">
                    <Link to={`/admin/products/${p.id}/edit`}><Button tone="outline">Edit</Button></Link>
                    <Button tone="ghost" onClick={() => void handleDelete(p.id)}>Delete</Button>
                  </Stack>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </AdminLayout>
  );
};
