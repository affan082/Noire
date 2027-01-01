import { mockCategories } from '../data/mock/categories';
import { mockDepartments } from '../data/mock/departments';
import type { ApiResponse } from '../interfaces/ApiInterface';
import type { Category, DepartmentSlug } from '../interfaces/CategoryInterface';
import type { Department } from '../interfaces/DepartmentInterface';
import { delay } from './api/apiConfig';

let runtimeCategories: Category[] = [...mockCategories];

/** [PENDING] Replace mock adapter with backend Categories API */
export const categoryService = {
  async getDepartments(): Promise<ApiResponse<Department[]>> {
    await delay(60);
    return {
      data: mockDepartments.filter((d) => d.isActive).sort((a, b) => a.sortOrder - b.sortOrder),
      isMock: true,
    };
  },

  async getCategories(department?: DepartmentSlug): Promise<ApiResponse<Category[]>> {
    await delay(60);
    const active = runtimeCategories
      .filter((c) => c.isActive && (!department || c.department === department))
      .sort((a, b) => a.sortOrder - b.sortOrder);
    return { data: active, isMock: true };
  },

  async getCategoryBySlug(department: DepartmentSlug, slug: string): Promise<ApiResponse<Category | null>> {
    await delay(60);
    const found =
      runtimeCategories.find((c) => c.isActive && c.department === department && c.slug === slug) ??
      null;
    return { data: found, isMock: true };
  },

  async addMockCategory(category: Category): Promise<ApiResponse<Category>> {
    await delay(120);
    runtimeCategories = [...runtimeCategories, category];
    return { data: category, message: 'Category added to mock config.', isMock: true };
  },
};
