import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductGrid from '@/components/ProductGrid';
import { useToast } from '@/hooks/use-toast';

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

const mockProducts: Product[] = [
  {
    id: 1,
    name: "Samsung 55\" 4K Smart TV",
    price: 399.99,
    originalPrice: 599.99,
    rating: 4.5,
    reviews: 1234,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop&crop=center",
    category: "Electronics"
  },
  {
    id: 2,
    name: "Apple iPhone 15 Pro",
    price: 999.99,
    rating: 4.8,
    reviews: 856,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop&crop=center",
    category: "Electronics"
  },
  {
    id: 3,
    name: "Nike Air Max 270",
    price: 89.99,
    originalPrice: 120.00,
    rating: 4.6,
    reviews: 432,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop&crop=center",
    category: "Fashion"
  },
  {
    id: 4,
    name: "Instant Pot Duo 7-in-1",
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.7,
    reviews: 2156,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop&crop=center",
    category: "Home & Garden"
  },
  {
    id: 5,
    name: "Dyson V15 Cordless Vacuum",
    price: 449.99,
    originalPrice: 549.99,
    rating: 4.4,
    reviews: 678,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
    category: "Home & Garden"
  },
  {
    id: 6,
    name: "Organic Bananas",
    price: 2.99,
    rating: 4.2,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop&crop=center",
    category: "Groceries"
  },
  {
    id: 7,
    name: "LEGO Creator Expert Set",
    price: 199.99,
    rating: 4.8,
    reviews: 345,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center",
    category: "Toys"
  },
  {
    id: 8,
    name: "Car Floor Mats",
    price: 49.99,
    rating: 4.3,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=400&fit=crop&crop=center",
    category: "Automotive"
  }
];

const Category = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [cartItems, setCartItems] = useState(0);
  const [imageErrors, setImageErrors] = useState<{ [key: number]: boolean }>({});
  const { toast } = useToast();

  const categoryProducts = mockProducts.filter(
    product => product.category.toLowerCase().replace(/\s+/g, '-') === categoryName
  );

  const displayCategory = categoryName?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Category';

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => prev + 1);
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleImageError = (productId: number) => {
    setImageErrors(prev => ({ ...prev, [productId]: true }));
  };

  const getImageFallback = (category: string) => {
    const fallbacks: { [key: string]: string } = {
      'Electronics': '📺',
      'Fashion': '👟',
      'Home & Garden': '🏠',
      'Groceries': '🍌',
      'Toys': '🧱',
      'Automotive': '🚗'
    };
    return fallbacks[category] || '📦';
  };

  return (
    <div className="min-h-screen bg-white">
      <Header cartItems={cartItems} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-6">
          <Link to="/" className="text-blue-600 hover:underline">Home</Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-900">{displayCategory}</span>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{displayCategory}</h1>
          <p className="text-gray-600">
            {categoryProducts.length} products found
          </p>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {categoryProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200 p-4">
                <div className="relative mb-4">
                  <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                    {imageErrors[product.id] ? (
                      <span className="text-4xl">{getImageFallback(product.category)}</span>
                    ) : (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover rounded-lg"
                        onError={() => handleImageError(product.id)}
                        loading="lazy"
                      />
                    )}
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
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">No products found</h2>
            <p className="text-gray-600 mb-6">Try browsing other categories</p>
            <Link to="/">
              <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md">
                Browse All Products
              </button>
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Category;