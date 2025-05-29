
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  status: 'ساخن' | 'بارد' | 'أكل';
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export const CATEGORIES: Category[] = [
  { id: 'main-dishes', name: 'الأطباق الرئيسية', description: 'أطباق شهية ومشبعة' },
  { id: 'appetizers', name: 'المقبلات', description: 'مقبلات لذيذة لبدء الوجبة' },
  { id: 'beverages', name: 'المشروبات', description: 'مشروبات منعشة وساخنة' },
  { id: 'desserts', name: 'الحلويات', description: 'حلويات شرقية وغربية' },
  { id: 'salads', name: 'السلطات', description: 'سلطات طازجة وصحية' }
];

export const STATUSES = ['ساخن', 'بارد', 'أكل'] as const;
