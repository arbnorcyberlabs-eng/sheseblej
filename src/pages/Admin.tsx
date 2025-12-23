import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockUsers, mockProducts } from '@/data/mockData';
import { Product, User, Condition, ListingStatus } from '@/types/marketplace';
import { format } from 'date-fns';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  LayoutDashboard,
  Users,
  Package,
  DollarSign,
  TrendingUp,
  Search,
  Edit,
  Trash2,
  X,
  AlertTriangle,
  Eye,
  EyeOff,
  MapPin,
  Calendar,
  ThumbsUp,
  Save,
  Megaphone,
} from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const Admin = () => {
  const { t } = useLanguage();
  
  // State for products and users (simulating admin control)
  const [products, setProducts] = useState<Product[]>([...mockProducts]);
  const [users, setUsers] = useState<User[]>([...mockUsers]);
  
  // Search states
  const [productSearch, setProductSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');
  
  // Dialog states
  const [deleteProductDialog, setDeleteProductDialog] = useState(false);
  const [deleteUserDialog, setDeleteUserDialog] = useState(false);
  const [editProductDialog, setEditProductDialog] = useState(false);
  const [editUserDialog, setEditUserDialog] = useState(false);
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  
  // Edit form states
  const [editProductForm, setEditProductForm] = useState<{
    title: string;
    description: string;
    price: number;
    category: string;
    condition: Condition;
    status: ListingStatus;
  }>({
    title: '',
    description: '',
    price: 0,
    category: '',
    condition: 'good',
    status: 'available',
  });
  
  const [editUserForm, setEditUserForm] = useState({
    name: '',
    email: '',
    location: '',
    reputationScore: 0,
  });

  // Dashboard stats
  const stats = useMemo(() => {
    const totalProducts = products.length;
    const activeProducts = products.filter(p => p.status === 'available' && !p.isHidden).length;
    const soldProducts = products.filter(p => p.status === 'sold').length;
    const pendingProducts = products.filter(p => p.status === 'pending').length;
    const hiddenProducts = products.filter(p => p.isHidden).length;
    const totalUsers = users.length;
    const totalRevenue = products.filter(p => p.status === 'sold').reduce((sum, p) => sum + p.price, 0);
    const avgPrice = totalProducts > 0 ? products.reduce((sum, p) => sum + p.price, 0) / totalProducts : 0;
    
    return {
      totalProducts,
      activeProducts,
      soldProducts,
      pendingProducts,
      hiddenProducts,
      totalUsers,
      totalRevenue,
      avgPrice,
    };
  }, [products, users]);

  // Filtered products
  const filteredProducts = useMemo(() => {
    if (!productSearch.trim()) return products;
    const searchLower = productSearch.toLowerCase();
    return products.filter(
      p => p.title.toLowerCase().includes(searchLower) || p.id.toLowerCase().includes(searchLower)
    );
  }, [products, productSearch]);

  // Filtered users
  const filteredUsers = useMemo(() => {
    if (!userSearch.trim()) return users;
    const searchLower = userSearch.toLowerCase();
    return users.filter(
      u => u.name.toLowerCase().includes(searchLower) || u.id.toLowerCase().includes(searchLower)
    );
  }, [users, userSearch]);

  // Product handlers
  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setEditProductForm({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      condition: product.condition,
      status: product.status,
    });
    setEditProductDialog(true);
  };

  const handleSaveProduct = () => {
    if (selectedProduct) {
      setProducts(prev =>
        prev.map(p =>
          p.id === selectedProduct.id
            ? { ...p, ...editProductForm, updatedAt: new Date() }
            : p
        )
      );
      toast.success(t('productUpdated'));
      setEditProductDialog(false);
      setSelectedProduct(null);
    }
  };

  const handleDeleteProduct = () => {
    if (selectedProduct) {
      setProducts(prev => prev.filter(p => p.id !== selectedProduct.id));
      toast.success(t('productDeleted'));
      setDeleteProductDialog(false);
      setSelectedProduct(null);
    }
  };

  const openDeleteProductDialog = (product: Product) => {
    setSelectedProduct(product);
    setDeleteProductDialog(true);
  };

  const handleToggleHideProduct = (productId: string) => {
    const product = products.find(p => p.id === productId);
    setProducts(prev =>
      prev.map(p =>
        p.id === productId
          ? { ...p, isHidden: !p.isHidden, updatedAt: new Date() }
          : p
      )
    );
    toast.success(product?.isHidden ? t('productUnhidden') : t('productHidden'));
  };

  // User handlers
  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setEditUserForm({
      name: user.name,
      email: user.email,
      location: user.location || '',
      reputationScore: user.reputationScore,
    });
    setEditUserDialog(true);
  };

  const handleSaveUser = () => {
    if (selectedUser) {
      setUsers(prev =>
        prev.map(u =>
          u.id === selectedUser.id
            ? { ...u, ...editUserForm }
            : u
        )
      );
      toast.success(t('userUpdated'));
      setEditUserDialog(false);
      setSelectedUser(null);
    }
  };

  const handleDeleteUser = () => {
    if (selectedUser) {
      // Also remove user's products
      setProducts(prev => prev.filter(p => p.sellerId !== selectedUser.id));
      setUsers(prev => prev.filter(u => u.id !== selectedUser.id));
      toast.success(t('userDeleted'));
      setDeleteUserDialog(false);
      setSelectedUser(null);
    }
  };

  const openDeleteUserDialog = (user: User) => {
    setSelectedUser(user);
    setDeleteUserDialog(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-secondary text-secondary-foreground';
      case 'pending':
        return 'bg-warning-yellow text-foreground';
      case 'sold':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted';
    }
  };

  return (
    <Layout>
      <div className="container mx-auto py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <LayoutDashboard className="w-8 h-8" />
              {t('adminDashboard')}
            </h1>
            <p className="text-muted-foreground mt-1">{t('adminDescription')}</p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/ads-manager">
              <Megaphone className="w-4 h-4 mr-2" />
              {t('adsManager')}
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-8">
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Package className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider">{t('totalProducts')}</span>
            </div>
            <p className="font-mono text-2xl font-bold">{stats.totalProducts}</p>
          </div>
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 text-secondary mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider">{t('activeListings')}</span>
            </div>
            <p className="font-mono text-2xl font-bold">{stats.activeProducts}</p>
          </div>
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Package className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider">{t('soldItems')}</span>
            </div>
            <p className="font-mono text-2xl font-bold">{stats.soldProducts}</p>
          </div>
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 text-yellow-600 mb-1">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider">{t('pending')}</span>
            </div>
            <p className="font-mono text-2xl font-bold">{stats.pendingProducts}</p>
          </div>
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <EyeOff className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider">{t('hiddenProducts')}</span>
            </div>
            <p className="font-mono text-2xl font-bold">{stats.hiddenProducts}</p>
          </div>
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider">{t('totalUsers')}</span>
            </div>
            <p className="font-mono text-2xl font-bold">{stats.totalUsers}</p>
          </div>
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 text-primary mb-1">
              <DollarSign className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider">{t('totalRevenue')}</span>
            </div>
            <p className="font-mono text-2xl font-bold">${stats.totalRevenue}</p>
          </div>
          <div className="industrial-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <DollarSign className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider">{t('avgPrice')}</span>
            </div>
            <p className="font-mono text-2xl font-bold">${stats.avgPrice.toFixed(0)}</p>
          </div>
        </div>

        {/* Management Tabs */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="industrial-card p-1 h-auto">
            <TabsTrigger value="products" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2">
              <Package className="w-4 h-4 mr-2" />
              {t('productManagement')}
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2">
              <Users className="w-4 h-4 mr-2" />
              {t('userManagement')}
            </TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products">
            <div className="industrial-card">
              {/* Search Bar */}
              <div className="p-4 border-b-2 border-foreground">
                <div className="relative max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder={t('searchProductsPlaceholder')}
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Products Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-muted border-b-2 border-foreground">
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider">{t('product')}</th>
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden md:table-cell">{t('category')}</th>
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden sm:table-cell">{t('price')}</th>
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden lg:table-cell">{t('condition')}</th>
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden md:table-cell">{t('status')}</th>
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden lg:table-cell">{t('seller')}</th>
                      <th className="text-right p-3 font-mono text-xs uppercase tracking-wider">{t('actions')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-foreground">
                    {filteredProducts.map(product => (
                      <tr key={product.id} className={`hover:bg-muted/50 ${product.isHidden ? 'opacity-50' : ''}`}>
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
                                <p className="font-medium truncate">{product.title}</p>
                                {product.isHidden && (
                                  <span className="label-tag bg-muted text-muted-foreground text-[10px]">{t('hidden')}</span>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground font-mono">{product.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 hidden md:table-cell">
                          <span className="label-tag">{product.category}</span>
                        </td>
                        <td className="p-3 font-mono font-bold hidden sm:table-cell">${product.price}</td>
                        <td className="p-3 hidden lg:table-cell">
                          <span className="text-sm capitalize">{product.condition}</span>
                        </td>
                        <td className="p-3 hidden md:table-cell">
                          <span className={`label-tag ${getStatusColor(product.status)}`}>
                            {product.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-3 hidden lg:table-cell">
                          <span className="text-sm">{product.seller?.name || 'Unknown'}</span>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="outline" size="sm" asChild>
                              <Link to={`/product/${product.id}`}>
                                <Eye className="w-4 h-4" />
                              </Link>
                            </Button>
                            <Button 
                              variant={product.isHidden ? "signal" : "outline"} 
                              size="sm" 
                              onClick={() => handleToggleHideProduct(product.id)}
                              title={product.isHidden ? t('unhideProduct') : t('hideProduct')}
                            >
                              {product.isHidden ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleEditProduct(product)}>
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => openDeleteProductDialog(product)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredProducts.length === 0 && (
                  <div className="p-8 text-center text-muted-foreground">
                    <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>{t('noProductsFound')}</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <div className="industrial-card">
              {/* Search Bar */}
              <div className="p-4 border-b-2 border-foreground">
                <div className="relative max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder={t('searchUsersPlaceholder')}
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Users Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-muted border-b-2 border-foreground">
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider">{t('user')}</th>
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden md:table-cell">{t('email')}</th>
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden sm:table-cell">{t('location')}</th>
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden lg:table-cell">{t('reputation')}</th>
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden lg:table-cell">{t('joined')}</th>
                      <th className="text-left p-3 font-mono text-xs uppercase tracking-wider hidden md:table-cell">{t('listings')}</th>
                      <th className="text-right p-3 font-mono text-xs uppercase tracking-wider">{t('actions')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-foreground">
                    {filteredUsers.map(user => {
                      const userListings = products.filter(p => p.sellerId === user.id);
                      return (
                        <tr key={user.id} className="hover:bg-muted/50">
                          <td className="p-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 border-2 border-foreground overflow-hidden flex-shrink-0 bg-muted flex items-center justify-center">
                                {user.avatar ? (
                                  <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                                ) : (
                                  <Users className="w-5 h-5 text-muted-foreground" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="font-medium truncate">{user.name}</p>
                                <p className="text-xs text-muted-foreground font-mono">{user.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-3 hidden md:table-cell">
                            <span className="text-sm">{user.email}</span>
                          </td>
                          <td className="p-3 hidden sm:table-cell">
                            <span className="text-sm flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {user.location || '-'}
                            </span>
                          </td>
                          <td className="p-3 hidden lg:table-cell">
                            <span className="text-sm flex items-center gap-1">
                              <ThumbsUp className="w-3 h-3" />
                              {user.reputationScore}
                            </span>
                          </td>
                          <td className="p-3 hidden lg:table-cell">
                            <span className="text-sm flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {format(user.joinedDate, 'MMM yyyy')}
                            </span>
                          </td>
                          <td className="p-3 hidden md:table-cell">
                            <span className="font-mono">{userListings.length}</span>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center justify-end gap-2">
                              <Button variant="outline" size="sm" onClick={() => handleEditUser(user)}>
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button variant="destructive" size="sm" onClick={() => openDeleteUserDialog(user)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {filteredUsers.length === 0 && (
                  <div className="p-8 text-center text-muted-foreground">
                    <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>{t('noUsersFound')}</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Delete Product Dialog */}
        <Dialog.Root open={deleteProductDialog} onOpenChange={setDeleteProductDialog}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-foreground/50 z-50" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background border-2 border-foreground p-6 z-50 w-full max-w-md shadow-industrial-lg">
              <Dialog.Title className="text-xl font-bold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                {t('deleteProduct')}
              </Dialog.Title>
              <Dialog.Description className="text-muted-foreground mb-6">
                {t('deleteProductConfirm')} "{selectedProduct?.title}"?
              </Dialog.Description>
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setDeleteProductDialog(false)}>
                  {t('cancel')}
                </Button>
                <Button variant="destructive" onClick={handleDeleteProduct}>
                  <Trash2 className="w-4 h-4" />
                  {t('delete')}
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        {/* Delete User Dialog */}
        <Dialog.Root open={deleteUserDialog} onOpenChange={setDeleteUserDialog}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-foreground/50 z-50" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background border-2 border-foreground p-6 z-50 w-full max-w-md shadow-industrial-lg">
              <Dialog.Title className="text-xl font-bold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                {t('deleteUser')}
              </Dialog.Title>
              <Dialog.Description className="text-muted-foreground mb-6">
                {t('deleteUserConfirm')} "{selectedUser?.name}"? {t('deleteUserWarning')}
              </Dialog.Description>
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setDeleteUserDialog(false)}>
                  {t('cancel')}
                </Button>
                <Button variant="destructive" onClick={handleDeleteUser}>
                  <Trash2 className="w-4 h-4" />
                  {t('delete')}
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        {/* Edit Product Dialog */}
        <Dialog.Root open={editProductDialog} onOpenChange={setEditProductDialog}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-foreground/50 z-50" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background border-2 border-foreground p-6 z-50 w-full max-w-lg shadow-industrial-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <Dialog.Title className="text-xl font-bold flex items-center gap-2">
                  <Edit className="w-5 h-5" />
                  {t('editProduct')}
                </Dialog.Title>
                <Button variant="ghost" size="sm" onClick={() => setEditProductDialog(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label>{t('title')}</Label>
                  <Input
                    value={editProductForm.title}
                    onChange={(e) => setEditProductForm(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div>
                  <Label>{t('description')}</Label>
                  <Textarea
                    value={editProductForm.description}
                    onChange={(e) => setEditProductForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{t('price')}</Label>
                    <Input
                      type="number"
                      value={editProductForm.price}
                      onChange={(e) => setEditProductForm(prev => ({ ...prev, price: Number(e.target.value) }))}
                    />
                  </div>
                  <div>
                    <Label>{t('category')}</Label>
                    <Select
                      value={editProductForm.category}
                      onValueChange={(value) => setEditProductForm(prev => ({ ...prev, category: value }))}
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
                      value={editProductForm.condition}
                      onValueChange={(value: Condition) => setEditProductForm(prev => ({ ...prev, condition: value }))}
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
                      value={editProductForm.status}
                      onValueChange={(value: ListingStatus) => setEditProductForm(prev => ({ ...prev, status: value }))}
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
              </div>
              
              <div className="flex gap-3 justify-end mt-6">
                <Button variant="outline" onClick={() => setEditProductDialog(false)}>
                  {t('cancel')}
                </Button>
                <Button variant="safety" onClick={handleSaveProduct}>
                  <Save className="w-4 h-4" />
                  {t('saveChanges')}
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        {/* Edit User Dialog */}
        <Dialog.Root open={editUserDialog} onOpenChange={setEditUserDialog}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-foreground/50 z-50" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background border-2 border-foreground p-6 z-50 w-full max-w-lg shadow-industrial-lg">
              <div className="flex items-center justify-between mb-4">
                <Dialog.Title className="text-xl font-bold flex items-center gap-2">
                  <Edit className="w-5 h-5" />
                  {t('editUser')}
                </Dialog.Title>
                <Button variant="ghost" size="sm" onClick={() => setEditUserDialog(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label>{t('name')}</Label>
                  <Input
                    value={editUserForm.name}
                    onChange={(e) => setEditUserForm(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div>
                  <Label>{t('email')}</Label>
                  <Input
                    type="email"
                    value={editUserForm.email}
                    onChange={(e) => setEditUserForm(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div>
                  <Label>{t('location')}</Label>
                  <Input
                    value={editUserForm.location}
                    onChange={(e) => setEditUserForm(prev => ({ ...prev, location: e.target.value }))}
                  />
                </div>
                <div>
                  <Label>{t('reputation')}</Label>
                  <Input
                    type="number"
                    value={editUserForm.reputationScore}
                    onChange={(e) => setEditUserForm(prev => ({ ...prev, reputationScore: Number(e.target.value) }))}
                  />
                </div>
              </div>
              
              <div className="flex gap-3 justify-end mt-6">
                <Button variant="outline" onClick={() => setEditUserDialog(false)}>
                  {t('cancel')}
                </Button>
                <Button variant="safety" onClick={handleSaveUser}>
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

export default Admin;
