import { Route, Routes } from 'react-router-dom';
import { Analytics } from '../admin/Analytics/Analytics';
import { AddCategory } from '../admin/Categories/AddCategory';
import { Categories } from '../admin/Categories/Categories';
import { Customers } from '../admin/Customers/Customers';
import { AdminDashboard } from '../admin/Dashboard/AdminDashboard';
import { AdminOrders } from '../admin/Orders/AdminOrders';
import { AddProduct } from '../admin/Products/AddProduct';
import { EditProduct } from '../admin/Products/EditProduct';
import { Products } from '../admin/Products/Products';

export const AdminRoutes = () => (
  <Routes>
    <Route index element={<AdminDashboard />} />
    <Route path="products" element={<Products />} />
    <Route path="products/new" element={<AddProduct />} />
    <Route path="products/:id/edit" element={<EditProduct />} />
    <Route path="categories" element={<Categories />} />
    <Route path="categories/new" element={<AddCategory />} />
    <Route path="orders" element={<AdminOrders />} />
    <Route path="customers" element={<Customers />} />
    <Route path="analytics" element={<Analytics />} />
  </Routes>
);
