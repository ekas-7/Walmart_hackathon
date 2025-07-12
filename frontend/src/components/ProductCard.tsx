import React from "react";
import { Star, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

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

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  // Generate appropriate Unsplash image URL based on product category/name
  const getProductImageUrl = (product: Product) => {
    if (product.imageUrl) return product.imageUrl;

    const productName = product.name.toLowerCase();
    const category = product.category.toLowerCase();

    // Image mapping based on product name and category
    const imageMap: Record<string, string> = {
      // Electronics
      tv: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400&h=400&fit=crop",
      television:
        "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400&h=400&fit=crop",
      samsung:
        "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=400&h=400&fit=crop",
      iphone:
        "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop",
      smartphone:
        "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop",
      phone:
        "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop",
      laptop:
        "https://images.unsplash.com/photo-1593642634402-b0eb5e2eebc9?w=400&h=400&fit=crop",
      headphones:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      camera:
        "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=400&h=400&fit=crop",

      // Clothing & Fashion
      nike: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
      shoes:
        "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop",
      sneakers:
        "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop",
      "t-shirt":
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      jeans:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
      dress:
        "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=400&h=400&fit=crop",

      // Home & Kitchen
      "instant pot":
        "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400&h=400&fit=crop",
      pot: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400&h=400&fit=crop",
      vacuum:
        "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?w=400&h=400&fit=crop",
      dyson:
        "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?w=400&h=400&fit=crop",
      furniture:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop",
      sofa: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop",

      // Grocery
      banana:
        "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop",
      fruit:
        "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=400&fit=crop",
      apple:
        "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=400&fit=crop",
      vegetable:
        "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop",

      // Toys
      lego: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop",
      toy: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&h=400&fit=crop",

      // Automotive
      car: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=400&h=400&fit=crop",
      automotive:
        "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=400&h=400&fit=crop",
    };

    // Try to find a match in product name first
    for (const [key, url] of Object.entries(imageMap)) {
      if (productName.includes(key)) {
        return url;
      }
    }

    // Fallback to category-based images
    if (category.includes("electronics")) {
      return "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=400&fit=crop";
    } else if (category.includes("clothing") || category.includes("fashion")) {
      return "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=400&fit=crop";
    } else if (category.includes("home") || category.includes("kitchen")) {
      return "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=400&h=400&fit=crop";
    } else if (category.includes("grocery") || category.includes("food")) {
      return "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop";
    } else if (category.includes("toy") || category.includes("game")) {
      return "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&h=400&fit=crop";
    } else if (category.includes("beauty") || category.includes("cosmetic")) {
      return "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop";
    } else if (category.includes("book") || category.includes("stationery")) {
      return "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop";
    }

    // Default fallback image
    return "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop";
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200 p-4">
      <div className="relative mb-4">
        <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
          <img
            src={getProductImageUrl(product)}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback to emoji if image fails to load
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
              target.nextElementSibling?.classList.remove("hidden");
            }}
          />
          <span className="text-4xl hidden">{product.image}</span>
        </div>
        {discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            -{discount}%
          </div>
        )}
      </div>

      <div className="space-y-2">
        <p className="text-sm text-gray-500 uppercase tracking-wide">
          {product.category}
        </p>
        <h3 className="font-semibold text-gray-900 line-clamp-2 min-h-[3rem]">
          {product.name}
        </h3>

        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.floor(product.rating)
                  ? "text-yellow-400 fill-current"
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className="text-sm text-gray-600 ml-1">
            ({product.reviews})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <Button
          onClick={() => onAddToCart(product)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-3"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add to cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
