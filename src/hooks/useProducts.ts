import { useCallback, useEffect, useState } from 'react';
import type { Product } from '../interfaces/ProductInterface';
import { productService, type ProductQueryParams } from '../services/productService';

export const useProducts = (params?: ProductQueryParams) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const key = JSON.stringify(params ?? {});

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const parsed = JSON.parse(key) as ProductQueryParams;
      const res = await productService.getProducts(parsed);
      setProducts(res.data);
      setTotal(res.total);
      setTotalPages(res.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products.');
    } finally {
      setLoading(false);
    }
  }, [key]);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  return { products, total, totalPages, loading, error, refetch: fetchData };
};
