import { createContext, useMemo, type ReactNode } from 'react';
import { brandConfig } from '../config/brand-config';
import { siteConfig } from '../config/site-config';

interface GlobalConfigContextValue {
  brand: typeof brandConfig;
  site: typeof siteConfig;
}

export const GlobalConfigContext = createContext<GlobalConfigContextValue>({
  brand: brandConfig,
  site: siteConfig,
});

export const GlobalConfigProvider = ({ children }: { children: ReactNode }) => {
  const value = useMemo(() => ({ brand: brandConfig, site: siteConfig }), []);
  return <GlobalConfigContext.Provider value={value}>{children}</GlobalConfigContext.Provider>;
};
