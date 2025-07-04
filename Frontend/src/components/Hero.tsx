import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const navigate = useNavigate();

  const handleShopCategory = (category: string) => {
    const categorySlug = category.toLowerCase().replace(/\s+/g, '-');
    navigate(`/category/${categorySlug}`);
  };

  return (
    <section className="bg-white py-6">
      <div className="container mx-auto px-4">
        {/* Main promotional grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Main featured deal - July 4th */}
          <div className="lg:col-span-2 bg-gradient-to-r from-blue-200 to-blue-300 rounded-lg p-6 relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-sm text-blue-800 mb-2">Get it in as fast as an hour*</p>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
                July 4th faves
              </h2>
              <p className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">
                from $1.98
              </p>
              <Button 
                onClick={() => handleShopCategory('Home & Garden')}
                className="bg-white text-blue-900 hover:bg-gray-100 border-2 border-blue-900 rounded-full px-6"
              >
                Shop now
              </Button>
              <div className="mt-4 flex items-center gap-2">
                <span className="bg-yellow-400 text-black px-2 py-1 rounded text-sm font-semibold">
                  ⚡ Express Delivery
                </span>
              </div>
            </div>
            <div className="absolute right-0 top-0 w-32 h-32 opacity-20">
              <img 
                src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=128&h=128&fit=crop&crop=center" 
                alt="Fireworks" 
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          {/* Jurassic World promotion */}
          <div className="bg-gradient-to-br from-green-200 to-blue-200 rounded-lg p-6 relative overflow-hidden">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              New Jurassic World movie
            </h3>
            <Button 
              onClick={() => handleShopCategory('Toys')}
              variant="outline"
              className="bg-transparent border-gray-800 text-gray-800 hover:bg-white/20 rounded-full"
            >
              Shop toys & more
            </Button>
            <div className="absolute right-0 bottom-0 w-20 h-20 opacity-40">
              <img 
                src="https://images.unsplash.com/photo-1518594023345-49064cd3a825?w=80&h=80&fit=crop&crop=center" 
                alt="Dinosaur toy" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Premium beauty */}
          <div className="bg-gradient-to-br from-pink-200 to-purple-200 rounded-lg p-6 relative overflow-hidden">
            <h3 className="text-xl font-bold text-gray-800 mb-1">
              Premium beauty.
            </h3>
            <p className="text-lg font-semibold text-gray-700 mb-3">Victoria's Secret.</p>
            <Button 
              onClick={() => handleShopCategory('Health & Beauty')}
              variant="outline"
              className="bg-transparent border-gray-800 text-gray-800 hover:bg-white/20 rounded-full"
            >
              Shop now
            </Button>
            <div className="absolute right-0 bottom-0 w-16 h-16 opacity-40">
              <img 
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=64&h=64&fit=crop&crop=center" 
                alt="Beauty products" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Secondary promotional grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Hot new beauty */}
          <div className="bg-gradient-to-br from-orange-100 to-pink-100 rounded-lg p-6 relative overflow-hidden">
            <h3 className="text-xl font-bold text-gray-800 mb-1">
              Hot, new beauty
            </h3>
            <p className="text-lg font-semibold text-gray-700 mb-3">from $10</p>
            <Button 
              onClick={() => handleShopCategory('Health & Beauty')}
              variant="outline"
              className="bg-transparent border-gray-800 text-gray-800 hover:bg-white/20 rounded-full text-sm"
            >
              Shop now
            </Button>
            <div className="absolute right-0 bottom-0 w-16 h-16 opacity-40">
              <img 
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=64&h=64&fit=crop&crop=center" 
                alt="Cosmetics" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Hot new arrivals */}
          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-lg p-6 text-white relative overflow-hidden">
            <h3 className="text-xl font-bold mb-3">
              Hot new arrivals
            </h3>
            <Button 
              onClick={() => handleShopCategory('Fashion')}
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white/20 rounded-full text-sm"
            >
              Shop now
            </Button>
            <div className="absolute right-0 bottom-0 w-16 h-16 opacity-40">
              <img 
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=64&h=64&fit=crop&crop=center" 
                alt="Sneakers" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Up to 50% off */}
          <div className="bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-lg p-6 relative overflow-hidden">
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Up to 50% off
            </h3>
            <Button 
              onClick={() => handleShopCategory('Home & Garden')}
              variant="outline"
              className="bg-transparent border-gray-800 text-gray-800 hover:bg-white/20 rounded-full text-sm"
            >
              Shop now
            </Button>
            <div className="absolute right-0 bottom-0 w-16 h-16 opacity-40">
              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=64&h=64&fit=crop&crop=center" 
                alt="Home decor" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Summer home trends */}
          <div className="bg-gradient-to-br from-blue-300 to-blue-400 rounded-lg p-6 text-white relative overflow-hidden">
            <h3 className="text-xl font-bold mb-1">
              Summer home trends
            </h3>
            <p className="text-lg font-semibold mb-3">from $6</p>
            <Button 
              onClick={() => handleShopCategory('Home & Garden')}
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white/20 rounded-full text-sm"
            >
              Shop home
            </Button>
            <div className="absolute right-0 bottom-0 w-16 h-16 opacity-40">
              <img 
                src="https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=64&h=64&fit=crop&crop=center" 
                alt="Plants" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;