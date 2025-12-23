import * as Dialog from '@radix-ui/react-dialog';
import { SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FiltersSidebar } from './FiltersSidebar';
import { FilterParams } from '@/types/marketplace';

interface MobileFiltersDialogProps {
  filters: FilterParams;
  onFilterChange: (filters: FilterParams) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const MobileFiltersDialog = ({ filters, onFilterChange, open, onOpenChange }: MobileFiltersDialogProps) => {
  const activeFilterCount = [
    filters.category,
    filters.conditions?.length,
    filters.minPrice,
    filters.maxPrice,
    filters.radius,
  ].filter(Boolean).length;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <Button variant="outline" size="sm" className="relative">
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-mono flex items-center justify-center border border-foreground">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-foreground/50 z-50" />
        <Dialog.Content className="fixed right-0 top-0 h-full w-full max-w-sm bg-background z-50 overflow-y-auto animate-in slide-in-from-right duration-300">
          <Dialog.Title className="sr-only">Filters</Dialog.Title>
          <Dialog.Description className="sr-only">
            Filter marketplace listings by category, condition, price, and location
          </Dialog.Description>
          <FiltersSidebar
            filters={filters}
            onFilterChange={onFilterChange}
            onClose={() => onOpenChange(false)}
            isMobile
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
