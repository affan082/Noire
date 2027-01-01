import type { DepartmentSlug } from './CategoryInterface';

export interface Department {
  id: string;
  name: string;
  slug: DepartmentSlug;
  description: string;
  image: string;
  bannerImage: string;
  isActive: boolean;
  sortOrder: number;
  featured?: boolean;
}
