import { DemoProduct, ProductsResponse } from "../types/chatbot";

// Demo product database for the chatbot - matches API format
export const DEMO_PRODUCTS_RESPONSE: ProductsResponse = {
  success: true,
  count: 20,
  totalProducts: 24,
  totalPages: 2,
  currentPage: 1,
  products: [
    {
      _id: "68702f256723476b04c968a8",
      name: "MacBook Pro 16-inch M3",
      description:
        "Powerful laptop with M3 chip, Liquid Retina XDR display, and all-day battery life",
      price: 2499,
      discountedPrice: 2299,
      stock: 12,
      category: "Electronics",
      brand: "Apple",
      images: [
        {
          _id: "6872718efdf15b135a510ec2",
          public_id: "macbook_pro_1",
          url: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=500&fit=crop",
        },
        {
          _id: "6872718efdf15b135a510ec3",
          public_id: "macbook_pro_2",
          url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop",
        },
        {
          _id: "6872718efdf15b135a510ec4",
          public_id: "macbook_pro_3",
          url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
        },
      ],
      ratings: 4.9,
      numOfReviews: 67,
      reviews: [],
      isFeatured: true,
      createdAt: "2024-01-25T00:00:00.000Z",
    },
    {
      _id: "68702f136723476b04c968a7",
      name: "Samsung Galaxy S24 Ultra",
      description:
        "Premium Android smartphone with S Pen, 200MP camera, and AI features",
      price: 1299,
      discountedPrice: 1199,
      stock: 18,
      category: "Electronics",
      brand: "Samsung",
      images: [
        {
          _id: "6872718efdf15b135a510ec5",
          public_id: "samsung_s24_1",
          url: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&h=500&fit=crop",
        },
        {
          _id: "6872718efdf15b135a510ec6",
          public_id: "samsung_s24_2",
          url: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&h=500&fit=crop",
        },
        {
          _id: "6872718efdf15b135a510ec7",
          public_id: "samsung_s24_3",
          url: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&h=500&fit=crop",
        },
      ],
      ratings: 4.7,
      numOfReviews: 89,
      reviews: [],
      isFeatured: true,
      createdAt: "2024-01-20T00:00:00.000Z",
    },
    {
      _id: "68702ef56723476b04c968a6",
      name: "iPhone 15 Pro Max",
      description:
        "The most advanced iPhone with A17 Pro chip, titanium design, and professional camera system",
      price: 1199,
      discountedPrice: 1099,
      stock: 25,
      category: "Electronics",
      brand: "Apple",
      images: [
        {
          _id: "6872718efdf15b135a510ec8",
          public_id: "iphone15_1",
          url: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop",
        },
        {
          _id: "6872718efdf15b135a510ec9",
          public_id: "iphone15_2",
          url: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop&crop=entropy",
        },
        {
          _id: "6872718efdf15b135a510eca",
          public_id: "iphone15_3",
          url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop",
        },
      ],
      ratings: 4.8,
      numOfReviews: 124,
      reviews: [],
      isFeatured: true,
      createdAt: "2024-01-15T00:00:00.000Z",
    },
    {
      _id: "6870308e6723476b04c968b8",
      name: "Allbirds Tree Runners",
      description:
        "Comfortable and sustainable running shoes made from eucalyptus tree fiber",
      price: 98,
      discountedPrice: 79,
      stock: 84,
      category: "Footwear",
      brand: "Allbirds",
      images: [
        {
          _id: "6872718efdf15b135a510ecb",
          public_id: "allbirds_runners_1",
          url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop",
        },
        {
          _id: "6872718efdf15b135a510ecc",
          public_id: "allbirds_runners_2",
          url: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&h=500&fit=crop",
        },
        {
          _id: "6872718efdf15b135a510ecd",
          public_id: "allbirds_runners_3",
          url: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&h=500&fit=crop",
        },
      ],
      ratings: 4.2,
      numOfReviews: 203,
      reviews: [],
      isFeatured: true,
      createdAt: "2025-07-12T14:30:38.907Z",
    },
    {
      _id: "6870306d6723476b04c968b6",
      name: "Yeti Rambler Tumbler",
      description:
        "Insulated stainless steel tumbler that keeps drinks hot or cold",
      price: 39,
      discountedPrice: 32,
      stock: 156,
      category: "Home & Kitchen",
      brand: "Yeti",
      images: [
        {
          _id: "6872718efdf15b135a510ece",
          public_id: "yeti_tumbler_1",
          url: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=500&fit=crop",
        },
        {
          _id: "6872718efdf15b135a510ecf",
          public_id: "yeti_tumbler_2",
          url: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500&h=500&fit=crop",
        },
        {
          _id: "6872718efdf15b135a510ed0",
          public_id: "yeti_tumbler_3",
          url: "https://images.unsplash.com/photo-1506629905607-47b9eee35c9c?w=500&h=500&fit=crop",
        },
      ],
      ratings: 4.8,
      numOfReviews: 312,
      reviews: [],
      isFeatured: true,
      createdAt: "2025-07-12T14:30:38.907Z",
    },
    {
      _id: "68702ff06723476b04c968ae",
      name: "KitchenAid Stand Mixer",
      description:
        "Professional-grade stand mixer with 5-quart bowl and multiple attachments",
      price: 349,
      discountedPrice: 299,
      stock: 32,
      category: "Home & Kitchen",
      brand: "KitchenAid",
      images: [
        {
          _id: "6872718efdf15b135a510ed1",
          public_id: "kitchenaid_mixer_1",
          url: "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=500&h=500&fit=crop",
        },
        {
          _id: "6872718efdf15b135a510ed2",
          public_id: "kitchenaid_mixer_2",
          url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop",
        },
        {
          _id: "6872718efdf15b135a510ed3",
          public_id: "kitchenaid_mixer_3",
          url: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=500&fit=crop",
        },
      ],
      ratings: 4.7,
      numOfReviews: 189,
      reviews: [],
      isFeatured: false,
      createdAt: "2025-07-12T14:30:38.907Z",
    },
  ],
};

