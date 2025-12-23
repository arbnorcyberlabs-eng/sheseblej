import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useAds, AdPlacement } from '@/contexts/AdsContext';
import { useLanguage } from '@/i18n/LanguageContext';
import { 
  Megaphone, 
  Eye, 
  EyeOff, 
  MousePointerClick, 
  BarChart3,
  Crown,
  Gift,
  Settings,
  TrendingUp,
  MapPin,
} from 'lucide-react';

const AdsManager = () => {
  const { t } = useLanguage();
  const {
    adsEnabled,
    setAdsEnabled,
    placements,
    togglePlacement,
    isPremiumUser,
    setIsPremiumUser,
    isPromotionalPeriod,
    setIsPromotionalPeriod,
  } = useAds();

  // Calculate totals
  const totalImpressions = placements.reduce((sum, p) => sum + p.impressions, 0);
  const totalClicks = placements.reduce((sum, p) => sum + p.clicks, 0);
  const avgCTR = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : '0.00';
  const activePlacements = placements.filter(p => p.isEnabled).length;

  return (
    <Layout>
      <div className="container mx-auto py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-primary/10 border-2 border-foreground flex items-center justify-center">
              <Megaphone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{t('adsManager')}</h1>
              <p className="text-sm text-muted-foreground font-mono">{t('adsManagerDesc')}</p>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Eye className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs font-mono uppercase text-muted-foreground">{t('impressions')}</span>
            </div>
            <p className="text-2xl font-bold font-mono">{totalImpressions.toLocaleString()}</p>
          </div>
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <MousePointerClick className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs font-mono uppercase text-muted-foreground">{t('clicks')}</span>
            </div>
            <p className="text-2xl font-bold font-mono">{totalClicks.toLocaleString()}</p>
          </div>
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs font-mono uppercase text-muted-foreground">{t('ctr')}</span>
            </div>
            <p className="text-2xl font-bold font-mono">{avgCTR}%</p>
          </div>
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs font-mono uppercase text-muted-foreground">{t('activePlacements')}</span>
            </div>
            <p className="text-2xl font-bold font-mono">{activePlacements}/{placements.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Global Settings */}
          <div className="lg:col-span-1 space-y-4">
            <div className="industrial-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="w-5 h-5" />
                <h2 className="font-bold text-lg">{t('globalSettings')}</h2>
              </div>

              <div className="space-y-6">
                {/* Master Toggle */}
                <div className="flex items-center justify-between p-4 bg-muted border-2 border-foreground">
                  <div className="flex items-center gap-3">
                    {adsEnabled ? (
                      <Eye className="w-5 h-5 text-secondary" />
                    ) : (
                      <EyeOff className="w-5 h-5 text-muted-foreground" />
                    )}
                    <div>
                      <Label className="font-bold">{t('showAds')}</Label>
                      <p className="text-xs text-muted-foreground font-mono">{t('masterToggleDesc')}</p>
                    </div>
                  </div>
                  <Switch
                    checked={adsEnabled || isPremiumUser || isPromotionalPeriod ? false : false}
                    onCheckedChange={setAdsEnabled}
                    disabled={isPremiumUser || isPromotionalPeriod}
                  />
                </div>

                {/* Premium User Toggle */}
                <div className="flex items-center justify-between p-4 bg-warning/10 border-2 border-foreground">
                  <div className="flex items-center gap-3">
                    <Crown className="w-5 h-5 text-warning" />
                    <div>
                      <Label className="font-bold">{t('premiumUserMode')}</Label>
                      <p className="text-xs text-muted-foreground font-mono">{t('premiumUserDesc')}</p>
                    </div>
                  </div>
                  <Switch
                    checked={isPremiumUser}
                    onCheckedChange={setIsPremiumUser}
                  />
                </div>

                {/* Promotional Period */}
                <div className="flex items-center justify-between p-4 bg-primary/10 border-2 border-foreground">
                  <div className="flex items-center gap-3">
                    <Gift className="w-5 h-5 text-primary" />
                    <div>
                      <Label className="font-bold">{t('promotionalPeriod')}</Label>
                      <p className="text-xs text-muted-foreground font-mono">{t('promotionalDesc')}</p>
                    </div>
                  </div>
                  <Switch
                    checked={isPromotionalPeriod}
                    onCheckedChange={setIsPromotionalPeriod}
                  />
                </div>

                {/* Status Banner */}
                {(isPremiumUser || isPromotionalPeriod || !adsEnabled) && (
                  <div className="p-3 bg-secondary/20 border-2 border-secondary text-center">
                    <p className="text-sm font-mono font-bold text-secondary">
                      {isPremiumUser ? t('adsHiddenPremium') : isPromotionalPeriod ? t('adsHiddenPromo') : t('adsDisabled')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Ad Placements */}
          <div className="lg:col-span-2">
            <div className="industrial-card overflow-hidden">
              <div className="p-4 bg-muted border-b-2 border-foreground flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <h2 className="font-bold text-lg">{t('adPlacements')}</h2>
              </div>

              <table className="w-full">
                <thead>
                  <tr className="bg-muted/50 border-b-2 border-foreground">
                    <th className="text-left p-3 font-mono text-xs uppercase tracking-wider">{t('placement')}</th>
                    <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden sm:table-cell">{t('location')}</th>
                    <th className="text-right p-3 font-mono text-xs uppercase tracking-wider hidden md:table-cell">{t('impressions')}</th>
                    <th className="text-right p-3 font-mono text-xs uppercase tracking-wider hidden md:table-cell">{t('clicks')}</th>
                    <th className="text-right p-3 font-mono text-xs uppercase tracking-wider">{t('status')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-foreground">
                  {placements.map((placement) => (
                    <tr key={placement.id} className={`hover:bg-muted/50 ${!placement.isEnabled ? 'opacity-50' : ''}`}>
                      <td className="p-3">
                        <div className="font-medium">{placement.name}</div>
                        <div className="text-xs text-muted-foreground font-mono sm:hidden">{placement.location}</div>
                      </td>
                      <td className="p-3 hidden sm:table-cell">
                        <span className="label-tag text-[10px]">{placement.location}</span>
                      </td>
                      <td className="p-3 text-right font-mono hidden md:table-cell">
                        {placement.impressions.toLocaleString()}
                      </td>
                      <td className="p-3 text-right font-mono hidden md:table-cell">
                        {placement.clicks.toLocaleString()}
                      </td>
                      <td className="p-3 text-right">
                        <Switch
                          checked={placement.isEnabled}
                          onCheckedChange={() => togglePlacement(placement.id)}
                          disabled={isPremiumUser || isPromotionalPeriod || !adsEnabled}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-3 mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => placements.forEach(p => !p.isEnabled && togglePlacement(p.id))}
                disabled={isPremiumUser || isPromotionalPeriod}
              >
                <Eye className="w-4 h-4 mr-2" />
                {t('enableAll')}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => placements.forEach(p => p.isEnabled && togglePlacement(p.id))}
                disabled={isPremiumUser || isPromotionalPeriod}
              >
                <EyeOff className="w-4 h-4 mr-2" />
                {t('disableAll')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdsManager;
