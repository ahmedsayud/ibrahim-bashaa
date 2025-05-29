
import { Link, useLocation } from 'react-router-dom';
import { ChefHat, Menu as MenuIcon, Plus, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="restaurant-gradient text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 space-x-reverse">
            <ChefHat className="w-8 h-8" />
            <span className="font-arabic text-2xl font-bold">ibrahimbashaa</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <Link to="/">
              <Button
                variant={isActive('/') ? 'secondary' : 'ghost'}
                className="text-white hover:bg-white/20"
              >
                <MenuIcon className="w-4 h-4 ml-2" />
                المنيو
              </Button>
            </Link>
            
            <Link to="/manage-products">
              <Button
                variant={isActive('/manage-products') ? 'secondary' : 'ghost'}
                className="text-white hover:bg-white/20"
              >
                <Settings className="w-4 h-4 ml-2" />
                إدارة المنتجات
              </Button>
            </Link>

            <Link to="/add-product">
              <Button
                variant={isActive('/add-product') ? 'secondary' : 'ghost'}
                className="text-white hover:bg-white/20"
              >
                <Plus className="w-4 h-4 ml-2" />
                إضافة منتج
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
