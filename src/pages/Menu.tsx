import { useState, useEffect } from "react";
import { Product } from "@/types/restaurant";
import { ProductService } from "@/services/productService";
import ProductCard from "@/components/ProductCard";
import CategoryFilter from "@/components/CategoryFilter";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const Menu = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const loadProducts = () => {
      const allProducts = ProductService.getProducts();
      setProducts(allProducts);
      setFilteredProducts(allProducts);
    };

    loadProducts();
  }, []);

  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm]);

  return (
    <div className="min-h-screen bg-restaurant-cream/30">
      {/* Hero Section */}
      <div className="bg-[url('/images/pexels-nano-erdozain-120534369-27643000.jpg')] bg-cover bg-center text-white h-screen flex justify-center items-center">
        <div className="container mx-auto px-4 text-center h-screen  bg-[rgba(0,0,0,.3)] flex justify-center items-center ">
          <div>
            <h1 className="font-arabic text-5xl font-bold mb-4">
              منيو مطعم أبراهيم باشا
            </h1>
            <p className="text-xl opacity-90">
              اكتشف مجموعتنا المتنوعة من الأطباق الشهية والمشروبات المنعشة
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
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
              <ProductCard key={product.id} product={product} />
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
                  ? "لم نجد أي منتجات تطابق البحث الحالي"
                  : "لا توجد منتجات متاحة حالياً"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
