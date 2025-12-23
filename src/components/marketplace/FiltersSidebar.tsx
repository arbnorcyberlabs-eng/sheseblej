import { useState } from 'react';
import { ChevronDown, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CATEGORIES, FilterParams, Condition } from '@/types/marketplace';
import { useLanguage } from '@/i18n/LanguageContext';

interface FiltersSidebarProps {
  filters: FilterParams;
  onFilterChange: (filters: FilterParams) => void;
  onClose?: () => void;
  isMobile?: boolean;
}

export const FiltersSidebar = ({ filters, onFilterChange, onClose, isMobile }: FiltersSidebarProps) => {
  const { t } = useLanguage();
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleCategorySelect = (categoryId: string) => {
    onFilterChange({ ...filters, category: categoryId === filters.category ? undefined : categoryId });
  };

  const handleConditionToggle = (condition: Condition) => {
    const current = filters.conditions || [];
    const updated = current.includes(condition)
      ? current.filter(c => c !== condition)
      : [...current, condition];
    onFilterChange({ ...filters, conditions: updated.length > 0 ? updated : undefined });
  };

  const handlePriceChange = (field: 'minPrice' | 'maxPrice', value: string) => {
    const numValue = value === '' ? undefined : Number(value);
    onFilterChange({ ...filters, [field]: numValue });
  };

  const handleRadiusChange = (value: number) => {
    onFilterChange({ ...filters, radius: value === -1 ? undefined : value });
  };

  const handleSortChange = (value: FilterParams['sortBy']) => {
    onFilterChange({ ...filters, sortBy: value });
  };

  const clearFilters = () => {
    onFilterChange({});
  };

  const hasActiveFilters = filters.category || filters.conditions?.length || filters.minPrice || filters.maxPrice || filters.radius;

  // Get translated category name
  const getCategoryName = (categoryId: string) => {
    const categoryMap: Record<string, string> = {
      electronics: t('electronics'),
      furniture: t('furniture'),
      clothing: t('clothing'),
      books: t('books'),
      sports: t('sports'),
      other: t('other'),
      vehicles: 'Vehicles',
      home: 'Home & Garden',
    };
    return categoryMap[categoryId] || categoryId;
  };

  // Translated conditions
  const translatedConditions = [
    { value: 'like-new' as Condition, label: t('likeNew'), description: t('likeNewDesc') },
    { value: 'good' as Condition, label: t('good'), description: t('goodDesc') },
    { value: 'fair' as Condition, label: t('fair'), description: t('fairDesc') },
    { value: 'salvage' as Condition, label: t('salvage'), description: t('salvageDesc') },
  ];

  // Translated radius options
  const translatedRadiusOptions = [
    { value: 5, label: t('within5km') },
    { value: 10, label: t('within10km') },
    { value: 25, label: t('within25km') },
    { value: 50, label: t('within50km') },
    { value: 100, label: t('within100km') },
    { value: -1, label: t('anywhere') },
  ];

  return (
    <aside className={`bg-card border-2 border-foreground p-4 ${isMobile ? 'h-full' : ''}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-foreground">
        <h2 className="font-bold uppercase tracking-wider text-sm">{t('filters')}</h2>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs font-mono text-muted-foreground hover:text-foreground underline"
            >
              {t('clearAll')}
            </button>
          )}
          {isMobile && onClose && (
            <button onClick={onClose} className="p-1 hover:bg-muted">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {/* Categories */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">{t('category')}</h3>
          <ul className="space-y-1">
            {CATEGORIES.map((category) => (
              <li key={category.id}>
                <div className="flex items-center">
                  <button
                    onClick={() => handleCategorySelect(category.id)}
                    className={`flex-1 text-left px-2 py-1.5 text-sm font-medium transition-colors ${
                      filters.category === category.id
                        ? 'bg-foreground text-background'
                        : 'hover:bg-muted'
                    }`}
                  >
                    {getCategoryName(category.id)}
                  </button>
                  {category.subcategories.length > 0 && (
                    <button
                      onClick={() => toggleCategory(category.id)}
                      className="p-1.5 hover:bg-muted"
                    >
                      {expandedCategories.includes(category.id) ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
                {expandedCategories.includes(category.id) && category.subcategories.length > 0 && (
                  <ul className="pl-4 border-l-2 border-muted ml-2 mt-1 space-y-1">
                    {category.subcategories.map((sub) => (
                      <li key={sub}>
                        <button className="w-full text-left px-2 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-muted">
                          {sub}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Divider */}
        <div className="divider-line" />

        {/* Condition */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">{t('condition')}</h3>
          <div className="space-y-2">
            {translatedConditions.map((condition) => (
              <label key={condition.value} className="flex items-start gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.conditions?.includes(condition.value) || false}
                  onChange={() => handleConditionToggle(condition.value)}
                  className="mt-1 w-4 h-4 border-2 border-foreground accent-primary"
                />
                <div>
                  <span className="text-sm font-medium group-hover:text-primary transition-colors">
                    {condition.label}
                  </span>
                  <p className="text-xs text-muted-foreground">{condition.description}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="divider-line" />

        {/* Price Range */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">{t('priceRange')}</h3>
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <label className="text-xs text-muted-foreground mb-1 block">{t('min')}</label>
              <div className="relative">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-sm text-muted-foreground">$</span>
                <input
                  type="number"
                  placeholder="0"
                  value={filters.minPrice || ''}
                  onChange={(e) => handlePriceChange('minPrice', e.target.value)}
                  className="w-full pl-6 pr-2 py-2 border-2 border-foreground font-mono text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            <span className="text-muted-foreground mt-5">—</span>
            <div className="flex-1">
              <label className="text-xs text-muted-foreground mb-1 block">{t('max')}</label>
              <div className="relative">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-sm text-muted-foreground">$</span>
                <input
                  type="number"
                  placeholder="Any"
                  value={filters.maxPrice || ''}
                  onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
                  className="w-full pl-6 pr-2 py-2 border-2 border-foreground font-mono text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-line" />

        {/* Location Radius */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">{t('distance')}</h3>
          <select
            value={filters.radius || -1}
            onChange={(e) => handleRadiusChange(Number(e.target.value))}
            className="w-full px-3 py-2 border-2 border-foreground font-mono text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {translatedRadiusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Divider */}
        <div className="divider-line" />

        {/* Sort */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">{t('sortBy')}</h3>
          <select
            value={filters.sortBy || 'newest'}
            onChange={(e) => handleSortChange(e.target.value as FilterParams['sortBy'])}
            className="w-full px-3 py-2 border-2 border-foreground font-mono text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="newest">{t('newestFirst')}</option>
            <option value="price-asc">{t('priceLowToHigh')}</option>
            <option value="price-desc">{t('priceHighToLow')}</option>
          </select>
        </div>
      </div>

      {/* Apply Button (Mobile) */}
      {isMobile && (
        <div className="mt-6 pt-4 border-t-2 border-foreground">
          <Button variant="signal" className="w-full" onClick={onClose}>
            {t('applyFilters')}
          </Button>
        </div>
      )}
    </aside>
  );
};
