
import { useState, useEffect } from 'react';
import { ProductService } from '@/services/productService';
import { Product } from '@/types/restaurant';
import ProductCard from '@/components/ProductCard';
import CategoryFilter from '@/components/CategoryFilter';
import AddProduct from '@/pages/AddProduct';
import { Search, Plus, Lock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

const ManageProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const { toast } = useToast();

  const ADMIN_PASSWORD = '123456789'; // كلمة المرور الثابتة

  // تحميل المنتجات عند تحميل الصفحة أو عند تغيير حالة التصفية
  useEffect(() => {
    if (isAuthenticated && products.length === 0) {
      loadProducts();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    console.log('Filtering products. Total products:', products.length);
    let filtered = products;

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
      console.log('Filtered by category:', selectedCategory, 'Result:', filtered.length);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
      console.log('Filtered by search term:', searchTerm, 'Result:', filtered.length);
    }

    setFilteredProducts(filtered);
    console.log('Final filtered products:', filtered);
  }, [products, selectedCategory, searchTerm]);

  const loadProducts = () => {
    console.log('Loading products...');
    const allProducts = ProductService.getProducts();
    console.log('Loaded products:', allProducts);
    setProducts(allProducts);
    setFilteredProducts(allProducts);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      // تحميل المنتجات فور تسجيل الدخول بنجاح
      setTimeout(() => {
        loadProducts();
      }, 100);
      toast({
        title: "تم تسجيل الدخول بنجاح",
        description: "مرحباً بك في لوحة إدارة المنتجات",
      });
    } else {
      toast({
        title: "كلمة مرور خاطئة",
        description: "يرجى إدخال كلمة المرور الصحيحة",
        variant: "destructive"
      });
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
  };

  const handleDeleteProduct = (productId: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      try {
        ProductService.deleteProduct(productId);
        loadProducts();
        toast({
          title: "تم الحذف",
          description: "تم حذف المنتج بنجاح",
        });
      } catch (error) {
        toast({
          title: "خطأ",
          description: "حدث خطأ أثناء حذف المنتج",
          variant: "destructive"
        });
      }
    }
  };

  const handleProductSaved = () => {
    loadProducts();
    setEditingProduct(null);
    setShowAddDialog(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword('');
    setProducts([]);
    setFilteredProducts([]);
    toast({
      title: "تم تسجيل الخروج",
      description: "تم تسجيل خروجك بنجاح",
    });
  };

  // إذا لم يتم تسجيل الدخول، عرض شاشة كلمة المرور
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-restaurant-cream/30 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full mx-4">
          <div className="text-center mb-6">
            <Lock className="w-16 h-16 mx-auto text-restaurant-brown mb-4" />
            <h1 className="text-2xl font-bold text-restaurant-brown mb-2">
              إدارة المنتجات
            </h1>
            <p className="text-gray-600">
              يرجى إدخال كلمة المرور للوصول إلى لوحة الإدارة
            </p>
          </div>
          
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <Input
                type="password"
                placeholder="كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="text-center"
                required
              />
            </div>
            <Button type="submit" className="w-full restaurant-gradient text-white">
              دخول
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-restaurant-cream/30">
      {/* Hero Section */}
      {/* <div className="restaurant-gradient text-white py-16 bg-[url('/images/pexels-nano-erdozain-120534369-27643000.jpg')] ">
        <div className="container mx-auto px-4 text-center  ">
          <div className="flex justify-between  items-center mb-4">
            <h1 className="font-arabic text-5xl font-bold">إدارة منتجات أبراهيم باشاٍ</h1>
            <Button
              onClick={handleLogout}
              variant="outline"
                className={`text-black hover:text-[#ffffff] hover:bg-[#ed7a00] `}
            >
              تسجيل الخروج
            </Button>
          </div>
          <p className="text-xl opacity-90">
            تحكم في منتجات المطعم - إضافة وتعديل وحذف
          </p>
        </div>
      </div> */}
      <div className="relative h-screen bg-cover bg-center text-white bg-[url('/images/pexels-nano-erdozain-120534369-27643000.jpg')]">
  {/* طبقة شفافة لتغميق الخلفية */}
  <div className="absolute inset-0 bg-black bg-opacity-50"></div>

  {/* المحتوى */}
  <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center">
    <div className="flex justify-between items-center mb-6">
      <h1 className="font-arabic text-4xl md:text-5xl font-bold">
        إدارة منتجات أبراهيم باشاٍ
      </h1>
      <Button
        onClick={handleLogout}
        variant="outline"
        className="text-black hover:text-white hover:bg-[#ed7a00]"
      >
        تسجيل الخروج
      </Button>
    </div>

    <p className="text-lg md:text-xl opacity-90 text-center">
      تحكم في منتجات المطعم - إضافة وتعديل وحذف
    </p>
  </div>
</div>


      <div className="container mx-auto px-4 py-8">
        {/* Add Product Button */}
        <div className="mb-6 text-center">
          <Button
            onClick={() => setShowAddDialog(true)}
            className="restaurant-gradient text-white hover:opacity-90"
            size="lg"
          >
            <Plus className="w-5 h-5 ml-2" />
            إضافة منتج جديد
          </Button>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="ابحث عن منتج..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10 text-right"
            />
          </div>
        </div>

        {/* Category Filter */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showActions={true}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-2xl font-bold text-restaurant-brown mb-2">
                لا توجد منتجات
              </h3>
              <p className="text-gray-600">
                {selectedCategory || searchTerm
                  ? 'لم نجد أي منتجات تطابق البحث الحالي'
                  : 'لا توجد منتجات متاحة حالياً'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Add Product Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold text-restaurant-brown">
              إضافة منتج جديد
            </DialogTitle>
          </DialogHeader>
          <AddProduct onProductSaved={handleProductSaved} />
        </DialogContent>
      </Dialog>

      {/* Edit Product Dialog */}
      <Dialog open={!!editingProduct} onOpenChange={() => setEditingProduct(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold text-restaurant-brown">
              تعديل المنتج
            </DialogTitle>
          </DialogHeader>
          {editingProduct && (
            <AddProduct
              editProduct={editingProduct}
              onProductSaved={handleProductSaved}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ManageProducts;
