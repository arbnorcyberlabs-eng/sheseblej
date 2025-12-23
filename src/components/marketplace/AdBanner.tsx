import { ExternalLink } from 'lucide-react';
import { useAds } from '@/contexts/AdsContext';

interface AdBannerProps {
  variant?: 'horizontal' | 'vertical' | 'inline';
  placementId?: string;
  className?: string;
}

export const AdBanner = ({ variant = 'horizontal', placementId, className = '' }: AdBannerProps) => {
  const { adsEnabled, placements } = useAds();
  
  // Check if this specific placement is enabled
  const placement = placementId ? placements.find(p => p.id === placementId) : null;
  const isPlacementEnabled = placement ? placement.isEnabled : true;
  
  // Don't render if ads are disabled globally or this placement is disabled
  if (!adsEnabled || !isPlacementEnabled) {
    return null;
  }
  if (variant === 'vertical') {
    return (
      <div className={`industrial-card p-4 bg-muted/50 border-dashed ${className}`}>
        <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center">
          <div className="w-12 h-12 bg-foreground/10 border-2 border-foreground/30 flex items-center justify-center mb-4">
            <ExternalLink className="w-5 h-5 text-muted-foreground" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">
            Advertisement
          </span>
          <div className="w-full aspect-[1/2] bg-gradient-to-b from-foreground/5 to-foreground/10 border-2 border-dashed border-foreground/20 flex items-center justify-center">
            <span className="font-mono text-xs text-muted-foreground/60">300×600</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <div className={`industrial-card p-4 bg-muted/30 border-dashed ${className}`}>
        <div className="flex items-center justify-center gap-4 py-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground shrink-0">
            Sponsored
          </span>
          <div className="flex-1 h-[90px] bg-gradient-to-r from-foreground/5 via-foreground/10 to-foreground/5 border-2 border-dashed border-foreground/20 flex items-center justify-center">
            <span className="font-mono text-xs text-muted-foreground/60">728×90</span>
          </div>
        </div>
      </div>
    );
  }

  // Horizontal (default)
  return (
    <div className={`industrial-card p-6 bg-muted/30 border-dashed ${className}`}>
      <div className="flex flex-col items-center justify-center text-center">
        <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">
          Advertisement
        </span>
        <div className="w-full max-w-4xl h-[120px] md:h-[90px] bg-gradient-to-r from-foreground/5 via-primary/5 to-foreground/5 border-2 border-dashed border-foreground/20 flex items-center justify-center relative overflow-hidden">
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-foreground/30" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-foreground/30" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-foreground/30" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-foreground/30" />
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-foreground/10 border border-foreground/20 flex items-center justify-center">
              <ExternalLink className="w-4 h-4 text-muted-foreground/50" />
            </div>
            <span className="font-mono text-sm text-muted-foreground/60">Your Ad Here</span>
          </div>
        </div>
        <span className="text-[9px] font-mono text-muted-foreground/50 mt-2">
          Leaderboard 728×90
        </span>
      </div>
    </div>
  );
};

// Native ad component that blends with product cards
export const NativeAdCard = ({ className = '', placementId }: { className?: string; placementId?: string }) => {
  const { adsEnabled, placements } = useAds();
  
  const placement = placementId ? placements.find(p => p.id === placementId) : null;
  const isPlacementEnabled = placement ? placement.isEnabled : true;
  
  if (!adsEnabled || !isPlacementEnabled) {
    return null;
  }

  return (
    <div className={`industrial-card overflow-hidden group relative ${className}`}>
      {/* Sponsored label */}
      <div className="absolute top-2 left-2 z-10">
        <span className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 bg-background/90 border border-foreground/30 text-muted-foreground">
          Sponsored
        </span>
      </div>
      
      {/* Image placeholder */}
      <div className="aspect-square bg-gradient-to-br from-muted to-muted/50 border-b-2 border-foreground flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto bg-foreground/10 border-2 border-dashed border-foreground/30 flex items-center justify-center mb-2">
            <ExternalLink className="w-5 h-5 text-muted-foreground/50" />
          </div>
          <span className="font-mono text-xs text-muted-foreground/40">Ad Image</span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-sm mb-1 truncate text-muted-foreground">
          Promoted Listing
        </h3>
        <p className="text-xs text-muted-foreground/60 font-mono line-clamp-2">
          Advertiser content appears here
        </p>
        <div className="flex items-center justify-between mt-3">
          <span className="font-mono font-bold text-primary/60">$ --</span>
          <span className="text-[10px] text-muted-foreground/50 font-mono">
            Learn more →
          </span>
        </div>
      </div>
    </div>
  );
};
