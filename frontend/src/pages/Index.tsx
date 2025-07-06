import React, { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';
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
    category: "Home"
  },
  {
    id: 5,
    name: "Dyson V15 Cordless Vacuum",
    price: 449.99,
    originalPrice: 549.99,
    rating: 4.4,
    reviews: 678,
    image: "🧹",
    category: "Home"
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
    category: "Home"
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
  }
];

const Index = () => {
  const [cartItems, setCartItems] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('authToken'));
  const { toast } = useToast();

  React.useEffect(() => {
    const onStorage = () => setIsLoggedIn(!!localStorage.getItem('authToken'));
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  React.useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('authToken'));
  }, []);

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
      {isLoggedIn && (
        <div className="bg-green-100 text-green-800 text-center py-2 font-semibold">Welcome! You are signed in.</div>
      )}
      <Hero />
      <div id="categories-section">
        <Categories />
      </div>
      <div id="products-section">
        <ProductGrid products={mockProducts} onAddToCart={handleAddToCart} />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
