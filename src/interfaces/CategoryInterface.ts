export type DepartmentSlug = 'men' | 'women' | 'accessories';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string;
  department: DepartmentSlug;
  image?: string;
  bannerImage?: string;
  isActive: boolean;
  sortOrder: number;
  featured?: boolean;
}
