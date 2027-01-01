import { mockCategories } from '../data/mock/categories';
import { mockProducts } from '../data/mock/products';
import type { ApiResponse, PaginatedResponse } from '../interfaces/ApiInterface';
import type { ProductFilters, SortOption } from '../interfaces/FiltersInterface';
import type { Product } from '../interfaces/ProductInterface';
import { filterProducts } from '../utils/productFilters';
import { sortProducts } from '../utils/productSorting';
import { delay } from './api/apiConfig';

export interface ProductQueryParams {
  filters?: Partial<ProductFilters>;
  sort?: SortOption;
  page?: number;
  pageSize?: number;
}

const emptyFilters: ProductFilters = {
  departments: [],
  categories: [],
  genders: [],
  sizes: [],
  colors: [],
};

// In-memory store allowing admin demo mutations to reflect across the storefront
let runtimeProducts: Product[] = [...mockProducts];

/** [PENDING] Replace mock adapter with backend Products API */
export const productService = {
  async getProducts(params: ProductQueryParams = {}): Promise<PaginatedResponse<Product>> {
    await delay(120);
    const merged: ProductFilters = { ...emptyFilters, ...params.filters };
    const filtered = filterProducts(runtimeProducts, merged, mockCategories);
    const sorted = sortProducts(filtered, params.sort ?? 'featured');
    const page = params.page ?? 1;
    const pageSize = params.pageSize ?? 12;
    const start = (page - 1) * pageSize;
    return {
      data: sorted.slice(start, start + pageSize),
      total: sorted.length,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(sorted.length / pageSize)),
      isMock: true,
    };
  },

  async getAllProducts(): Promise<ApiResponse<Product[]>> {
    await delay(80);
    return { data: [...runtimeProducts], isMock: true };
  },

  async getProductBySlug(slug: string): Promise<ApiResponse<Product | null>> {
    await delay(120);
    const found = runtimeProducts.find((p) => p.slug === slug) ?? null;
    return { data: found, isMock: true };
  },

  async getProductById(id: string): Promise<ApiResponse<Product | null>> {
    await delay(80);
    const found = runtimeProducts.find((p) => p.id === id) ?? null;
    return { data: found, isMock: true };
  },

  async getRelatedProducts(product: Product, limit = 4): Promise<ApiResponse<Product[]>> {
    await delay(80);
    const related = runtimeProducts
      .filter((p) => p.id !== product.id && (p.departmentId === product.departmentId || p.categoryId === product.categoryId))
      .slice(0, limit);
    return { data: related, isMock: true };
  },

  async searchProducts(query: string): Promise<ApiResponse<Product[]>> {
    await delay(100);
    const res = filterProducts(runtimeProducts, { ...emptyFilters, search: query }, mockCategories);
    return { data: res, isMock: true };
  },

  async addMockProduct(product: Product): Promise<ApiResponse<Product>> {
    await delay(150);
    runtimeProducts = [product, ...runtimeProducts];
    return { data: product, message: 'Product added to mock catalog.', isMock: true };
  },

  async updateMockProduct(id: string, patch: Partial<Product>): Promise<ApiResponse<Product | null>> {
    await delay(150);
    let updated: Product | null = null;
    runtimeProducts = runtimeProducts.map((p) => {
      if (p.id === id) {
        updated = { ...p, ...patch, updatedAt: new Date().toISOString() };
        return updated;
      }
      return p;
    });
    return { data: updated, message: 'Product updated in mock catalog.', isMock: true };
  },

  async deleteMockProduct(id: string): Promise<ApiResponse<boolean>> {
    await delay(120);
    runtimeProducts = runtimeProducts.filter((p) => p.id !== id);
    return { data: true, message: 'Product removed from mock catalog.', isMock: true };
  },
};
