import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { CATEGORIES } from '@/types/marketplace';
import { Upload, X, Sparkles, Camera, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '@/i18n/LanguageContext';

const Sell = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    price: '',
    condition: '',
    description: '',
    location: 'Brooklyn, NY', // Default/prefilled
  });
  
  const [images, setImages] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const generateDescription = () => {
    if (!formData.title) {
      toast.error(t('pleaseEnterTitle'));
      return;
    }
    
    const generated = `This is a ${formData.condition || 'used'} ${formData.title.toLowerCase()}. ${
      formData.category ? `Listed in the ${formData.category} category.` : ''
    } Contact me for more details about condition and pickup arrangements.`;
    
    setFormData(prev => ({ ...prev, description: generated }));
    toast.success(t('descriptionGenerated'));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.title || !formData.category || !formData.price || !formData.condition) {
      toast.error(t('pleaseFillRequired'));
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast.success(t('listingCreated'));
    navigate('/');
    
    setIsSubmitting(false);
  };

  // Get translated category name
  const getCategoryName = (categoryId: string) => {
    const categoryMap: Record<string, string> = {
      electronics: t('electronics'),
      furniture: t('furniture'),
      clothing: t('clothing'),
      books: t('books'),
      sports: t('sports'),
      other: t('other'),
      vehicles: 'Vehicles',
      home: 'Home & Garden',
    };
    return categoryMap[categoryId] || categoryId;
  };

  // Translated conditions
  const translatedConditions = [
    { value: 'like-new', label: t('likeNew'), description: t('likeNewDesc') },
    { value: 'good', label: t('good'), description: t('goodDesc') },
    { value: 'fair', label: t('fair'), description: t('fairDesc') },
    { value: 'salvage', label: t('salvage'), description: t('salvageDesc') },
  ];

  return (
    <Layout>
      <div className="container mx-auto py-8 max-w-3xl">
        <h1 className="text-3xl font-bold mb-2">{t('postNewItem')}</h1>
        <p className="text-muted-foreground mb-8">{t('fillFormToList')}</p>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info Section */}
          <section className="industrial-card p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4 pb-2 border-b-2 border-foreground">
              {t('basicInformation')}
            </h2>
            
            <div className="space-y-4">
              {/* Title */}
              <div>
                <label htmlFor="title" className="block font-mono text-xs uppercase tracking-wider mb-2">
                  {t('title')} <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder={t('titlePlaceholder')}
                  className="input-industrial"
                  required
                />
              </div>

              {/* Category & Condition */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="category" className="block font-mono text-xs uppercase tracking-wider mb-2">
                    {t('category')} <span className="text-destructive">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="input-industrial"
                    required
                  >
                    <option value="">{t('selectCategory')}</option>
                    {CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{getCategoryName(cat.id)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="condition" className="block font-mono text-xs uppercase tracking-wider mb-2">
                    {t('condition')} <span className="text-destructive">*</span>
                  </label>
                  <select
                    id="condition"
                    name="condition"
                    value={formData.condition}
                    onChange={handleInputChange}
                    className="input-industrial"
                    required
                  >
                    <option value="">{t('selectCondition')}</option>
                    {translatedConditions.map(cond => (
                      <option key={cond.value} value={cond.value}>{cond.label} - {cond.description}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Price */}
              <div>
                <label htmlFor="price" className="block font-mono text-xs uppercase tracking-wider mb-2">
                  {t('price')} <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-lg">$</span>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0"
                    min="0"
                    step="0.01"
                    className="input-industrial pl-10 font-mono text-lg"
                    required
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Description Section */}
          <section className="industrial-card p-6">
            <div className="flex items-center justify-between mb-4 pb-2 border-b-2 border-foreground">
              <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {t('description')}
              </h2>
              <Button type="button" variant="ghost" size="sm" onClick={generateDescription}>
                <Sparkles className="w-4 h-4" />
                {t('generateFromTitle')}
              </Button>
            </div>
            
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder={t('descriptionPlaceholder')}
              rows={5}
              className="input-industrial resize-none"
            />
            <p className="text-xs text-muted-foreground mt-2">
              {t('descriptionTip')}
            </p>
          </section>

          {/* Photos Section */}
          <section className="industrial-card p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4 pb-2 border-b-2 border-foreground">
              {t('photos')}
            </h2>

            {/* Upload Area */}
            <label className="block border-2 border-dashed border-foreground p-8 text-center cursor-pointer hover:bg-muted/50 transition-colors">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
              <Camera className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="font-bold mb-1">{t('dragDropPhotos')}</p>
              <p className="text-sm text-muted-foreground">{t('photoFormat')}</p>
            </label>

            {/* Image Previews */}
            {images.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mt-4">
                {images.map((img, index) => (
                  <div key={index} className="relative aspect-square border-2 border-foreground overflow-hidden group">
                    <img src={img} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 w-6 h-6 bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    {index === 0 && (
                      <span className="absolute bottom-0 left-0 right-0 bg-foreground text-background text-xs font-mono text-center py-0.5">
                        {t('mainPhoto')}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}

            <p className="text-xs text-muted-foreground mt-4">
              <strong>Tip:</strong> {t('photoTip')}
            </p>
          </section>

          {/* Location Section */}
          <section className="industrial-card p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4 pb-2 border-b-2 border-foreground">
              {t('location')}
            </h2>
            
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder={t('locationPlaceholder')}
                className="input-industrial pl-12"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {t('locationTip')}
            </p>
          </section>

          {/* Submit */}
          <div className="flex gap-4">
            <Button 
              type="submit" 
              variant="signal" 
              size="lg" 
              className="flex-1"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>{t('processing')}</>
              ) : (
                <>
                  <Upload className="w-5 h-5" />
                  {t('postListing')}
                </>
              )}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              size="lg"
              onClick={() => navigate('/')}
            >
              {t('cancel')}
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default Sell;
