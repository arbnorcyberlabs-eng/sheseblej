import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Footer } from '@/components/layout/Footer';
import { HeroMarquee } from '@/components/marketplace/HeroMarquee';
import { InventoryCard } from '@/components/marketplace/InventoryCard';
import { FiltersSidebar } from '@/components/marketplace/FiltersSidebar';
import { MobileFiltersDialog } from '@/components/marketplace/MobileFiltersDialog';
import { EmptyState } from '@/components/marketplace/EmptyState';
import { AdBanner } from '@/components/marketplace/AdBanner';
import { mockProducts } from '@/data/mockData';
import { FilterParams } from '@/types/marketplace';
import { useLanguage } from '@/i18n/LanguageContext';

const Products = () => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || '';
  
  const [filters, setFilters] = useState<FilterParams>({
    query: query,
    category: categoryParam || undefined,
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let products = [...mockProducts];

    // Text search
    if (filters.query) {
      const searchLower = filters.query.toLowerCase();
      products = products.filter(p =>
        p.title.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.tags.some(t => t.toLowerCase().includes(searchLower))
      );
    }

    // Category filter
    if (filters.category) {
      products = products.filter(p => p.category === filters.category);
    }

    // Condition filter
    if (filters.conditions && filters.conditions.length > 0) {
      products = products.filter(p => filters.conditions!.includes(p.condition));
    }

    // Price range
    if (filters.minPrice !== undefined) {
      products = products.filter(p => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      products = products.filter(p => p.price <= filters.maxPrice!);
    }

    // Sort
    switch (filters.sortBy) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        products.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }

    return products;
  }, [filters]);

  const handleFilterChange = (newFilters: FilterParams) => {
    setFilters({ ...newFilters, query: filters.query });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Layout>
        {/* Hero Marquee */}
        <HeroMarquee />

        <div className="container mx-auto py-6 flex-1">
          {/* Mobile Filter Button */}
          <div className="md:hidden mb-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground font-mono">
              {filteredProducts.length} {filteredProducts.length !== 1 ? t('items') : t('item')}
            </p>
            <MobileFiltersDialog
              filters={filters}
              onFilterChange={handleFilterChange}
              open={mobileFiltersOpen}
              onOpenChange={setMobileFiltersOpen}
            />
          </div>

          <div className="flex gap-6">
            {/* Desktop Sidebar */}
            <div className="hidden md:block w-64 flex-shrink-0">
              <div className="sticky top-24">
                <FiltersSidebar
                  filters={filters}
                  onFilterChange={handleFilterChange}
                />
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Results Header */}
              <div className="hidden md:flex items-center justify-between mb-4 pb-3 border-b-2 border-foreground">
                <p className="text-sm text-muted-foreground font-mono">
                  {filteredProducts.length} {t('itemsFound')}
                </p>
                {query && (
                  <p className="text-sm font-mono">
                    {t('resultsFor')}: <span className="font-bold">"{query}"</span>
                  </p>
                )}
              </div>

              {/* Products Grid with Inline Ad */}
              {filteredProducts.length > 0 ? (
                <>
                  {/* First row of products (first 4) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredProducts.slice(0, 4).map((product) => (
                      <InventoryCard key={product.id} product={product} />
                    ))}
                  </div>

                  {/* Inline Ad after first row */}
                  {filteredProducts.length > 4 && (
                    <div className="my-6">
                      <AdBanner variant="inline" placementId="products-inline" />
                    </div>
                  )}

                  {/* Remaining products */}
                  {filteredProducts.length > 4 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {filteredProducts.slice(4).map((product) => (
                        <InventoryCard key={product.id} product={product} />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <EmptyState />
              )}

              {/* Load More (Placeholder) */}
              {filteredProducts.length > 0 && filteredProducts.length >= 8 && (
                <div className="mt-8 text-center">
                  <button className="font-mono text-sm text-muted-foreground hover:text-foreground underline">
                    {t('loadMore')}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Layout>

      <Footer />
    </div>
  );
};

export default Products;
