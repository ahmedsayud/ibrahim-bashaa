
import { Category } from '@/types/restaurant';

const STORAGE_KEY = 'restaurant_categories';

// التصنيفات الافتراضية
const defaultCategories: Category[] = [
  { id: 'main-dishes', name: 'الأطباق الرئيسية', description: 'أطباق شهية ومشبعة' },
  { id: 'appetizers', name: 'المقبلات', description: 'مقبلات لذيذة لبدء الوجبة' },
  { id: 'beverages', name: 'المشروبات', description: 'مشروبات منعشة وساخنة' },
  { id: 'desserts', name: 'الحلويات', description: 'حلويات شرقية وغربية' },
  { id: 'salads', name: 'السلطات', description: 'سلطات طازجة وصحية' }
];

export class CategoryService {
  static getCategories(): Category[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    
    // تهيئة التصنيفات الافتراضية
    this.saveCategories(defaultCategories);
    return defaultCategories;
  }

  static saveCategories(categories: Category[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  }

  static addCategory(category: Omit<Category, 'id'>): Category {
    const categories = this.getCategories();
    const newCategory: Category = {
      ...category,
      id: Date.now().toString()
    };
    
    categories.push(newCategory);
    this.saveCategories(categories);
    return newCategory;
  }

  static deleteCategory(categoryId: string): void {
    const categories = this.getCategories().filter(c => c.id !== categoryId);
    this.saveCategories(categories);
  }

  static getCategoryName(categoryId: string): string {
    const category = this.getCategories().find(cat => cat.id === categoryId);
    return category?.name || categoryId;
  }
}
