import { DemoProduct } from '../types/chatbot';

// Demo product database for the chatbot
export const DEMO_PRODUCTS: DemoProduct[] = [
  // Dairy & Milk
  {
    id: '1',
    name: 'Organic Whole Milk (1 Gallon)',
    price: 4.99,
    category: 'Dairy',
    description: 'Fresh organic whole milk from grass-fed cows',
    isDiabeticFriendly: false,
    nutritionInfo: { sugar: 12, carbs: 12, fiber: 0 }
  },
  {
    id: '2',
    name: 'Almond Milk Unsweetened (64 oz)',
    price: 3.49,
    category: 'Dairy Alternatives',
    description: 'Unsweetened almond milk, great for diabetics',
    isDiabeticFriendly: true,
    nutritionInfo: { sugar: 0, carbs: 1, fiber: 1 }
  },
  
  // Electronics & Gaming
  {
    id: '10',
    name: 'Gaming PC - RTX 4070 Build',
    price: 1299.99,
    category: 'Electronics',
    description: 'High-performance gaming PC with RTX 4070, 16GB RAM, 1TB SSD'
  },
  {
    id: '11',
    name: 'Gaming Laptop - ASUS ROG',
    price: 899.99,
    category: 'Electronics',
    description: 'ASUS ROG gaming laptop with RTX 3060, perfect for gaming'
  },
  {
    id: '12',
    name: 'Wireless Gaming Mouse',
    price: 79.99,
    category: 'Electronics',
    description: 'High-precision wireless gaming mouse with RGB lighting'
  },
  
  // Healthy Foods
  {
    id: '20',
    name: 'Sugar-Free Chocolate Cookies',
    price: 5.99,
    category: 'Snacks',
    description: 'Delicious sugar-free chocolate chip cookies',
    isDiabeticFriendly: true,
    nutritionInfo: { sugar: 0, carbs: 8, fiber: 3 }
  },
  {
    id: '21',
    name: 'Greek Yogurt Plain',
    price: 4.49,
    category: 'Dairy',
    description: 'High-protein Greek yogurt, no added sugars',
    isDiabeticFriendly: true,
    nutritionInfo: { sugar: 6, carbs: 9, fiber: 0 }
  },
  {
    id: '22',
    name: 'Almonds Raw (1 lb)',
    price: 8.99,
    category: 'Nuts',
    description: 'Raw almonds, perfect for diabetic snacking',
    isDiabeticFriendly: true,
    nutritionInfo: { sugar: 1, carbs: 6, fiber: 4 }
  },
  
  // Groceries
  {
    id: '30',
    name: 'Bananas (3 lbs)',
    price: 2.99,
    category: 'Fruits',
    description: 'Fresh bananas, naturally sweet',
    isDiabeticFriendly: false,
    nutritionInfo: { sugar: 14, carbs: 27, fiber: 3 }
  },
  {
    id: '31',
    name: 'Whole Wheat Bread',
    price: 3.29,
    category: 'Bakery',
    description: 'Healthy whole wheat bread, high in fiber',
    isDiabeticFriendly: true,
    nutritionInfo: { sugar: 2, carbs: 12, fiber: 2 }
  },
  {
    id: '32',
    name: 'Avocados (4 pack)',
    price: 4.99,
    category: 'Fruits',
    description: 'Fresh avocados, perfect for healthy fats',
    isDiabeticFriendly: true,
    nutritionInfo: { sugar: 1, carbs: 4, fiber: 10 }
  }
];

// Search products by query
export function searchProducts(query: string, filters?: { maxPrice?: number; category?: string; diabeticFriendly?: boolean }): DemoProduct[] {
  const searchTerm = query.toLowerCase();
  let results = DEMO_PRODUCTS.filter(product => 
    product.name.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm)
  );

  if (filters?.maxPrice) {
    results = results.filter(p => p.price <= filters.maxPrice!);
  }

  if (filters?.category) {
    results = results.filter(p => p.category.toLowerCase().includes(filters.category!.toLowerCase()));
  }

  if (filters?.diabeticFriendly) {
    results = results.filter(p => p.isDiabeticFriendly === true);
  }

  return results.slice(0, 10); // Limit to 10 results
}

// Get product by ID
export function getProductById(id: string): DemoProduct | undefined {
  return DEMO_PRODUCTS.find(p => p.id === id);
}

// Get products by category
export function getProductsByCategory(category: string): DemoProduct[] {
  return DEMO_PRODUCTS.filter(p => p.category.toLowerCase().includes(category.toLowerCase()));
}

// Get diabetic-friendly products
export function getDiabeticFriendlyProducts(): DemoProduct[] {
  return DEMO_PRODUCTS.filter(p => p.isDiabeticFriendly === true);
}
