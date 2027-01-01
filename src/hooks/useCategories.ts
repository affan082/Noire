import { useEffect, useState } from 'react';
import type { Category, DepartmentSlug } from '../interfaces/CategoryInterface';
import type { Department } from '../interfaces/DepartmentInterface';
import { categoryService } from '../services/categoryService';

export const useCategories = (department?: DepartmentSlug) => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      const [deptRes, catRes] = await Promise.all([
        categoryService.getDepartments(),
        categoryService.getCategories(department),
      ]);
      if (active) {
        setDepartments(deptRes.data);
        setCategories(catRes.data);
        setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [department]);

  return { departments, categories, loading };
};
