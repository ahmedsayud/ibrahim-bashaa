
import { Product } from '@/types/restaurant';
import { ProductService } from '@/services/productService';
import { Badge } from '@/components/ui/badge';
import { Thermometer, Snowflake, Utensils } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ساخن':
        return <Thermometer className="w-4 h-4 text-red-500" />;
      case 'بارد':
        return <Snowflake className="w-4 h-4 text-blue-500" />;
      case 'أكل':
        return <Utensils className="w-4 h-4 text-green-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ساخن':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'بارد':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'أكل':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="restaurant-card p-6 animate-fade-in">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-bold text-xl text-restaurant-brown font-arabic">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <Badge className={`${getStatusColor(product.status)} flex items-center gap-1`}>
            {getStatusIcon(product.status)}
            {product.status}
          </Badge>
        </div>
      </div>

      <p className="text-gray-600 mb-4 leading-relaxed">
        {product.description}
      </p>

      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-restaurant-gold">
            {product.price} جنيه
          </span>
          <span className="text-sm text-gray-500">
            {ProductService.getCategoryName(product.category)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
