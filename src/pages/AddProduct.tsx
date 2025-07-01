
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductService } from '@/services/productService';
import { CategoryService } from '@/services/categoryService';
import { Category, STATUSES, Product } from '@/types/restaurant';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Plus, Save, Upload, Image, X } from 'lucide-react';
import CategoryManager from '@/components/CategoryManager';

interface AddProductProps {
  editProduct?: Product;
  onProductSaved?: () => void;
}

const AddProduct = ({ editProduct, onProductSaved }: AddProductProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState({
    name: editProduct?.name || '',
    price: editProduct?.price?.toString() || '',
    description: editProduct?.description || '',
    category: editProduct?.category || '',
    status: editProduct?.status || '' as any,
    image: editProduct?.image || ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageSource, setImageSource] = useState<'url' | 'upload'>('url');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(editProduct?.image || '');

  // تحميل التصنيفات
  const loadCategories = () => {
    const allCategories = CategoryService.getCategories();
    setCategories(allCategories);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setPreviewUrl(result);
        setFormData(prev => ({ ...prev, image: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (url: string) => {
    setFormData(prev => ({ ...prev, image: url }));
    setPreviewUrl(url);
    setSelectedFile(null);
  };

  const removeImage = () => {
    setFormData(prev => ({ ...prev, image: '' }));
    setPreviewUrl('');
    setSelectedFile(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      toast({
        title: "خطأ في البيانات",
        description: "يرجى إدخال اسم المنتج",
        variant: "destructive"
      });
      return;
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      toast({
        title: "خطأ في البيانات",
        description: "يرجى إدخال سعر صحيح للمنتج",
        variant: "destructive"
      });
      return;
    }

    if (!formData.description.trim()) {
      toast({
        title: "خطأ في البيانات",
        description: "يرجى إدخال وصف المنتج",
        variant: "destructive"
      });
      return;
    }

    if (!formData.category) {
      toast({
        title: "خطأ في البيانات",
        description: "يرجى اختيار تصنيف المنتج",
        variant: "destructive"
      });
      return;
    }

    if (!formData.status) {
      toast({
        title: "خطأ في البيانات",
        description: "يرجى اختيار حالة المنتج",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const productData = {
        name: formData.name.trim(),
        price: parseFloat(formData.price),
        description: formData.description.trim(),
        category: formData.category,
        status: formData.status,
        image: formData.image.trim() || undefined
      };

      if (editProduct) {
        // تحديث المنتج
        ProductService.updateProduct(editProduct.id, productData);
        toast({
          title: "تم بنجاح!",
          description: `تم تحديث "${productData.name}" بنجاح`,
        });
      } else {
        // إضافة منتج جديد
        const newProduct = ProductService.addProduct(productData);
        toast({
          title: "تم بنجاح!",
          description: `تم إضافة "${newProduct.name}" إلى المنيو`,
        });
      }

      // Reset form if adding new product
      if (!editProduct) {
        setFormData({
          name: '',
          price: '',
          description: '',
          category: '',
          status: '',
          image: ''
        });
        setPreviewUrl('');
        setSelectedFile(null);
      }

      // Call callback if provided (for modal use)
      if (onProductSaved) {
        onProductSaved();
        return;
      }

      // Navigate to menu after a short delay
      setTimeout(() => {
        navigate('/');
      }, 1500);

    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حفظ المنتج. يرجى المحاولة مرة أخرى.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-restaurant-cream/30">
      {/* Header */}
      <div className="restaurant-gradient text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-arabic text-4xl font-bold mb-2">
            {editProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}
          </h1>
          <p className="text-lg opacity-90">
            {editProduct ? 'تعديل بيانات المنتج' : 'أضف منتجاً جديداً إلى منيو المطعم'}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* إدارة التصنيفات - only show when not editing */}
          {!editProduct && (
            <CategoryManager categories={categories} onCategoriesChange={loadCategories} />
          )}

          {/* نموذج إضافة/تعديل المنتج */}
          <Card className="shadow-xl border-restaurant-gold/20">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-restaurant-brown font-arabic flex items-center justify-center gap-2">
                <Plus className="w-6 h-6" />
                {editProduct ? 'تعديل بيانات المنتج' : 'بيانات المنتج الجديد'}
              </CardTitle>
              <CardDescription className="text-lg">
                يرجى ملء جميع الحقول المطلوبة
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Product Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-lg font-semibold text-restaurant-brown">
                    اسم المنتج *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="مثال: برجر اللحم الفاخر"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="text-lg h-12"
                    required
                  />
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <Label htmlFor="price" className="text-lg font-semibold text-restaurant-brown">
                    السعر ( بالريال السعودى) *
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="مثال: 85.50"
                    value={formData.price}
                    onChange={(e) => handleInputChange('price', e.target.value)}
                    className="text-lg h-12"
                    required
                  />
                </div>

                {/* Image Section */}
                <div className="space-y-4">
                  <Label className="text-lg font-semibold text-restaurant-brown">
                    صورة المنتج
                  </Label>
                  
                  {/* Image Source Selection */}
                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant={imageSource === 'url' ? 'default' : 'outline'}
                      onClick={() => setImageSource('url')}
                      className="flex items-center gap-2"
                    >
                      <Image className="w-4 h-4" />
                      رابط الصورة
                    </Button>
                    <Button
                      type="button"
                      variant={imageSource === 'upload' ? 'default' : 'outline'}
                      onClick={() => setImageSource('upload')}
                      className="flex items-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      رفع من الجهاز
                    </Button>
                  </div>

                  {/* Image URL Input */}
                  {imageSource === 'url' && (
                    <div className="space-y-2">
                      <Input
                        type="url"
                        placeholder="https://example.com/image.jpg"
                        value={formData.image}
                        onChange={(e) => handleImageUrlChange(e.target.value)}
                        className="text-lg h-12"
                      />
                    </div>
                  )}

                  {/* File Upload */}
                  {imageSource === 'upload' && (
                    <div className="space-y-2">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="text-lg h-12"
                      />
                    </div>
                  )}

                  {/* Image Preview */}
                  {previewUrl && (
                    <div className="relative inline-block">
                      <img
                        src={previewUrl}
                        alt="معاينة الصورة"
                        className="w-48 h-48 object-cover rounded-lg border shadow-md"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300';
                        }}
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={removeImage}
                        className="absolute -top-2 -right-2 w-8 h-8 rounded-full p-0"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-lg font-semibold text-restaurant-brown">
                    الوصف والمكونات *
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="مثال: برجر لحم طازج مع الخضار والجبن والصوص الخاص"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="min-h-[100px] text-lg"
                    required
                  />
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label className="text-lg font-semibold text-restaurant-brown">
                    التصنيف *
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleInputChange('category', value)}
                    required
                  >
                    <SelectTrigger className="h-12 text-lg">
                      <SelectValue placeholder="اختر التصنيف" />
                    </SelectTrigger>
                    <SelectContent className="bg-white z-50">
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Status */}
                <div className="space-y-2">
                  <Label className="text-lg font-semibold text-restaurant-brown">
                    نوع المنتج *
                  </Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => handleInputChange('status', value)}
                    required
                  >
                    <SelectTrigger className="h-12 text-lg">
                      <SelectValue placeholder="اختر نوع المنتج" />
                    </SelectTrigger>
                    <SelectContent className="bg-white z-50">
                      {STATUSES.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 text-lg font-bold restaurant-gradient hover:opacity-90 transition-opacity"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      {editProduct ? 'جاري التحديث...' : 'جاري الإضافة...'}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Save className="w-5 h-5" />
                      {editProduct ? 'تحديث المنتج' : 'إضافة المنتج'}
                    </div>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
