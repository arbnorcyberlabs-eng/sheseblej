import { Link } from 'react-router-dom';
import { MapPin, Clock, Flame, Sparkles } from 'lucide-react';
import { Product, Condition } from '@/types/marketplace';
import { formatDistanceToNow } from 'date-fns';

interface InventoryCardProps {
  product: Product;
}

const conditionColors: Record<Condition, string> = {
  'like-new': 'bg-signal-green text-secondary-foreground',
  'good': 'bg-background text-foreground',
  'fair': 'bg-warning-yellow text-foreground',
  'salvage': 'bg-muted text-muted-foreground',
};

const conditionLabels: Record<Condition, string> = {
  'like-new': 'LIKE NEW',
  'good': 'GOOD',
  'fair': 'FAIR',
  'salvage': 'SALVAGE',
};

export const InventoryCard = ({ product }: InventoryCardProps) => {
  const isNew = Date.now() - product.createdAt.getTime() < 6 * 60 * 60 * 1000; // 6 hours
  const isHot = product.tags.includes('popular') || Math.random() > 0.7; // Mock "hot" status
  const isSold = product.status === 'sold';

  return (
    <Link
      to={`/product/${product.id}`}
      className="group block"
    >
      <article className="industrial-card overflow-hidden transition-all duration-150 hover:-translate-y-1 hover:shadow-industrial-lg">
        {/* Image Container */}
        <div className="relative aspect-square bg-muted overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.title}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${isSold ? 'grayscale opacity-60' : ''}`}
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {isNew && !isSold && (
              <span className="stamp bg-signal-green text-secondary-foreground text-xs border-2 border-foreground">
                <Sparkles className="w-3 h-3 inline mr-1" />
                NEW
              </span>
            )}
            {isHot && !isSold && !isNew && (
              <span className="stamp bg-primary text-primary-foreground text-xs border-2 border-foreground">
                <Flame className="w-3 h-3 inline mr-1" />
                HOT
              </span>
            )}
          </div>

          {/* Condition Badge */}
          <div className="absolute top-2 right-2">
            <span className={`label-tag text-[10px] ${conditionColors[product.condition]}`}>
              {conditionLabels[product.condition]}
            </span>
          </div>

          {/* Sold Overlay */}
          {isSold && (
            <div className="absolute inset-0 flex items-center justify-center bg-foreground/20">
              <span className="stamp bg-foreground text-background text-2xl border-4 border-background animate-stamp px-6 py-2">
                SOLD
              </span>
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="p-3 bg-card border-t-2 border-foreground">
          {/* Title */}
          <h3 className="font-bold text-sm truncate mb-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>

          {/* Price & Location */}
          <div className="flex items-center justify-between gap-2">
            <span className={`font-mono font-bold text-lg ${isSold ? 'line-through text-muted-foreground' : ''}`}>
              ${product.price}
            </span>
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <MapPin className="w-3 h-3" />
              <span className="truncate max-w-[80px]">{product.location.split(',')[0]}</span>
            </div>
          </div>

          {/* Posted Time */}
          <div className="flex items-center gap-1 text-muted-foreground text-xs mt-2">
            <Clock className="w-3 h-3" />
            <span className="font-mono">
              {formatDistanceToNow(product.createdAt, { addSuffix: true })}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};
