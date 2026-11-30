import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { MarqueeNewsItem, NavMenuItem, PortalConfigResponse } from '../../shared/types.ts';
import { portalApi } from '../services/api.ts';

interface PortalContextValue {
  menuItems: NavMenuItem[];
  activeMenuItems: NavMenuItem[];
  newsItems: MarqueeNewsItem[];
  activeNewsItems: MarqueeNewsItem[];
  loading: boolean;
  refreshPortal: () => Promise<void>;
  applyConfig: (cfg: PortalConfigResponse) => void;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

export function PortalProvider({ children }: { children: ReactNode }) {
  const [menuItems, setMenuItems] = useState<NavMenuItem[]>([]);
  const [newsItems, setNewsItems] = useState<MarqueeNewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  const applyConfig = useCallback((cfg: PortalConfigResponse) => {
    setMenuItems([...cfg.menuItems].sort((a, b) => a.order - b.order));
    setNewsItems(cfg.newsItems);
  }, []);

  const refreshPortal = useCallback(async () => {
    try {
      const cfg = await portalApi.getConfig();
      applyConfig(cfg);
    } catch {
      // Keep current state on transient failure
    } finally {
      setLoading(false);
    }
  }, [applyConfig]);

  useEffect(() => {
    refreshPortal();
  }, [refreshPortal]);

  const activeMenuItems = menuItems.filter((m) => m.isActive);
  const activeNewsItems = newsItems.filter((n) => n.isActive);

  return (
    <PortalContext.Provider
      value={{
        menuItems,
        activeMenuItems,
        newsItems,
        activeNewsItems,
        loading,
        refreshPortal,
        applyConfig,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used inside PortalProvider.');
  }
  return ctx;
}
