import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { getProductById } from '@/data/mockData';
import { formatDistanceToNow, format } from 'date-fns';
import { 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Clock, 
  User, 
  ThumbsUp, 
  AlertTriangle,
  Mail,
  ArrowLeft
} from 'lucide-react';
import { Condition } from '@/types/marketplace';

const conditionLabels: Record<Condition, { label: string; color: string }> = {
  'like-new': { label: 'LIKE NEW', color: 'bg-signal-green text-secondary-foreground' },
  'good': { label: 'GOOD', color: 'bg-background text-foreground' },
  'fair': { label: 'FAIR', color: 'bg-warning-yellow text-foreground' },
  'salvage': { label: 'SALVAGE', color: 'bg-muted text-muted-foreground' },
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [contactRevealed, setContactRevealed] = useState(false);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Item Not Found</h1>
          <p className="text-muted-foreground mb-6">This listing doesn't exist or has been removed.</p>
          <Button variant="outline" asChild>
            <Link to="/">
              <ArrowLeft className="w-4 h-4" />
              Back to listings
            </Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const isSold = product.status === 'sold';
  const conditionInfo = conditionLabels[product.condition];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleRevealContact = () => {
    setContactRevealed(true);
    // In a real app, this would log an analytics event
    console.log('Contact revealed for product:', product.id);
  };

  return (
    <Layout>
      <div className="container mx-auto py-6">
        {/* Back Link */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to listings
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image Carousel */}
          <div className="relative">
            <div className="industrial-card overflow-hidden">
              <div className="relative aspect-square bg-muted">
                <img
                  src={product.images[currentImageIndex]}
                  alt={`${product.title} - Image ${currentImageIndex + 1}`}
                  className={`w-full h-full object-cover ${isSold ? 'grayscale opacity-60' : ''}`}
                />

                {/* Navigation Arrows */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-background border-2 border-foreground flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-background border-2 border-foreground flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Sold Overlay */}
                {isSold && (
                  <div className="absolute inset-0 flex items-center justify-center bg-foreground/20">
                    <span className="stamp bg-foreground text-background text-3xl border-4 border-background animate-stamp px-8 py-3">
                      SOLD
                    </span>
                  </div>
                )}
              </div>

              {/* Image Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2 p-3 border-t-2 border-foreground bg-card overflow-x-auto">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-16 h-16 flex-shrink-0 border-2 overflow-hidden ${
                        index === currentImageIndex ? 'border-primary' : 'border-foreground opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Item Details "Ticket" */}
          <div className="space-y-6">
            {/* Main Info Card */}
            <div className="industrial-card p-6">
              {/* Category & Condition */}
              <div className="flex items-center gap-3 mb-4">
                <span className="label-tag">{product.category}</span>
                <span className={`label-tag ${conditionInfo.color}`}>{conditionInfo.label}</span>
              </div>

              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-bold mb-4">{product.title}</h1>

              {/* Price */}
              <div className={`font-mono text-4xl font-bold mb-6 ${isSold ? 'line-through text-muted-foreground' : ''}`}>
                ${product.price}
              </div>

              {/* Specs Table */}
              <div className="border-2 border-foreground divide-y-2 divide-foreground mb-6">
                <div className="flex">
                  <span className="w-28 px-3 py-2 bg-muted font-mono text-xs uppercase tracking-wider">Location</span>
                  <span className="flex-1 px-3 py-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {product.location}
                  </span>
                </div>
                <div className="flex">
                  <span className="w-28 px-3 py-2 bg-muted font-mono text-xs uppercase tracking-wider">Posted</span>
                  <span className="flex-1 px-3 py-2 flex items-center gap-2 font-mono">
                    <Clock className="w-4 h-4" />
                    {formatDistanceToNow(product.createdAt, { addSuffix: true })}
                  </span>
                </div>
                <div className="flex">
                  <span className="w-28 px-3 py-2 bg-muted font-mono text-xs uppercase tracking-wider">Status</span>
                  <span className="flex-1 px-3 py-2 font-mono uppercase">
                    {product.status}
                  </span>
                </div>
              </div>

              {/* Tags */}
              {product.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-muted text-xs font-mono">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Description */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2">Description</h3>
                <p className="text-sm leading-relaxed">{product.description}</p>
              </div>
            </div>

            {/* Seller Card */}
            {product.seller && (
              <div className="industrial-card p-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">Seller</h3>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-muted border-2 border-foreground flex items-center justify-center overflow-hidden">
                    {product.seller.avatar ? (
                      <img src={product.seller.avatar} alt={product.seller.name} className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-6 h-6 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold">{product.seller.name}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {product.seller.location}
                    </p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground font-mono">
                      <span>Member since {format(product.seller.joinedDate, 'yyyy')}</span>
                      <span className="flex items-center gap-1">
                        <ThumbsUp className="w-3 h-3" />
                        {product.seller.reputationScore}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Safety Warning */}
            <div className="bg-warning-yellow/20 border-2 border-warning-yellow p-4">
              <div className="flex gap-3">
                <AlertTriangle className="w-6 h-6 text-warning-yellow flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-sm mb-1">Safety Reminder</h4>
                  <p className="text-xs text-muted-foreground">
                    This platform does not handle payments or shipping. Please meet in person and verify the item before paying. Meet in a safe, public location.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Action */}
            {!isSold ? (
              <div>
                {!contactRevealed ? (
                  <Button 
                    variant="safety" 
                    className="w-full" 
                    size="lg"
                    onClick={handleRevealContact}
                  >
                    <Mail className="w-5 h-5" />
                    Reveal Contact Info
                  </Button>
                ) : (
                  <div className="industrial-card p-4 bg-signal-green/10 border-signal-green">
                    <h4 className="font-mono text-xs uppercase tracking-wider mb-2">Seller Contact</h4>
                    <p className="font-mono text-lg font-bold">
                      {product.seller?.email || 'seller@example.com'}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Mention "{product.title}" when contacting the seller.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-4 bg-muted border-2 border-foreground">
                <p className="font-mono text-muted-foreground">This item has been sold</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;
