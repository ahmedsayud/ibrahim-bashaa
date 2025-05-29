
import { CategoryService } from '@/services/categoryService';
import { Button } from '@/components/ui/button';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (categoryId: string | null) => void;
}

const CategoryFilter = ({ selectedCategory, onCategoryChange }: CategoryFilterProps) => {
  const categories = CategoryService.getCategories();

  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-3 justify-center">
        <Button
          onClick={() => onCategoryChange(null)}
          className={`category-btn ${selectedCategory === null ? 'active' : ''}`}
          variant="outline"
        >
          عرض الكل
        </Button>
        
        {categories.map((category) => (
          <Button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            variant="outline"
          >
            {category.name}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
