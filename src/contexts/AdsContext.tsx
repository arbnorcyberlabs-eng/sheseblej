import { createContext, useContext, useState, ReactNode } from 'react';

export interface AdPlacement {
  id: string;
  name: string;
  location: string;
  isEnabled: boolean;
  impressions: number;
  clicks: number;
}

interface AdsContextType {
  adsEnabled: boolean;
  setAdsEnabled: (enabled: boolean) => void;
  placements: AdPlacement[];
  togglePlacement: (id: string) => void;
  isPremiumUser: boolean;
  setIsPremiumUser: (premium: boolean) => void;
  isPromotionalPeriod: boolean;
  setIsPromotionalPeriod: (promotional: boolean) => void;
}

const defaultPlacements: AdPlacement[] = [
  { id: 'home-after-how-it-works', name: 'Home - After How It Works', location: 'Homepage', isEnabled: true, impressions: 12450, clicks: 342 },
  { id: 'home-featured-native', name: 'Home - Native Ad Card', location: 'Homepage Featured', isEnabled: true, impressions: 8920, clicks: 567 },
  { id: 'home-before-cta', name: 'Home - Before CTA', location: 'Homepage', isEnabled: true, impressions: 6780, clicks: 189 },
  { id: 'products-inline', name: 'Products - Between Rows', location: 'Products Page', isEnabled: true, impressions: 15670, clicks: 423 },
  { id: 'products-sidebar', name: 'Products - Sidebar', location: 'Products Page', isEnabled: true, impressions: 9340, clicks: 156 },
];

const AdsContext = createContext<AdsContextType | undefined>(undefined);

export const AdsProvider = ({ children }: { children: ReactNode }) => {
  const [adsEnabled, setAdsEnabled] = useState(true);
  const [placements, setPlacements] = useState<AdPlacement[]>(defaultPlacements);
  const [isPremiumUser, setIsPremiumUser] = useState(false);
  const [isPromotionalPeriod, setIsPromotionalPeriod] = useState(false);

  const togglePlacement = (id: string) => {
    setPlacements(prev =>
      prev.map(p => (p.id === id ? { ...p, isEnabled: !p.isEnabled } : p))
    );
  };

  // Ads are hidden for premium users or during promotional periods (if global toggle is off)
  const effectiveAdsEnabled = adsEnabled && !isPremiumUser && !isPromotionalPeriod;

  return (
    <AdsContext.Provider
      value={{
        adsEnabled: effectiveAdsEnabled,
        setAdsEnabled,
        placements,
        togglePlacement,
        isPremiumUser,
        setIsPremiumUser,
        isPromotionalPeriod,
        setIsPromotionalPeriod,
      }}
    >
      {children}
    </AdsContext.Provider>
  );
};

export const useAds = () => {
  const context = useContext(AdsContext);
  if (!context) {
    throw new Error('useAds must be used within an AdsProvider');
  }
  return context;
};
