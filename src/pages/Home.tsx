import { Link } from 'react-router-dom';
import { ArrowRight, Package, Shield, Users, MapPin } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { InventoryCard } from '@/components/marketplace/InventoryCard';
import { mockProducts } from '@/data/mockData';

const Home = () => {
  // Get featured products (first 4 available items)
  const featuredProducts = mockProducts
    .filter(p => p.status === 'available')
    .slice(0, 4);

  const categories = [
    { name: 'Electronics', count: 234, icon: '📱' },
    { name: 'Furniture', count: 156, icon: '🪑' },
    { name: 'Clothing', count: 412, icon: '👕' },
    { name: 'Books', count: 89, icon: '📚' },
    { name: 'Sports', count: 67, icon: '⚽' },
    { name: 'Other', count: 198, icon: '📦' },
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
                  Local Marketplace
                </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                One man's trash is another man's{' '}
                <span className="text-primary">treasure</span>
              </h1>
              
              <p className="text-lg md:text-xl text-background/70 font-mono mb-8 max-w-xl">
                Buy and sell second-hand items in your local community. 
                No fees. No shipping. Just neighbors helping neighbors.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="safety" size="lg" asChild>
                  <Link to="/products">
                    Browse Items
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="bg-transparent border-background text-background hover:bg-background hover:text-foreground" asChild>
                  <Link to="/sell">
                    Start Selling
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
              <span className="label-tag mb-4">How It Works</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4">
                Simple. Local. Sustainable.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="industrial-card p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 border-2 border-foreground flex items-center justify-center">
                  <Package className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">List Your Item</h3>
                <p className="text-muted-foreground font-mono text-sm">
                  Snap a photo, set a price, and post your listing in under 2 minutes.
                </p>
              </div>

              <div className="industrial-card p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-secondary/10 border-2 border-foreground flex items-center justify-center">
                  <Users className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Connect Locally</h3>
                <p className="text-muted-foreground font-mono text-sm">
                  Buyers in your area see your listing and reach out directly.
                </p>
              </div>

              <div className="industrial-card p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-warning/10 border-2 border-foreground flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-warning" />
                </div>
                <h3 className="font-bold text-xl mb-3">Meet & Exchange</h3>
                <p className="text-muted-foreground font-mono text-sm">
                  Arrange a safe meetup, inspect the item, and complete the sale.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 md:py-24 bg-muted border-b-2 border-foreground">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
              <div>
                <span className="label-tag mb-4">Categories</span>
                <h2 className="text-3xl md:text-4xl font-bold mt-4">
                  Find What You Need
                </h2>
              </div>
              <Link to="/products" className="font-mono text-sm underline hover:text-primary transition-colors">
                View All Categories →
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  to={`/products?category=${category.name}`}
                  className="industrial-card p-6 text-center hover-lift group"
                >
                  <span className="text-4xl mb-3 block">{category.icon}</span>
                  <h3 className="font-bold mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground font-mono">
                    {category.count} items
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
                <span className="label-tag mb-4">Featured</span>
                <h2 className="text-3xl md:text-4xl font-bold mt-4">
                  Fresh Finds Near You
                </h2>
              </div>
              <Link to="/products" className="font-mono text-sm underline hover:text-primary transition-colors">
                Browse All Items →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <InventoryCard key={product.id} product={product} />
              ))}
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
                    Safety First
                  </h2>
                  <p className="text-muted-foreground font-mono mb-6 max-w-2xl">
                    We don't handle payments or shipping. All transactions are arranged 
                    directly between buyers and sellers. Meet in public places, inspect 
                    items before paying, and trust your instincts.
                  </p>
                  <a href="#" className="font-mono text-sm underline hover:text-primary transition-colors">
                    Read our Safety Guidelines →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-foreground text-background">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to declutter?
            </h2>
            <p className="text-background/70 font-mono mb-8 max-w-lg mx-auto">
              Turn your unused items into cash. It's free to list and there are no selling fees.
            </p>
            <Button variant="safety" size="lg" asChild>
              <Link to="/sell">
                Post Your First Item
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
