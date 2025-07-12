import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

interface Product {
  _id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  imageUrl?: string;
}

const Index = () => {
  const [cartItems, setCartItems] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("authToken")
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const backendUrl =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  useEffect(() => {
    const onStorage = () => setIsLoggedIn(!!localStorage.getItem("authToken"));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("authToken"));
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${backendUrl}/api/user/products`);
        const data = await response.json();

        if (!data.success) {
          throw new Error("Failed to load products");
        }

        const mappedProducts: Product[] = data.products.map((prod: any) => ({
          _id: prod._id,
          name: prod.name,
          price: prod.discountedPrice,
          originalPrice: prod.price,
          rating: prod.ratings,
          reviews: prod.numOfReviews,
          image: "🛍️",
          category: prod.category,
          imageUrl: prod.images?.[0]?.url ?? "",
        }));

        setProducts(mappedProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
        toast({
          title: "Error",
          description: "Could not load products. Please try again later.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [backendUrl, toast]);

  const handleAddToCart = async (product: Product) => {
    if (!isLoggedIn) {
      toast({
        title: "Please sign in",
        description: "You need to be signed in to add items to your cart.",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch(`${backendUrl}/api/user/add-to-cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: localStorage.getItem("authToken"),
          productId: product._id,
          quantity: 1,
        }),
      });

      if (!response.ok) throw new Error("Failed to add item to cart");

      setCartItems((prev) => prev + 1);
      toast({
        title: "Added to cart!",
        description: `${product.name} has been added to your cart.`,
      });
    } catch (error) {
      console.error("Error adding item to cart:", error);
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header cartItems={cartItems} />

      {isLoggedIn && (
        <div className="bg-green-100 text-green-800 text-center py-2 font-semibold">
          Welcome! You are signed in.
        </div>
      )}

      <Hero />

      <div id="categories-section">
        <Categories />
      </div>

      <div id="products-section">
        {loading ? (
          <div className="text-center py-10 text-gray-500">
            Loading products...
          </div>
        ) : (
          <ProductGrid products={products} onAddToCart={handleAddToCart} />
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Index;
