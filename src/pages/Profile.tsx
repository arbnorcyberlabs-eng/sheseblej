import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { InventoryCard } from '@/components/marketplace/InventoryCard';
import { mockUsers, getProductsBySeller } from '@/data/mockData';
import { format } from 'date-fns';
import { 
  User, 
  MapPin, 
  ThumbsUp, 
  Calendar, 
  Edit, 
  Trash2, 
  CheckCircle,
  Plus,
  Package
} from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { toast } from 'sonner';
import { Product } from '@/types/marketplace';

const Profile = () => {
  // Mock: assume we're viewing our own profile (user-1)
  const currentUser = mockUsers[0];
  const isOwner = true; // In a real app, compare with logged-in user
  
  const [userProducts, setUserProducts] = useState<Product[]>(
    getProductsBySeller(currentUser.id)
  );
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);

  const activeListings = userProducts.filter(p => p.status === 'available' || p.status === 'pending');
  const soldListings = userProducts.filter(p => p.status === 'sold');

  const handleMarkAsSold = (productId: string) => {
    setUserProducts(prev =>
      prev.map(p =>
        p.id === productId ? { ...p, status: 'sold' as const } : p
      )
    );
    toast.success('Item marked as sold!');
  };

  const handleDelete = () => {
    if (productToDelete) {
      setUserProducts(prev => prev.filter(p => p.id !== productToDelete));
      toast.success('Listing deleted');
      setProductToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  const openDeleteDialog = (productId: string) => {
    setProductToDelete(productId);
    setDeleteDialogOpen(true);
  };

  return (
    <Layout>
      <div className="container mx-auto py-8">
        {/* Profile Header */}
        <div className="industrial-card p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div className="w-20 h-20 bg-muted border-2 border-foreground flex items-center justify-center overflow-hidden flex-shrink-0">
              {currentUser.avatar ? (
                <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
              ) : (
                <User className="w-10 h-10 text-muted-foreground" />
              )}
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-2">{currentUser.name}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {currentUser.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Member since {format(currentUser.joinedDate, 'MMMM yyyy')}
                </span>
                <span className="flex items-center gap-1">
                  <ThumbsUp className="w-4 h-4" />
                  {currentUser.reputationScore} positive reviews
                </span>
              </div>
            </div>

            {/* Actions */}
            {isOwner && (
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4" />
                Edit Profile
              </Button>
            )}
          </div>

          {/* Stats Summary (Owner Only) */}
          {isOwner && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t-2 border-foreground">
              <div className="text-center p-3 bg-muted border-2 border-foreground">
                <p className="font-mono text-2xl font-bold">{activeListings.length}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Active</p>
              </div>
              <div className="text-center p-3 bg-muted border-2 border-foreground">
                <p className="font-mono text-2xl font-bold">{soldListings.length}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Sold</p>
              </div>
              <div className="text-center p-3 bg-muted border-2 border-foreground">
                <p className="font-mono text-2xl font-bold">{userProducts.length}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Total</p>
              </div>
              <div className="text-center p-3 bg-muted border-2 border-foreground">
                <p className="font-mono text-2xl font-bold">
                  ${soldListings.reduce((sum, p) => sum + p.price, 0)}
                </p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Earned</p>
              </div>
            </div>
          )}
        </div>

        {/* Owner Dashboard */}
        {isOwner ? (
          <div className="space-y-8">
            {/* Active Listings Management */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Active Listings
                </h2>
                <Button variant="safety" size="sm" asChild>
                  <Link to="/sell">
                    <Plus className="w-4 h-4" />
                    New Listing
                  </Link>
                </Button>
              </div>

              {activeListings.length > 0 ? (
                <div className="industrial-card overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted border-b-2 border-foreground">
                        <th className="text-left p-3 font-mono text-xs uppercase tracking-wider">Item</th>
                        <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden sm:table-cell">Price</th>
                        <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden md:table-cell">Status</th>
                        <th className="text-right p-3 font-mono text-xs uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-2 divide-foreground">
                      {activeListings.map(product => (
                        <tr key={product.id} className="hover:bg-muted/50">
                          <td className="p-3">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 border-2 border-foreground overflow-hidden flex-shrink-0">
                                <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                              </div>
                              <div className="min-w-0">
                                <Link to={`/product/${product.id}`} className="font-medium hover:text-primary truncate block">
                                  {product.title}
                                </Link>
                                <p className="text-xs text-muted-foreground sm:hidden font-mono">${product.price}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-3 font-mono font-bold hidden sm:table-cell">${product.price}</td>
                          <td className="p-3 hidden md:table-cell">
                            <span className="label-tag">{product.status.toUpperCase()}</span>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="signal"
                                size="sm"
                                onClick={() => handleMarkAsSold(product.id)}
                              >
                                <CheckCircle className="w-4 h-4" />
                                <span className="hidden sm:inline">Sold</span>
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => openDeleteDialog(product.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="industrial-card p-8 text-center">
                  <Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">No active listings</p>
                  <Button variant="safety" asChild>
                    <Link to="/sell">
                      <Plus className="w-4 h-4" />
                      Post Your First Item
                    </Link>
                  </Button>
                </div>
              )}
            </section>

            {/* Sold Items */}
            {soldListings.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4 text-muted-foreground">Sold Items</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {soldListings.map(product => (
                    <InventoryCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          /* Public View */
          <section>
            <h2 className="text-xl font-bold mb-4">Listings by {currentUser.name}</h2>
            {activeListings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {activeListings.map(product => (
                  <InventoryCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="industrial-card p-8 text-center">
                <p className="text-muted-foreground">This user has no items for sale right now.</p>
              </div>
            )}
          </section>
        )}

        {/* Delete Confirmation Dialog */}
        <Dialog.Root open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-foreground/50 z-50" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background border-2 border-foreground p-6 z-50 w-full max-w-md shadow-industrial-lg">
              <Dialog.Title className="text-xl font-bold mb-2">Delete Listing</Dialog.Title>
              <Dialog.Description className="text-muted-foreground mb-6">
                Are you sure you want to delete this listing? This action cannot be undone.
              </Dialog.Description>
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={handleDelete}>
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </Layout>
  );
};

export default Profile;
