import { useEffect } from 'react';
import { brandConfig } from '../config/brand-config';

export const useDocumentTitle = (title: string) => {
  useEffect(() => {
    document.title = title ? `${title} | ${brandConfig.name}` : `${brandConfig.name} — Premium Minimalist Clothing`;
  }, [title]);
};
