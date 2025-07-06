
import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { Star } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
}

// Enhanced product database with more searchable items
const allProducts: Product[] = [
  {
    id: 1,
    name: "Samsung 55\" 4K Smart TV",
    price: 399.99,
    originalPrice: 599.99,
    rating: 4.5,
    reviews: 1234,
    image: "📺",
    category: "Electronics"
  },
  {
    id: 2,
    name: "Apple iPhone 15 Pro",
    price: 999.99,
    rating: 4.8,
    reviews: 856,
    image: "📱",
    category: "Electronics"
  },
  {
    id: 3,
    name: "Nike Air Max 270",
    price: 89.99,
    originalPrice: 120.00,
    rating: 4.6,
    reviews: 432,
    image: "👟",
    category: "Fashion"
  },
  {
    id: 4,
    name: "Instant Pot Duo 7-in-1",
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.7,
    reviews: 2156,
    image: "🍲",
    category: "Home & Garden"
  },
  {
    id: 5,
    name: "Dyson V15 Cordless Vacuum",
    price: 449.99,
    originalPrice: 549.99,
    rating: 4.4,
    reviews: 678,
    image: "🧹",
    category: "Home & Garden"
  },
  {
    id: 6,
    name: "Sony WH-1000XM5 Headphones",
    price: 329.99,
    rating: 4.9,
    reviews: 1089,
    image: "🎧",
    category: "Electronics"
  },
  {
    id: 7,
    name: "LEGO Creator Expert Set",
    price: 199.99,
    rating: 4.8,
    reviews: 345,
    image: "🧱",
    category: "Toys"
  },
  {
    id: 8,
    name: "Ninja Foodi Personal Blender",
    price: 59.99,
    originalPrice: 79.99,
    rating: 4.3,
    reviews: 567,
    image: "🥤",
    category: "Home & Garden"
  },
  {
    id: 9,
    name: "Adidas Ultraboost 22",
    price: 119.99,
    originalPrice: 180.00,
    rating: 4.5,
    reviews: 234,
    image: "👟",
    category: "Fashion"
  },
  {
    id: 10,
    name: "iPad Air 5th Generation",
    price: 549.99,
    rating: 4.7,
    reviews: 789,
    image: "📱",
    category: "Electronics"
  },
  {
    id: 11,
    name: "Great Value Whole Milk",
    price: 3.48,
    rating: 4.2,
    reviews: 1523,
    image: "🥛",
    category: "Groceries"
  },
  {
    id: 12,
    name: "Bananas, each",
    price: 0.58,
    rating: 4.5,
    reviews: 892,
    image: "🍌",
    category: "Groceries"
  },
  {
    id: 13,
    name: "Wonder Bread Classic White",
    price: 1.28,
    rating: 4.1,
    reviews: 645,
    image: "🍞",
    category: "Groceries"
  },
  {
    id: 14,
    name: "Tide Laundry Detergent",
    price: 12.97,
    originalPrice: 15.99,
    rating: 4.6,
    reviews: 2341,
    image: "🧴",
    category: "Home & Garden"
  },
  {
    id: 15,
    name: "Charmin Ultra Soft Toilet Paper",
    price: 24.98,
    rating: 4.4,
    reviews: 1876,
    image: "🧻",
    category: "Home & Garden"
  }
];

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [cartItems, setCartItems] = useState(0);
  const { toast } = useToast();

  // Enhanced search logic
  const searchResults = allProducts.filter(product => {
    const searchTerm = query.toLowerCase();
    return (
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      // Add partial matching for better search results
      product.name.toLowerCase().split(' ').some(word => word.includes(searchTerm)) ||
      // Search by price range
      (searchTerm.includes('$') && product.price.toString().includes(searchTerm.replace('$', ''))) ||
      // Search by brand names
      (searchTerm.includes('apple') && product.name.toLowerCase().includes('iphone')) ||
      (searchTerm.includes('samsung') && product.name.toLowerCase().includes('samsung')) ||
      (searchTerm.includes('nike') && product.name.toLowerCase().includes('nike'))
    );
  });

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => prev + 1);
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header cartItems={cartItems} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-6">
          <Link to="/" className="text-blue-600 hover:underline">Home</Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-900">Search Results</span>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Search Results for "{query}"
          </h1>
          <p className="text-gray-600">
            {searchResults.length} {searchResults.length === 1 ? 'product' : 'products'} found
          </p>
          {query && searchResults.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-sm text-gray-500">Popular searches:</span>
              <button className="text-sm text-blue-600 hover:underline">electronics</button>
              <button className="text-sm text-blue-600 hover:underline">groceries</button>
              <button className="text-sm text-blue-600 hover:underline">home</button>
              <button className="text-sm text-blue-600 hover:underline">fashion</button>
            </div>
          )}
        </div>

        {searchResults.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {searchResults.map((product) => (
              <div key={product.id} className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200 p-4">
                <div className="relative mb-4">
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                    <span className="text-4xl">{product.image}</span>
                  </div>
                  {product.originalPrice && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm text-gray-500 uppercase tracking-wide">{product.category}</p>
                  <h3 className="font-semibold text-gray-900 line-clamp-2 min-h-[3rem]">{product.name}</h3>
                  
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="text-sm text-gray-600 ml-1">({product.reviews})</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">No results found</h2>
            <p className="text-gray-600 mb-6">
              {query ? `We couldn't find anything for "${query}". Try searching for something else.` : 'Enter a search term to find products.'}
            </p>
            <div className="space-y-4">
              <p className="text-gray-600">Try searching for:</p>
              <div className="flex flex-wrap justify-center gap-2">
                <Link to="/search?q=electronics" className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm hover:bg-blue-200">
                  Electronics
                </Link>
                <Link to="/search?q=groceries" className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm hover:bg-green-200">
                  Groceries
                </Link>
                <Link to="/search?q=home" className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm hover:bg-yellow-200">
                  Home & Garden
                </Link>
                <Link to="/search?q=fashion" className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm hover:bg-pink-200">
                  Fashion
                </Link>
              </div>
              <Link to="/">
                <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md mt-4">
                  Browse All Products
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default SearchResults;
