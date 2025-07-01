import { Link, useLocation } from "react-router-dom";
import { ChefHat, Menu as MenuIcon, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white text-black shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 space-x-reverse ">
            <img
              src="/images/logo.webp"
              alt="إبراهيم باشا"
              className="w-100 h-8"
            />
            {/* <ChefHat className="w-8 h-8 text-black" /> */}
            {/* <span className="font-arabic text-2xl font-bold">ibrahimbashaa</span> */}
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <Link to="/">
              <Button
                variant="ghost"
                className={`text-black hover:text-[#ffffff] hover:bg-[#ed7a00] ${
                  isActive("/") ? "text-[#ffffff] bg-[#ed7a00]" : ""
                }`}
              >
                <MenuIcon
                  className={`w-4 h-4 ml-2 ${
                    isActive("/") ? "text-white" : "text-black"
                  } group-hover:text-[#ed7a00]`}
                />
                المنيو
              </Button>
            </Link>

            <Link to="/manage-products">
              <Button
                variant="ghost"
                className={`text-black hover:text-[#ffffff] hover:bg-[#ed7a00] ${
                  isActive("/manage-products")
                    ? "text-[#ffffff] bg-[#ed7a00]"
                    : ""
                }`}
              >
                <Settings
                  className={`w-4 h-4 ml-2 ${
                    isActive("/manage-products") ? "text-white" : "text-black"
                  } group-hover:text-[#ed7a00]`}
                />
                إدارة المنتجات
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
