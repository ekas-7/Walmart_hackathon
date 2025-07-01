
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
            <div className="absolute right-4 top-4 text-6xl opacity-20">🎆</div>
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
            <div className="absolute right-2 bottom-2 text-4xl opacity-30">🦕</div>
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
            <div className="absolute right-2 bottom-2 text-3xl opacity-30">💄</div>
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
            <div className="absolute right-2 bottom-2 text-3xl opacity-30">✨</div>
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
            <div className="absolute right-2 bottom-2 text-3xl opacity-30">👟</div>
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
            <div className="absolute right-2 bottom-2 text-3xl opacity-30">🏠</div>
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
            <div className="absolute right-2 bottom-2 text-3xl opacity-30">🌿</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
