
import { useState } from 'react';
import { CategoryService } from '@/services/categoryService';
import { Category } from '@/types/restaurant';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2 } from 'lucide-react';

interface CategoryManagerProps {
  categories: Category[];
  onCategoriesChange: () => void;
}

const CategoryManager = ({ categories, onCategoriesChange }: CategoryManagerProps) => {
  const { toast } = useToast();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast({
        title: "خطأ في البيانات",
        description: "يرجى إدخال اسم التصنيف",
        variant: "destructive"
      });
      return;
    }

    try {
      CategoryService.addCategory({
        name: formData.name.trim(),
        description: formData.description.trim()
      });

      toast({
        title: "تم بنجاح!",
        description: `تم إضافة التصنيف "${formData.name}"`,
      });

      setFormData({ name: '', description: '' });
      setShowAddForm(false);
      onCategoriesChange();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إضافة التصنيف",
        variant: "destructive"
      });
    }
  };

  const handleDelete = (categoryId: string, categoryName: string) => {
    try {
      CategoryService.deleteCategory(categoryId);
      toast({
        title: "تم الحذف",
        description: `تم حذف التصنيف "${categoryName}"`,
      });
      onCategoriesChange();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حذف التصنيف",
        variant: "destructive"
      });
    }
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-restaurant-brown flex items-center gap-2">
          إدارة التصنيفات
        </CardTitle>
        <CardDescription>
          يمكنك إضافة تصنيفات جديدة أو حذف التصنيفات الموجودة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* عرض التصنيفات الحالية */}
          <div className="grid gap-2">
            <h4 className="font-semibold text-restaurant-brown">التصنيفات الحالية:</h4>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center gap-2 bg-restaurant-gold/20 px-3 py-1 rounded-full"
                >
                  <span className="text-sm">{category.name}</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(category.id, category.name)}
                    className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* زر إضافة تصنيف جديد */}
          {!showAddForm && (
            <Button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2"
              variant="outline"
            >
              <Plus className="w-4 h-4" />
              إضافة تصنيف جديد
            </Button>
          )}

          {/* نموذج إضافة التصنيف */}
          {showAddForm && (
            <form onSubmit={handleSubmit} className="space-y-4 border rounded-lg p-4 bg-gray-50">
              <div className="space-y-2">
                <Label htmlFor="categoryName" className="text-sm font-semibold">
                  اسم التصنيف *
                </Label>
                <Input
                  id="categoryName"
                  type="text"
                  placeholder="مثال: المقبلات الباردة"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="categoryDescription" className="text-sm font-semibold">
                  الوصف (اختياري)
                </Label>
                <Textarea
                  id="categoryDescription"
                  placeholder="وصف مختصر للتصنيف..."
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="min-h-[80px]"
                />
              </div>

              <div className="flex gap-2">
                <Button type="submit" size="sm">
                  إضافة التصنيف
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setShowAddForm(false);
                    setFormData({ name: '', description: '' });
                  }}
                >
                  إلغاء
                </Button>
              </div>
            </form>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CategoryManager;
