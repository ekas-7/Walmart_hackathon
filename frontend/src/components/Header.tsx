import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Menu, MapPin, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ChatbotToggleButton from './chatbot/ChatbotToggleButton';

interface HeaderProps {
  cartItems: number;
}

const Header = ({ cartItems }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('authToken'));
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleCategoryClick = (category: string) => {
    const categorySlug = category.toLowerCase().replace(/\s+/g, '-');
    navigate(`/category/${categorySlug}`);
  };

  const handleSignIn = () => {
    navigate('/signin');
  };

  const handleSignOut = () => {
    localStorage.removeItem('authToken');
    setIsLoggedIn(false);
    navigate('/');
  };

  // Listen for auth changes (optional, for multi-tab)
  React.useEffect(() => {
    const onStorage = () => setIsLoggedIn(!!localStorage.getItem('authToken'));
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <header className="bg-blue-600 text-white">
      {/* Top banner */}
      <div className="bg-blue-700 py-2 px-4 text-sm text-center">
        Free shipping, arrives in 3+ days
      </div>
      
      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Menu className="h-6 w-6 md:hidden" />
            <Link to="/" className="text-2xl font-bold hover:text-blue-200">
              Walmart
            </Link>
          </div>

          {/* Location */}
          <div className="hidden md:flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4" />
            <div>
              <div className="text-xs opacity-90">Deliver to</div>
              <div className="font-semibold">Sacramento 95829</div>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-2xl">
            <form onSubmit={handleSearch} className="relative">
              <Input
                type="text"
                placeholder="Search everything at Walmart online and in store"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-12 bg-white text-black border-0 rounded-full"
              />
              <Button 
                type="submit"
                size="sm" 
                className="absolute right-1 top-1/2 -translate-y-1/2 bg-yellow-400 hover:bg-yellow-500 text-black rounded-full px-4"
              >
                <Search className="h-4 w-4" />
              </Button>
            </form>
          </div>

          {/* Right side icons */}
          <div className="flex items-center gap-4">
            {!isLoggedIn ? (
              <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2 text-white hover:bg-blue-500" onClick={handleSignIn}>
                <User className="h-5 w-5" />
                <span className="text-sm">Sign In</span>
              </Button>
            ) : (
              <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2 text-white hover:bg-blue-500" onClick={handleSignOut}>
                <User className="h-5 w-5" />
                <span className="text-sm">Sign Out</span>
              </Button>
            )}
            
            {/* AI Chatbot Toggle */}
            <ChatbotToggleButton />
            
            <Link to="/cart">
              <Button variant="ghost" size="sm" className="relative text-white hover:bg-blue-500">
                <ShoppingCart className="h-6 w-6" />
                {cartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartItems}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-blue-500 py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-6 text-sm">
            <span className="font-semibold">Departments</span>
            <button onClick={() => handleCategoryClick('Groceries')} className="hover:underline">
              Groceries
            </button>
            <button onClick={() => handleCategoryClick('Electronics')} className="hover:underline">
              Electronics
            </button>
            <button onClick={() => handleCategoryClick('Home & Garden')} className="hover:underline">
              Home
            </button>
            <button onClick={() => handleCategoryClick('Fashion')} className="hover:underline">
              Fashion
            </button>
            <button onClick={() => handleCategoryClick('Automotive')} className="hover:underline">
              Auto
            </button>
            <button onClick={() => handleCategoryClick('Health & Beauty')} className="hover:underline">
              Pharmacy
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
