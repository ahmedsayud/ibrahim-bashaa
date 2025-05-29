
import { Product, CATEGORIES } from '@/types/restaurant';

const STORAGE_KEY = 'restaurant_products';

// Sample data for demonstration
const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'برجر اللحم الفاخر',
    price: 85,
    description: 'برجر لحم طازج مع الخضار والجبن والصوص الخاص',
    category: 'main-dishes',
    status: 'أكل',
    createdAt: new Date()
  },
  {
    id: '2',
    name: 'دجاج مشوي',
    price: 120,
    description: 'دجاج مشوي بالأعشاب والتوابل مع الأرز الأبيض',
    category: 'main-dishes',
    status: 'ساخن',
    createdAt: new Date()
  },
  {
    id: '3',
    name: 'عصير برتقال طازج',
    price: 25,
    description: 'عصير برتقال طبيعي 100% بدون إضافات',
    category: 'beverages',
    status: 'بارد',
    createdAt: new Date()
  },
  {
    id: '4',
    name: 'حمص بالطحينة',
    price: 35,
    description: 'حمص كريمي مع الطحينة وزيت الزيتون',
    category: 'appetizers',
    status: 'بارد',
    createdAt: new Date()
  },
  {
    id: '5',
    name: 'كنافة نابلسية',
    price: 45,
    description: 'كنافة طازجة بالجبن والقطر',
    category: 'desserts',
    status: 'ساخن',
    createdAt: new Date()
  },
  {
    id: '6',
    name: 'سلطة فتوش',
    price: 30,
    description: 'سلطة خضار مشكلة مع الخبز المحمص والسماق',
    category: 'salads',
    status: 'بارد',
    createdAt: new Date()
  }
];

export class ProductService {
  static getProducts(): Product[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored).map((p: any) => ({
        ...p,
        createdAt: new Date(p.createdAt)
      }));
    }
    
    // Initialize with sample data
    this.saveProducts(sampleProducts);
    return sampleProducts;
  }

  static saveProducts(products: Product[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }

  static addProduct(product: Omit<Product, 'id' | 'createdAt'>): Product {
    const products = this.getProducts();
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    
    products.push(newProduct);
    this.saveProducts(products);
    return newProduct;
  }

  static getProductsByCategory(categoryId: string): Product[] {
    return this.getProducts().filter(product => product.category === categoryId);
  }

  static getCategoryName(categoryId: string): string {
    const category = CATEGORIES.find(cat => cat.id === categoryId);
    return category?.name || categoryId;
  }

  static deleteProduct(productId: string): void {
    const products = this.getProducts().filter(p => p.id !== productId);
    this.saveProducts(products);
  }
}
