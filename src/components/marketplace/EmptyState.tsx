import { PackageX, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  title?: string;
  message?: string;
  showCTA?: boolean;
}

export const EmptyState = ({ 
  title = "Nothing here... yet",
  message = "No items match your search. Try adjusting your filters or be the first to list something!",
  showCTA = true 
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-24 h-24 bg-muted border-2 border-foreground flex items-center justify-center mb-6">
        <PackageX className="w-12 h-12 text-muted-foreground" />
      </div>
      <h3 className="font-bold text-xl mb-2">{title}</h3>
      <p className="text-muted-foreground max-w-md mb-6">{message}</p>
      {showCTA && (
        <Button variant="safety" asChild>
          <Link to="/sell">
            <Plus className="w-4 h-4" />
            Post an Item
          </Link>
        </Button>
      )}
    </div>
  );
};
