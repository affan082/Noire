import type { Department } from '../interfaces/DepartmentInterface';

export const departmentConfig: Department[] = [
  {
    id: 'men',
    name: 'Men',
    slug: 'men',
    description: 'Structured outerwear, heavyweight essentials, and relaxed monochrome tailoring.',
    image: '/assets/banners/dept-men.jpg',
    bannerImage: '/assets/banners/dept-men.jpg',
    isActive: true,
    sortOrder: 1,
    featured: true,
  },
  {
    id: 'women',
    name: 'Women',
    slug: 'women',
    description: 'Sculpted coats, fluid wide-leg tailoring, and refined architectural dresses.',
    image: '/assets/banners/dept-women.jpg',
    bannerImage: '/assets/banners/dept-women.jpg',
    isActive: true,
    sortOrder: 2,
    featured: true,
  },
  {
    id: 'accessories',
    name: 'Accessories',
    slug: 'accessories',
    description: 'Matte leather goods, shield eyewear, minimalist timepieces, and finishing pieces.',
    image: '/assets/banners/dept-accessories.svg',
    bannerImage: '/assets/banners/dept-accessories.svg',
    isActive: true,
    sortOrder: 3,
    featured: true,
  },
];
