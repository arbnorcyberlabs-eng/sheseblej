import { Link } from 'react-router-dom';
import { ArrowRight, Package, Shield, Users, MapPin } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { InventoryCard } from '@/components/marketplace/InventoryCard';
import { AdBanner, NativeAdCard } from '@/components/marketplace/AdBanner';
import { mockProducts } from '@/data/mockData';
import { useLanguage } from '@/i18n/LanguageContext';

const Home = () => {
  const { t } = useLanguage();
  
  // Get featured products (first 4 available items)
  const featuredProducts = mockProducts
    .filter(p => p.status === 'available')
    .slice(0, 4);

  const categories = [
    { name: t('electronics'), key: 'Electronics', count: 234, icon: '📱' },
    { name: t('furniture'), key: 'Furniture', count: 156, icon: '🪑' },
    { name: t('clothing'), key: 'Clothing', count: 412, icon: '👕' },
    { name: t('books'), key: 'Books', count: 89, icon: '📚' },
    { name: t('sports'), key: 'Sports', count: 67, icon: '⚽' },
    { name: t('other'), key: 'Other', count: 198, icon: '📦' },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Layout>
        {/* Hero Section */}
        <section className="bg-foreground text-background py-20 md:py-32 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `repeating-linear-gradient(
                0deg,
                transparent,
                transparent 50px,
                hsl(var(--background)) 50px,
                hsl(var(--background)) 51px
              ),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 50px,
                hsl(var(--background)) 50px,
                hsl(var(--background)) 51px
              )`
            }} />
          </div>

          <div className="container mx-auto relative z-10">
            <div className="max-w-3xl">
              <div className="inline-block mb-6">
                <span className="stamp bg-primary text-primary-foreground text-sm">
                  {t('localMarketplace')}
                </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                {t('heroTitle')}{' '}
                <span className="text-primary">{t('heroTitleHighlight')}</span>
              </h1>
              
              <p className="text-lg md:text-xl text-background/70 font-mono mb-8 max-w-xl">
                {t('heroDescription')}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="safety" size="lg" asChild>
                  <Link to="/products">
                    {t('browseItems')}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="bg-transparent border-background text-background hover:bg-background hover:text-foreground" asChild>
                  <Link to="/sell">
                    {t('startSelling')}
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 right-0 w-1/3 h-32 bg-primary/20 transform skew-x-12 translate-x-1/4" />
        </section>

        {/* How It Works */}
        <section className="py-16 md:py-24 border-b-2 border-foreground">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <span className="label-tag mb-4">{t('howItWorks')}</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4">
                {t('simpleLocalSustainable')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="industrial-card p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 border-2 border-foreground flex items-center justify-center">
                  <Package className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">{t('listYourItem')}</h3>
                <p className="text-muted-foreground font-mono text-sm">
                  {t('listYourItemDesc')}
                </p>
              </div>

              <div className="industrial-card p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-secondary/10 border-2 border-foreground flex items-center justify-center">
                  <Users className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="font-bold text-xl mb-3">{t('connectLocally')}</h3>
                <p className="text-muted-foreground font-mono text-sm">
                  {t('connectLocallyDesc')}
                </p>
              </div>

              <div className="industrial-card p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-warning/10 border-2 border-foreground flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-warning" />
                </div>
                <h3 className="font-bold text-xl mb-3">{t('meetAndExchange')}</h3>
                <p className="text-muted-foreground font-mono text-sm">
                  {t('meetAndExchangeDesc')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Ad Banner - After How It Works */}
        <div className="container mx-auto py-6">
          <AdBanner variant="horizontal" placementId="home-after-how-it-works" />
        </div>

        {/* Categories */}
        <section className="py-16 md:py-24 bg-muted border-b-2 border-foreground">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
              <div>
                <span className="label-tag mb-4">{t('categories')}</span>
                <h2 className="text-3xl md:text-4xl font-bold mt-4">
                  {t('findWhatYouNeed')}
                </h2>
              </div>
              <Link to="/products" className="font-mono text-sm underline hover:text-primary transition-colors">
                {t('viewAllCategories')}
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.key}
                  to={`/products?category=${category.key}`}
                  className="industrial-card p-6 text-center hover-lift group"
                >
                  <span className="text-4xl mb-3 block">{category.icon}</span>
                  <h3 className="font-bold mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground font-mono">
                    {category.count} {t('items')}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Items */}
        <section className="py-16 md:py-24 border-b-2 border-foreground">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
              <div>
                <span className="label-tag mb-4">{t('featured')}</span>
                <h2 className="text-3xl md:text-4xl font-bold mt-4">
                  {t('freshFindsNearYou')}
                </h2>
              </div>
              <Link to="/products" className="font-mono text-sm underline hover:text-primary transition-colors">
                {t('browseAllItems')}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {featuredProducts.slice(0, 2).map((product) => (
                <InventoryCard key={product.id} product={product} />
              ))}
              
              {/* Native Ad Card - Blends with products */}
              <NativeAdCard className="hidden lg:block" placementId="home-featured-native" />
              
              {featuredProducts.slice(2, 4).map((product) => (
                <InventoryCard key={product.id} product={product} />
              ))}
            </div>
            
            {/* Mobile/Tablet inline ad */}
            <div className="mt-6 lg:hidden">
              <AdBanner variant="inline" placementId="home-featured-native" />
            </div>
          </div>
        </section>

        {/* Safety Banner */}
        <section className="py-16 md:py-24 bg-warning/10">
          <div className="container mx-auto">
            <div className="industrial-card p-8 md:p-12 border-warning bg-warning/5">
              <div className="flex flex-col md:flex-row items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-warning border-2 border-foreground flex items-center justify-center">
                    <Shield className="w-8 h-8 text-foreground" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">
                    {t('safetyFirst')}
                  </h2>
                  <p className="text-muted-foreground font-mono mb-6 max-w-2xl">
                    {t('safetyDescription')}
                  </p>
                  <a href="#" className="font-mono text-sm underline hover:text-primary transition-colors">
                    {t('readSafetyGuidelines')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ad Banner - Before CTA */}
        <div className="container mx-auto py-8 border-b-2 border-foreground">
          <AdBanner variant="inline" placementId="home-before-cta" />
        </div>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-foreground text-background">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('readyToDeclutter')}
            </h2>
            <p className="text-background/70 font-mono mb-8 max-w-lg mx-auto">
              {t('ctaDescription')}
            </p>
            <Button variant="safety" size="lg" asChild>
              <Link to="/sell">
                {t('postYourFirstItem')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </section>
      </Layout>

      <Footer />
    </div>
  );
};

export default Home;