// Extract just the products array for easy access
export const DEMO_PRODUCTS: DemoProduct[] = DEMO_PRODUCTS_RESPONSE.products;

// Interface for search filters
export interface SearchFilters {
  maxPrice?: number;
  minPrice?: number;
  category?: string;
  brand?: string;
  diabeticFriendly?: boolean;
  minRating?: number;
  inStock?: boolean;
}

// Enhanced search function with better logic
export function searchProducts(
  query: string,
  filters?: SearchFilters,
  options?: {
    limit?: number;
    sortBy?: "price" | "rating" | "name" | "relevance";
    sortOrder?: "asc" | "desc";
  }
): DemoProduct[] {
  // Handle empty query
  if (!query || query.trim() === "") {
    return applyFiltersAndSort(DEMO_PRODUCTS, filters, options);
  }

  const searchTerm = query.toLowerCase().trim();
  const searchTerms = searchTerm.split(/\s+/); // Split by whitespace for multi-word search

  // Search with relevance scoring
  const searchResults = DEMO_PRODUCTS.map((product) => {
    let score = 0;
    const name = product.name.toLowerCase();
    const description = product.description.toLowerCase();
    const category = product.category.toLowerCase();
    const brand = product.brand.toLowerCase();

    // Exact match in name gets highest score
    if (name === searchTerm) score += 100;
    else if (name.includes(searchTerm)) score += 50;

    // Partial matches in name
    searchTerms.forEach((term) => {
      if (name.includes(term)) score += 30;
    });

    // Matches in description
    if (description.includes(searchTerm)) score += 20;
    searchTerms.forEach((term) => {
      if (description.includes(term)) score += 10;
    });

    // Matches in category and brand
    if (category.includes(searchTerm)) score += 25;
    if (brand.includes(searchTerm)) score += 25;

    searchTerms.forEach((term) => {
      if (category.includes(term)) score += 15;
      if (brand.includes(term)) score += 15;
    });

    return { product, score };
  })
    .filter((result) => result.score > 0) // Only include products with matches
    .sort((a, b) => b.score - a.score) // Sort by relevance
    .map((result) => result.product);

  return applyFiltersAndSort(searchResults, filters, options);
}

