
import { useState, useEffect } from 'react';
import { ProductService } from '@/services/productService';
import { Product } from '@/types/restaurant';
import ProductCard from '@/components/ProductCard';
import CategoryFilter from '@/components/CategoryFilter';
import AddProduct from '@/pages/AddProduct';
import { Search, Plus } from 'lucide-react';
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
  const { toast } = useToast();

  const loadProducts = () => {
    const allProducts = ProductService.getProducts();
    setProducts(allProducts);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm]);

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

  return (
    <div className="min-h-screen bg-restaurant-cream/30">
      {/* Hero Section */}
      <div className="restaurant-gradient text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-arabic text-5xl font-bold mb-4">إدارة منتجات ibrahimbashaa</h1>
          <p className="text-xl opacity-90">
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
