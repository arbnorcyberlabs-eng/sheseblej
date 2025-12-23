import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { InventoryCard } from '@/components/marketplace/InventoryCard';
import { mockUsers, getProductsBySeller } from '@/data/mockData';
import { format } from 'date-fns';
import { useLanguage } from '@/i18n/LanguageContext';
import { 
  User, 
  MapPin, 
  ThumbsUp, 
  Calendar, 
  Edit, 
  Trash2, 
  CheckCircle,
  Plus,
  Package,
  Eye,
  EyeOff,
  X,
  Save,
  ImagePlus,
  Star,
  Lock,
  UserCog,
  Camera,
} from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { toast } from 'sonner';
import { Product, Condition, ListingStatus } from '@/types/marketplace';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const Profile = () => {
  const { t } = useLanguage();
  
  // Mock: assume we're viewing our own profile (user-1)
  const currentUser = mockUsers[0];
  const isOwner = true; // In a real app, compare with logged-in user
  
  const [userProducts, setUserProducts] = useState<Product[]>(
    getProductsBySeller(currentUser.id)
  );
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editProfileDialogOpen, setEditProfileDialogOpen] = useState(false);
  const [soldDialogOpen, setSoldDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [productToMarkSold, setProductToMarkSold] = useState<string | null>(null);
  
  // User profile state (mutable for demo)
  const [userName, setUserName] = useState(currentUser.name);
  const [userAvatar, setUserAvatar] = useState(currentUser.avatar || '');
  
  // Edit profile form state
  const [profileForm, setProfileForm] = useState({
    name: '',
    avatar: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordError, setPasswordError] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Edit form state
  const [editForm, setEditForm] = useState<{
    title: string;
    description: string;
    price: number;
    category: string;
    condition: Condition;
    status: ListingStatus;
    images: string[];
  }>({
    title: '',
    description: '',
    price: 0,
    category: '',
    condition: 'good',
    status: 'available',
    images: [],
  });

  const activeListings = userProducts.filter(p => (p.status === 'available' || p.status === 'pending') && !p.isHidden);
  const hiddenListings = userProducts.filter(p => p.isHidden);
  const soldListings = userProducts.filter(p => p.status === 'sold');

  const openSoldDialog = (productId: string) => {
    setProductToMarkSold(productId);
    setSoldDialogOpen(true);
  };

  const handleMarkAsSold = () => {
    if (productToMarkSold) {
      setUserProducts(prev =>
        prev.map(p =>
          p.id === productToMarkSold ? { ...p, status: 'sold' as const } : p
        )
      );
      toast.success(t('itemMarkedAsSold'));
      setProductToMarkSold(null);
      setSoldDialogOpen(false);
    }
  };

  const handleUnmarkSold = (productId: string) => {
    setUserProducts(prev =>
      prev.map(p =>
        p.id === productId ? { ...p, status: 'available' as const } : p
      )
    );
    toast.success(t('itemUnmarkedAsSold'));
  };

  const handleToggleHide = (productId: string) => {
    const product = userProducts.find(p => p.id === productId);
    setUserProducts(prev =>
      prev.map(p =>
        p.id === productId ? { ...p, isHidden: !p.isHidden, updatedAt: new Date() } : p
      )
    );
    toast.success(product?.isHidden ? t('productUnhidden') : t('productHidden'));
  };

  const handleOpenEdit = (product: Product) => {
    setProductToEdit(product);
    setEditForm({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      condition: product.condition,
      status: product.status,
      images: [...product.images],
    });
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (productToEdit) {
      if (editForm.images.length === 0) {
        toast.error(t('atLeastOneImage'));
        return;
      }
      setUserProducts(prev =>
        prev.map(p =>
          p.id === productToEdit.id
            ? { ...p, ...editForm, updatedAt: new Date() }
            : p
        )
      );
      toast.success(t('productUpdated'));
      setEditDialogOpen(false);
      setProductToEdit(null);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      if (file.size > 10 * 1024 * 1024) {
        toast.error(t('imageTooLarge'));
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setEditForm(prev => ({
          ...prev,
          images: [...prev.images, result],
        }));
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    e.target.value = '';
  };

  const handleRemoveImage = (index: number) => {
    setEditForm(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSetMainImage = (index: number) => {
    if (index === 0) return;
    setEditForm(prev => {
      const newImages = [...prev.images];
      const [image] = newImages.splice(index, 1);
      newImages.unshift(image);
      return { ...prev, images: newImages };
    });
    toast.success(t('mainImageSet'));
  };

  // Profile editing handlers
  const handleOpenEditProfile = () => {
    setProfileForm({
      name: userName,
      avatar: userAvatar,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setPasswordError('');
    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
    setEditProfileDialogOpen(true);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error(t('avatarTooLarge'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setProfileForm(prev => ({ ...prev, avatar: result }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemoveAvatar = () => {
    setProfileForm(prev => ({ ...prev, avatar: '' }));
  };

  const handleSaveProfile = () => {
    // Validate name
    if (!profileForm.name.trim()) {
      toast.error(t('nameRequired'));
      return;
    }

    // Validate password if user is trying to change it
    if (profileForm.newPassword || profileForm.confirmPassword || profileForm.currentPassword) {
      if (!profileForm.currentPassword) {
        setPasswordError(t('currentPasswordRequired'));
        return;
      }
      if (profileForm.newPassword.length < 6) {
        setPasswordError(t('passwordTooShort'));
        return;
      }
      if (profileForm.newPassword !== profileForm.confirmPassword) {
        setPasswordError(t('passwordsDoNotMatch'));
        return;
      }
      // In a real app, verify current password with backend
      // For demo, we'll just show success
      toast.success(t('passwordChanged'));
    }

    // Update name and avatar
    setUserName(profileForm.name);
    setUserAvatar(profileForm.avatar);
    toast.success(t('profileUpdated'));
    setEditProfileDialogOpen(false);
  };

  const handleDelete = () => {
    if (productToDelete) {
      setUserProducts(prev => prev.filter(p => p.id !== productToDelete));
      toast.success(t('listingDeleted'));
      setProductToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  const openDeleteDialog = (productId: string) => {
    setProductToDelete(productId);
    setDeleteDialogOpen(true);
  };

  const renderListingRow = (product: Product, showHiddenBadge = false) => (
    <tr key={product.id} className={`hover:bg-muted/50 ${product.isHidden ? 'opacity-60' : ''}`}>
      <td className="p-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 border-2 border-foreground overflow-hidden flex-shrink-0 relative">
            <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
            {product.isHidden && (
              <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
                <EyeOff className="w-4 h-4 text-background" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Link to={`/product/${product.id}`} className="font-medium hover:text-primary truncate block">
                {product.title}
              </Link>
              {showHiddenBadge && product.isHidden && (
                <span className="label-tag bg-muted text-muted-foreground text-[10px]">{t('hidden')}</span>
              )}
            </div>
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
            variant={product.isHidden ? "signal" : "outline"}
            size="sm"
            onClick={() => handleToggleHide(product.id)}
            title={product.isHidden ? t('unhideProduct') : t('hideProduct')}
          >
            {product.isHidden ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleOpenEdit(product)}
            title={t('editProduct')}
          >
            <Edit className="w-4 h-4" />
          </Button>
          {!product.isHidden && (
            <Button
              variant="signal"
              size="sm"
              onClick={() => openSoldDialog(product.id)}
            >
              <CheckCircle className="w-4 h-4" />
              <span className="hidden sm:inline">{t('sold')}</span>
            </Button>
          )}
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
  );

  return (
    <Layout>
      <div className="container mx-auto py-8">
        {/* Profile Header */}
        <div className="industrial-card p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div className="w-20 h-20 bg-muted border-2 border-foreground flex items-center justify-center overflow-hidden flex-shrink-0">
              {userAvatar ? (
                <img src={userAvatar} alt={userName} className="w-full h-full object-cover" />
              ) : (
                <User className="w-10 h-10 text-muted-foreground" />
              )}
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-2">{userName}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {currentUser.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {t('memberSince')} {format(currentUser.joinedDate, 'MMMM yyyy')}
                </span>
                <span className="flex items-center gap-1">
                  <ThumbsUp className="w-4 h-4" />
                  {currentUser.reputationScore} {t('positiveReviews')}
                </span>
              </div>
            </div>

            {/* Actions */}
            {isOwner && (
              <Button variant="outline" size="sm" onClick={handleOpenEditProfile}>
                <Edit className="w-4 h-4" />
                {t('editProfile')}
              </Button>
            )}
          </div>

          {/* Stats Summary (Owner Only) */}
          {isOwner && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-6 pt-6 border-t-2 border-foreground">
              <div className="text-center p-3 bg-muted border-2 border-foreground">
                <p className="font-mono text-2xl font-bold">{activeListings.length}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{t('activeListings')}</p>
              </div>
              <div className="text-center p-3 bg-muted border-2 border-foreground">
                <p className="font-mono text-2xl font-bold">{hiddenListings.length}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{t('hiddenProducts')}</p>
              </div>
              <div className="text-center p-3 bg-muted border-2 border-foreground">
                <p className="font-mono text-2xl font-bold">{soldListings.length}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{t('sold')}</p>
              </div>
              <div className="text-center p-3 bg-muted border-2 border-foreground">
                <p className="font-mono text-2xl font-bold">{userProducts.length}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{t('total')}</p>
              </div>
              <div className="text-center p-3 bg-muted border-2 border-foreground">
                <p className="font-mono text-2xl font-bold">
                  ${soldListings.reduce((sum, p) => sum + p.price, 0)}
                </p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{t('earned')}</p>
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
                  {t('activeListingsTitle')}
                </h2>
                <Button variant="safety" size="sm" asChild>
                  <Link to="/sell">
                    <Plus className="w-4 h-4" />
                    {t('newListing')}
                  </Link>
                </Button>
              </div>

              {activeListings.length > 0 ? (
                <div className="industrial-card overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted border-b-2 border-foreground">
                        <th className="text-left p-3 font-mono text-xs uppercase tracking-wider">{t('item')}</th>
                        <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden sm:table-cell">{t('price')}</th>
                        <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden md:table-cell">{t('status')}</th>
                        <th className="text-right p-3 font-mono text-xs uppercase tracking-wider">{t('actions')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-2 divide-foreground">
                      {activeListings.map(product => renderListingRow(product))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="industrial-card p-8 text-center">
                  <Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">{t('noActiveListings')}</p>
                  <Button variant="safety" asChild>
                    <Link to="/sell">
                      <Plus className="w-4 h-4" />
                      {t('postYourFirstItem')}
                    </Link>
                  </Button>
                </div>
              )}
            </section>

            {/* Hidden Listings */}
            {hiddenListings.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-muted-foreground">
                  <EyeOff className="w-5 h-5" />
                  {t('hiddenListingsTitle')}
                </h2>
                <div className="industrial-card overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted border-b-2 border-foreground">
                        <th className="text-left p-3 font-mono text-xs uppercase tracking-wider">{t('item')}</th>
                        <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden sm:table-cell">{t('price')}</th>
                        <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden md:table-cell">{t('status')}</th>
                        <th className="text-right p-3 font-mono text-xs uppercase tracking-wider">{t('actions')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-2 divide-foreground">
                      {hiddenListings.map(product => renderListingRow(product, true))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Sold Items */}
            {soldListings.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4 text-muted-foreground">{t('soldItemsTitle')}</h2>
                <div className="industrial-card overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted border-b-2 border-foreground">
                        <th className="text-left p-3 font-mono text-xs uppercase tracking-wider">{t('item')}</th>
                        <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden sm:table-cell">{t('price')}</th>
                        <th className="text-right p-3 font-mono text-xs uppercase tracking-wider">{t('actions')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-2 divide-foreground">
                      {soldListings.map(product => (
                        <tr key={product.id} className="hover:bg-muted/50 opacity-60">
                          <td className="p-3">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 border-2 border-foreground overflow-hidden flex-shrink-0 relative">
                                <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
                                  <CheckCircle className="w-4 h-4 text-background" />
                                </div>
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
                          <td className="p-3">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleUnmarkSold(product.id)}
                                title={t('unmarkAsSold')}
                              >
                                <X className="w-4 h-4" />
                                <span className="hidden sm:inline">{t('unmarkAsSold')}</span>
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>
        ) : (
          /* Public View */
          <section>
            <h2 className="text-xl font-bold mb-4">{t('listingsBy')} {currentUser.name}</h2>
            {activeListings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {activeListings.map(product => (
                  <InventoryCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="industrial-card p-8 text-center">
                <p className="text-muted-foreground">{t('noItemsForSale')}</p>
              </div>
            )}
          </section>
        )}

        {/* Mark as Sold Confirmation Dialog */}
        <Dialog.Root open={soldDialogOpen} onOpenChange={setSoldDialogOpen}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-foreground/50 z-50" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background border-2 border-foreground p-6 z-50 w-full max-w-md shadow-industrial-lg">
              <Dialog.Title className="text-xl font-bold mb-2">{t('markAsSoldTitle')}</Dialog.Title>
              <Dialog.Description className="text-muted-foreground mb-6">
                {t('markAsSoldConfirm')}
              </Dialog.Description>
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setSoldDialogOpen(false)}>
                  {t('cancel')}
                </Button>
                <Button variant="signal" onClick={handleMarkAsSold}>
                  <CheckCircle className="w-4 h-4" />
                  {t('confirmSold')}
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        {/* Delete Confirmation Dialog */}
        <Dialog.Root open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-foreground/50 z-50" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background border-2 border-foreground p-6 z-50 w-full max-w-md shadow-industrial-lg">
              <Dialog.Title className="text-xl font-bold mb-2">{t('deleteListing')}</Dialog.Title>
              <Dialog.Description className="text-muted-foreground mb-6">
                {t('deleteListingConfirm')}
              </Dialog.Description>
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                  {t('cancel')}
                </Button>
                <Button variant="destructive" onClick={handleDelete}>
                  <Trash2 className="w-4 h-4" />
                  {t('delete')}
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        {/* Edit Product Dialog */}
        <Dialog.Root open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-foreground/50 z-50" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background border-2 border-foreground p-6 z-50 w-full max-w-lg shadow-industrial-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <Dialog.Title className="text-xl font-bold flex items-center gap-2">
                  <Edit className="w-5 h-5" />
                  {t('editProduct')}
                </Dialog.Title>
                <Button variant="ghost" size="sm" onClick={() => setEditDialogOpen(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label>{t('title')}</Label>
                  <Input
                    value={editForm.title}
                    onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div>
                  <Label>{t('description')}</Label>
                  <Textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{t('price')}</Label>
                    <Input
                      type="number"
                      value={editForm.price}
                      onChange={(e) => setEditForm(prev => ({ ...prev, price: Number(e.target.value) }))}
                    />
                  </div>
                  <div>
                    <Label>{t('category')}</Label>
                    <Select
                      value={editForm.category}
                      onValueChange={(value) => setEditForm(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="electronics">{t('electronics')}</SelectItem>
                        <SelectItem value="furniture">{t('furniture')}</SelectItem>
                        <SelectItem value="clothing">{t('clothing')}</SelectItem>
                        <SelectItem value="books">{t('books')}</SelectItem>
                        <SelectItem value="sports">{t('sports')}</SelectItem>
                        <SelectItem value="home">Home</SelectItem>
                        <SelectItem value="other">{t('other')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{t('condition')}</Label>
                    <Select
                      value={editForm.condition}
                      onValueChange={(value: Condition) => setEditForm(prev => ({ ...prev, condition: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="like-new">{t('likeNew')}</SelectItem>
                        <SelectItem value="good">{t('good')}</SelectItem>
                        <SelectItem value="fair">{t('fair')}</SelectItem>
                        <SelectItem value="salvage">{t('salvage')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>{t('status')}</Label>
                    <Select
                      value={editForm.status}
                      onValueChange={(value: ListingStatus) => setEditForm(prev => ({ ...prev, status: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="available">{t('available')}</SelectItem>
                        <SelectItem value="pending">{t('pending')}</SelectItem>
                        <SelectItem value="sold">{t('sold')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Image Management Section */}
                <div>
                  <Label className="mb-2 block">{t('productImages')}</Label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {editForm.images.map((image, index) => (
                      <div 
                        key={index} 
                        className="relative aspect-square border-2 border-foreground overflow-hidden group"
                      >
                        <img 
                          src={image} 
                          alt={`Product ${index + 1}`} 
                          className="w-full h-full object-cover"
                        />
                        {index === 0 && (
                          <div className="absolute top-1 left-1 bg-primary text-primary-foreground px-1.5 py-0.5 text-[10px] font-mono uppercase">
                            {t('mainPhoto')}
                          </div>
                        )}
                        <div className="absolute inset-0 bg-foreground/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1">
                          {index !== 0 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-background hover:text-background hover:bg-background/20 text-xs h-7"
                              onClick={() => handleSetMainImage(index)}
                            >
                              <Star className="w-3 h-3 mr-1" />
                              {t('setAsMain')}
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive hover:bg-destructive/20 text-xs h-7"
                            onClick={() => handleRemoveImage(index)}
                          >
                            <Trash2 className="w-3 h-3 mr-1" />
                            {t('removeImage')}
                          </Button>
                        </div>
                      </div>
                    ))}
                    
                    {/* Add Image Button */}
                    <label className="aspect-square border-2 border-dashed border-muted-foreground flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-muted/50 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                      <ImagePlus className="w-6 h-6 text-muted-foreground mb-1" />
                      <span className="text-xs text-muted-foreground">{t('addImages')}</span>
                    </label>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{t('photoTip')}</p>
                </div>
              </div>
              
              <div className="flex gap-3 justify-end mt-6">
                <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
                  {t('cancel')}
                </Button>
                <Button variant="safety" onClick={handleSaveEdit}>
                  <Save className="w-4 h-4" />
                  {t('saveChanges')}
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        {/* Edit Profile Dialog */}
        <Dialog.Root open={editProfileDialogOpen} onOpenChange={setEditProfileDialogOpen}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-foreground/50 z-50" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background border-2 border-foreground p-6 z-50 w-full max-w-md shadow-industrial-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <Dialog.Title className="text-xl font-bold flex items-center gap-2">
                  <UserCog className="w-5 h-5" />
                  {t('editProfileTitle')}
                </Dialog.Title>
                <Button variant="ghost" size="sm" onClick={() => setEditProfileDialogOpen(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-6">
                {/* Avatar Section */}
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <div className="w-24 h-24 bg-muted border-2 border-foreground flex items-center justify-center overflow-hidden">
                      {profileForm.avatar ? (
                        <img src={profileForm.avatar} alt="Avatar" className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-12 h-12 text-muted-foreground" />
                      )}
                    </div>
                    <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary text-primary-foreground border-2 border-foreground flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleAvatarUpload}
                      />
                      <Camera className="w-4 h-4" />
                    </label>
                  </div>
                  {profileForm.avatar && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2 text-destructive hover:text-destructive"
                      onClick={handleRemoveAvatar}
                    >
                      <Trash2 className="w-3 h-3 mr-1" />
                      {t('removeAvatar')}
                    </Button>
                  )}
                </div>

                {/* Personal Information Section */}
                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {t('personalInfo')}
                  </h3>
                  <div>
                    <Label>{t('name')}</Label>
                    <Input
                      value={profileForm.name}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                      placeholder={t('name')}
                    />
                  </div>
                </div>

                {/* Change Password Section */}
                <div className="pt-4 border-t-2 border-muted">
                  <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    {t('changePassword')}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3">{t('leaveBlankPassword')}</p>
                  
                  <div className="space-y-3">
                    <div>
                      <Label>{t('currentPassword')}</Label>
                      <div className="relative">
                        <Input
                          type={showCurrentPassword ? 'text' : 'password'}
                          value={profileForm.currentPassword}
                          onChange={(e) => {
                            setProfileForm(prev => ({ ...prev, currentPassword: e.target.value }));
                            setPasswordError('');
                          }}
                          placeholder="••••••••"
                          className="pr-10"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        >
                          {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label>{t('newPassword')}</Label>
                      <div className="relative">
                        <Input
                          type={showNewPassword ? 'text' : 'password'}
                          value={profileForm.newPassword}
                          onChange={(e) => {
                            setProfileForm(prev => ({ ...prev, newPassword: e.target.value }));
                            setPasswordError('');
                          }}
                          placeholder="••••••••"
                          className="pr-10"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                        >
                          {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label>{t('confirmPassword')}</Label>
                      <div className="relative">
                        <Input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={profileForm.confirmPassword}
                          onChange={(e) => {
                            setProfileForm(prev => ({ ...prev, confirmPassword: e.target.value }));
                            setPasswordError('');
                          }}
                          placeholder="••••••••"
                          className="pr-10"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                    {passwordError && (
                      <p className="text-sm text-destructive">{passwordError}</p>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 justify-end mt-6">
                <Button variant="outline" onClick={() => setEditProfileDialogOpen(false)}>
                  {t('cancel')}
                </Button>
                <Button variant="safety" onClick={handleSaveProfile}>
                  <Save className="w-4 h-4" />
                  {t('saveChanges')}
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