// Apply filters and sorting
function applyFiltersAndSort(
  products: DemoProduct[],
  filters?: SearchFilters,
  options?: {
    limit?: number;
    sortBy?: "price" | "rating" | "name" | "relevance";
    sortOrder?: "asc" | "desc";
  }
): DemoProduct[] {
  let results = [...products];

  // Apply filters
  if (filters) {
    if (filters.maxPrice !== undefined) {
      results = results.filter(
        (p) => (p.discountedPrice || p.price) <= filters.maxPrice!
      );
    }

    if (filters.minPrice !== undefined) {
      results = results.filter(
        (p) => (p.discountedPrice || p.price) >= filters.minPrice!
      );
    }

    if (filters.category) {
      results = results.filter((p) =>
        p.category.toLowerCase().includes(filters.category!.toLowerCase())
      );
    }

    if (filters.brand) {
      results = results.filter((p) =>
        p.brand.toLowerCase().includes(filters.brand!.toLowerCase())
      );
    }

    if (filters.diabeticFriendly) {
      results = results.filter((p) => p.isDiabeticFriendly === true);
    }

    if (filters.minRating !== undefined) {
      results = results.filter((p) => p.ratings >= filters.minRating!);
    }

    if (filters.inStock) {
      results = results.filter((p) => p.stock > 0);
    }
  }

  // Apply sorting
  if (options?.sortBy && options.sortBy !== "relevance") {
    results.sort((a, b) => {
      let aValue: number | string;
      let bValue: number | string;

      switch (options.sortBy) {
        case "price":
          aValue = a.discountedPrice || a.price;
          bValue = b.discountedPrice || b.price;
          break;
        case "rating":
          aValue = a.ratings;
          bValue = b.ratings;
          break;
        case "name":
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        default:
          return 0;
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return options.sortOrder === "desc"
          ? bValue.localeCompare(aValue)
          : aValue.localeCompare(bValue);
      }

      const numA = aValue as number;
      const numB = bValue as number;
      return options.sortOrder === "desc" ? numB - numA : numA - numB;
    });
  }

  // Apply limit
  const limit = options?.limit || 10;
  return results.slice(0, limit);
}

// Get product by ID with validation
export function getProductById(id: string): DemoProduct | null {
  if (!id || typeof id !== "string") {
    return null;
  }
  return DEMO_PRODUCTS.find((p) => p._id === id) || null;
}

// Get products by category with validation
export function getProductsByCategory(category: string): DemoProduct[] {
  if (!category || typeof category !== "string") {
    return [];
  }
  return DEMO_PRODUCTS.filter((p) =>
    p.category.toLowerCase().includes(category.toLowerCase())
  );
}

// Get diabetic-friendly products
export function getDiabeticFriendlyProducts(): DemoProduct[] {
  return DEMO_PRODUCTS.filter((p) => p.isDiabeticFriendly === true);
}

// Get featured products
export function getFeaturedProducts(): DemoProduct[] {
  return DEMO_PRODUCTS.filter((p) => p.isFeatured === true);
}

// Get products by brand with validation
export function getProductsByBrand(brand: string): DemoProduct[] {
  if (!brand || typeof brand !== "string") {
    return [];
  }
  return DEMO_PRODUCTS.filter((p) =>
    p.brand.toLowerCase().includes(brand.toLowerCase())
  );
}

// Get products by price range
export function getProductsByPriceRange(
  minPrice: number,
  maxPrice: number
): DemoProduct[] {
  if (minPrice < 0 || maxPrice < 0 || minPrice > maxPrice) {
    return [];
  }
  return DEMO_PRODUCTS.filter((p) => {
    const price = p.discountedPrice || p.price;
    return price >= minPrice && price <= maxPrice;
  });
}

// Get products by rating threshold
export function getProductsByRating(minRating: number): DemoProduct[] {
  if (minRating < 0 || minRating > 5) {
    return [];
  }
  return DEMO_PRODUCTS.filter((p) => p.ratings >= minRating);
}

// Get available products (in stock)
export function getAvailableProducts(): DemoProduct[] {
  return DEMO_PRODUCTS.filter((p) => p.stock > 0);
}

// Enhanced API response with proper pagination
export function getProductsApiResponse(
  query?: string,
  page = 1,
  limit = 10,
  filters?: SearchFilters,
  sortBy?: "price" | "rating" | "name" | "relevance",
  sortOrder?: "asc" | "desc"
): ProductsResponse {
  // Validate pagination parameters
  const validPage = Math.max(1, Math.floor(page));
  const validLimit = Math.min(50, Math.max(1, Math.floor(limit))); // Max 50 items per page

  // Get filtered products
  const allFilteredProducts = query
    ? searchProducts(query, filters, { sortBy, sortOrder, limit: undefined })
    : applyFiltersAndSort(DEMO_PRODUCTS, filters, {
        sortBy,
        sortOrder,
        limit: undefined,
      });

  // Calculate pagination
  const totalProducts = allFilteredProducts.length;
  const totalPages = Math.ceil(totalProducts / validLimit);
  const startIndex = (validPage - 1) * validLimit;
  const endIndex = startIndex + validLimit;
  const paginatedProducts = allFilteredProducts.slice(startIndex, endIndex);

  return {
    success: true,
    count: paginatedProducts.length,
    totalProducts,
    totalPages,
    currentPage: validPage,
    products: paginatedProducts,
  };
}

// Enhanced cart functionality with proper validation
export function addToCart(
  productId: string,
  quantity: number = 1
): { success: boolean; message: string; product?: DemoProduct } {
  // Validate inputs
  if (!productId || typeof productId !== "string") {
    return {
      success: false,
      message: "Invalid product ID",
    };
  }

  if (quantity <= 0 || !Number.isInteger(quantity)) {
    return {
      success: false,
      message: "Quantity must be a positive integer",
    };
  }

  const product = getProductById(productId);

  if (!product) {
    return {
      success: false,
      message: "Product not found",
    };
  }

  if (product.stock <= 0) {
    return {
      success: false,
      message: "Product is out of stock",
    };
  }

  if (product.stock < quantity) {
    return {
      success: false,
      message: `Only ${product.stock} item${
        product.stock === 1 ? "" : "s"
      } available in stock`,
    };
  }

  // In a real app, this would interact with cart state/API
  return {
    success: true,
    message: `${quantity} x ${product.name} ${
      quantity === 1 ? "has" : "have"
    } been added to your cart!`,
    product: product,
  };
}

// Enhanced remove from cart with validation
export function removeFromCart(
  productId: string,
  quantity?: number
): { success: boolean; message: string; product?: DemoProduct } {
  if (!productId || typeof productId !== "string") {
    return {
      success: false,
      message: "Invalid product ID",
    };
  }

  const product = getProductById(productId);

  if (!product) {
    return {
      success: false,
      message: "Product not found",
    };
  }

  const quantityText = quantity && quantity > 1 ? `${quantity} x ` : "";
  const message = quantity
    ? `${quantityText}${product.name} ${
        quantity === 1 ? "has" : "have"
      } been removed from your cart`
    : `${product.name} has been removed from your cart`;

  return {
    success: true,
    message,
    product: product,
  };
}

// Get product recommendations based on category and price range
export function getProductRecommendations(
  productId: string,
  limit: number = 4
): DemoProduct[] {
  const baseProduct = getProductById(productId);
  if (!baseProduct) return [];

  const basePrice = baseProduct.discountedPrice || baseProduct.price;
  const priceRange = basePrice * 0.3; // 30% price range

  return DEMO_PRODUCTS.filter(
    (p) =>
      p._id !== productId &&
      p.category === baseProduct.category &&
      Math.abs((p.discountedPrice || p.price) - basePrice) <= priceRange
  )
    .sort((a, b) => b.ratings - a.ratings)
    .slice(0, limit);
}

// Get low stock products (for admin/inventory management)
export function getLowStockProducts(threshold: number = 10): DemoProduct[] {
  return DEMO_PRODUCTS.filter((p) => p.stock > 0 && p.stock <= threshold);
}

// Get out of stock products
export function getOutOfStockProducts(): DemoProduct[] {
  return DEMO_PRODUCTS.filter((p) => p.stock === 0);
}
