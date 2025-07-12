import { DemoProduct, ProductsResponse } from '../types/chatbot';

// Demo product database for the chatbot - matches API format
export const DEMO_PRODUCTS_RESPONSE: ProductsResponse = {
  "success": true,
  "count": 20,
  "totalProducts": 24,
  "totalPages": 2,
  "currentPage": 1,
  "products": [
    {
      "_id": "68702f256723476b04c968a8",
      "name": "MacBook Pro 16-inch M3",
      "description": "Powerful laptop with M3 chip, Liquid Retina XDR display, and all-day battery life",
      "price": 2499,
      "discountedPrice": 2299,
      "stock": 12,
      "category": "Electronics",
      "brand": "Apple",
      "images": [
        {
          "_id": "6872718efdf15b135a510ec2",
          "public_id": "macbook_pro_1",
          "url": "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ec3",
          "public_id": "macbook_pro_2",
          "url": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ec4",
          "public_id": "macbook_pro_3",
          "url": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.9,
      "numOfReviews": 67,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2024-01-25T00:00:00.000Z"
    },
    {
      "_id": "68702f136723476b04c968a7",
      "name": "Samsung Galaxy S24 Ultra",
      "description": "Premium Android smartphone with S Pen, 200MP camera, and AI features",
      "price": 1299,
      "discountedPrice": 1199,
      "stock": 18,
      "category": "Electronics",
      "brand": "Samsung",
      "images": [
        {
          "_id": "6872718efdf15b135a510ec5",
          "public_id": "samsung_s24_1",
          "url": "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ec6",
          "public_id": "samsung_s24_2",
          "url": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ec7",
          "public_id": "samsung_s24_3",
          "url": "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.7,
      "numOfReviews": 89,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2024-01-20T00:00:00.000Z"
    },
    {
      "_id": "68702ef56723476b04c968a6",
      "name": "iPhone 15 Pro Max",
      "description": "The most advanced iPhone with A17 Pro chip, titanium design, and professional camera system",
      "price": 1199,
      "discountedPrice": 1099,
      "stock": 25,
      "category": "Electronics",
      "brand": "Apple",
      "images": [
        {
          "_id": "6872718efdf15b135a510ec8",
          "public_id": "iphone15_1",
          "url": "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ec9",
          "public_id": "iphone15_2",
          "url": "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop&crop=entropy"
        },
        {
          "_id": "6872718efdf15b135a510eca",
          "public_id": "iphone15_3",
          "url": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.8,
      "numOfReviews": 124,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2024-01-15T00:00:00.000Z"
    },
    {
      "_id": "6870308e6723476b04c968b8",
      "name": "Allbirds Tree Runners",
      "description": "Comfortable and sustainable running shoes made from eucalyptus tree fiber",
      "price": 98,
      "discountedPrice": 79,
      "stock": 84,
      "category": "Footwear",
      "brand": "Allbirds",
      "images": [
        {
          "_id": "6872718efdf15b135a510ecb",
          "public_id": "allbirds_runners_1",
          "url": "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ecc",
          "public_id": "allbirds_runners_2",
          "url": "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ecd",
          "public_id": "allbirds_runners_3",
          "url": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.2,
      "numOfReviews": 203,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.907Z"
    },
    {
      "_id": "6870306d6723476b04c968b6",
      "name": "Yeti Rambler Tumbler",
      "description": "Insulated stainless steel tumbler that keeps drinks hot or cold",
      "price": 39,
      "discountedPrice": 32,
      "stock": 156,
      "category": "Home & Kitchen",
      "brand": "Yeti",
      "images": [
        {
          "_id": "6872718efdf15b135a510ece",
          "public_id": "yeti_tumbler_1",
          "url": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ecf",
          "public_id": "yeti_tumbler_2",
          "url": "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ed0",
          "public_id": "yeti_tumbler_3",
          "url": "https://images.unsplash.com/photo-1506629905607-47b9eee35c9c?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.8,
      "numOfReviews": 312,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.907Z"
    },
    {
      "_id": "68702ff06723476b04c968ae",
      "name": "KitchenAid Stand Mixer",
      "description": "Professional-grade stand mixer with 5-quart bowl and multiple attachments",
      "price": 349,
      "discountedPrice": 299,
      "stock": 32,
      "category": "Home & Kitchen",
      "brand": "KitchenAid",
      "images": [
        {
          "_id": "6872718efdf15b135a510ed1",
          "public_id": "kitchenaid_mixer_1",
          "url": "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ed2",
          "public_id": "kitchenaid_mixer_2",
          "url": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ed3",
          "public_id": "kitchenaid_mixer_3",
          "url": "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.7,
      "numOfReviews": 189,
      "reviews": [],
      "isFeatured": false,
      "createdAt": "2025-07-12T14:30:38.907Z"
    },
    {
      "_id": "6870309e6723476b04c968b9",
      "name": "Nintendo Switch OLED",
      "description": "Portable gaming console with vibrant OLED screen and enhanced audio",
      "price": 349,
      "discountedPrice": 319,
      "stock": 38,
      "category": "Electronics",
      "brand": "Nintendo",
      "images": [
        {
          "_id": "6872718efdf15b135a510ed4",
          "public_id": "nintendo_switch_1",
          "url": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ed5",
          "public_id": "nintendo_switch_2",
          "url": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ed6",
          "public_id": "nintendo_switch_3",
          "url": "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.6,
      "numOfReviews": 189,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.907Z"
    },
    {
      "_id": "68702fa66723476b04c968aa",
      "name": "Nike Air Max 270",
      "description": "Comfortable running shoes with visible Air Max cushioning and breathable mesh upper",
      "price": 150,
      "discountedPrice": 129,
      "stock": 78,
      "category": "Footwear",
      "brand": "Nike",
      "images": [
        {
          "_id": "6872718efdf15b135a510ed7",
          "public_id": "nike_airmax_1",
          "url": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ed8",
          "public_id": "nike_airmax_2",
          "url": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ed9",
          "public_id": "nike_airmax_3",
          "url": "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.4,
      "numOfReviews": 156,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.907Z"
    },
    {
      "_id": "687030106723476b04c968b0",
      "name": "The North Face Jacket",
      "description": "Waterproof and breathable outdoor jacket with insulation",
      "price": 199,
      "discountedPrice": 169,
      "stock": 54,
      "category": "Clothing",
      "brand": "The North Face",
      "images": [
        {
          "_id": "6872718efdf15b135a510eda",
          "public_id": "northface_jacket_1",
          "url": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510edb",
          "public_id": "northface_jacket_2",
          "url": "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510edc",
          "public_id": "northface_jacket_3",
          "url": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.4,
      "numOfReviews": 98,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.907Z"
    },
    {
      "_id": "6870301f6723476b04c968b1",
      "name": "PlayStation 5",
      "description": "Next-generation gaming console with ultra-high-speed SSD and 3D audio",
      "price": 499,
      "discountedPrice": 459,
      "stock": 15,
      "category": "Electronics",
      "brand": "Sony",
      "images": [
        {
          "_id": "6872718efdf15b135a510edd",
          "public_id": "ps5_1",
          "url": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ede",
          "public_id": "ps5_2",
          "url": "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510edf",
          "public_id": "ps5_3",
          "url": "https://images.unsplash.com/photo-1625842268584-8f3296705ce3?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.8,
      "numOfReviews": 245,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.908Z"
    },
    {
      "_id": "68702fba6723476b04c968ab",
      "name": "Adidas Ultraboost 23",
      "description": "Premium running shoes with responsive Boost cushioning and Primeknit upper",
      "price": 180,
      "discountedPrice": 159,
      "stock": 62,
      "category": "Footwear",
      "brand": "Adidas",
      "images": [
        {
          "_id": "6872718efdf15b135a510ee0",
          "public_id": "adidas_ultraboost_1",
          "url": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ee1",
          "public_id": "adidas_ultraboost_2",
          "url": "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ee2",
          "public_id": "adidas_ultraboost_3",
          "url": "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.5,
      "numOfReviews": 143,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.908Z"
    },
    {
      "_id": "6870302e6723476b04c968b2",
      "name": "Instant Pot Duo 7-in-1",
      "description": "Multi-functional electric pressure cooker with 7 cooking functions",
      "price": 99,
      "discountedPrice": 79,
      "stock": 87,
      "category": "Home & Kitchen",
      "brand": "Instant Pot",
      "images": [
        {
          "_id": "6872718efdf15b135a510ee3",
          "public_id": "instant_pot_1",
          "url": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ee4",
          "public_id": "instant_pot_2",
          "url": "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ee5",
          "public_id": "instant_pot_3",
          "url": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop&crop=entropy"
        }
      ],
      "ratings": 4.5,
      "numOfReviews": 567,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.908Z"
    },
    {
      "_id": "6870305f6723476b04c968b5",
      "name": "Patagonia Backpack",
      "description": "Durable hiking backpack with multiple compartments and hydration system",
      "price": 129,
      "discountedPrice": 109,
      "stock": 29,
      "category": "Outdoor",
      "brand": "Patagonia",
      "images": [
        {
          "_id": "6872718efdf15b135a510ee6",
          "public_id": "patagonia_backpack_1",
          "url": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ee7",
          "public_id": "patagonia_backpack_2",
          "url": "https://images.unsplash.com/photo-1553733261-7e4b6e5e4a1b?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ee8",
          "public_id": "patagonia_backpack_3",
          "url": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.7,
      "numOfReviews": 87,
      "reviews": [],
      "isFeatured": false,
      "createdAt": "2025-07-12T14:30:38.908Z"
    },
    {
      "_id": "68702fdf6723476b04c968ad",
      "name": "Canon EOS R5 Camera",
      "description": "Professional mirrorless camera with 45MP sensor and 8K video recording",
      "price": 3899,
      "discountedPrice": 3599,
      "stock": 8,
      "category": "Electronics",
      "brand": "Canon",
      "images": [
        {
          "_id": "6872718efdf15b135a510ee9",
          "public_id": "canon_r5_1",
          "url": "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510eea",
          "public_id": "canon_r5_2",
          "url": "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510eeb",
          "public_id": "canon_r5_3",
          "url": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.8,
      "numOfReviews": 45,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.908Z"
    },
    {
      "_id": "6870307e6723476b04c968b7",
      "name": "Bose QuietComfort Earbuds",
      "description": "Noise-cancelling wireless earbuds with superior sound quality",
      "price": 279,
      "discountedPrice": 249,
      "stock": 67,
      "category": "Electronics",
      "brand": "Bose",
      "images": [
        {
          "_id": "6872718efdf15b135a510eec",
          "public_id": "bose_earbuds_1",
          "url": "https://images.unsplash.com/photo-1590658165737-15a047b7c08a?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510eed",
          "public_id": "bose_earbuds_2",
          "url": "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510eee",
          "public_id": "bose_earbuds_3",
          "url": "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.5,
      "numOfReviews": 156,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.908Z"
    },
    {
      "_id": "68702f936723476b04c968a9",
      "name": "Sony WH-1000XM5 Headphones",
      "description": "Industry-leading noise canceling wireless headphones with 30-hour battery life",
      "price": 399,
      "discountedPrice": 349,
      "stock": 45,
      "category": "Electronics",
      "brand": "Sony",
      "images": [
        {
          "_id": "6872718efdf15b135a510eef",
          "public_id": "sony_headphones_1",
          "url": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ef0",
          "public_id": "sony_headphones_2",
          "url": "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ef1",
          "public_id": "sony_headphones_3",
          "url": "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.6,
      "numOfReviews": 234,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.908Z"
    },
    {
      "_id": "687030016723476b04c968af",
      "name": "Dyson V15 Detect Vacuum",
      "description": "Cordless vacuum with laser dust detection and powerful suction",
      "price": 749,
      "discountedPrice": 649,
      "stock": 23,
      "category": "Home & Kitchen",
      "brand": "Dyson",
      "images": [
        {
          "_id": "6872718efdf15b135a510ef2",
          "public_id": "dyson_vacuum_1",
          "url": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ef3",
          "public_id": "dyson_vacuum_2",
          "url": "https://images.unsplash.com/photo-1540100936011-de7c92e01beb?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ef4",
          "public_id": "dyson_vacuum_3",
          "url": "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.6,
      "numOfReviews": 112,
      "reviews": [],
      "isFeatured": false,
      "createdAt": "2025-07-12T14:30:38.908Z"
    },
    {
      "_id": "6870303f6723476b04c968b3",
      "name": "Ray-Ban Aviator Sunglasses",
      "description": "Classic aviator sunglasses with UV protection and polarized lenses",
      "price": 154,
      "discountedPrice": 129,
      "stock": 73,
      "category": "Accessories",
      "brand": "Ray-Ban",
      "images": [
        {
          "_id": "6872718efdf15b135a510ef5",
          "public_id": "rayban_aviator_1",
          "url": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ef6",
          "public_id": "rayban_aviator_2",
          "url": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ef7",
          "public_id": "rayban_aviator_3",
          "url": "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.6,
      "numOfReviews": 234,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.908Z"
    },
    {
      "_id": "68702fcd6723476b04c968ac",
      "name": "Levi's 501 Original Jeans",
      "description": "Classic straight-leg jeans with button fly and iconic 501 styling",
      "price": 89,
      "discountedPrice": 69,
      "stock": 95,
      "category": "Clothing",
      "brand": "Levi's",
      "images": [
        {
          "_id": "6872718efdf15b135a510ef8",
          "public_id": "levis_jeans_1",
          "url": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510ef9",
          "public_id": "levis_jeans_2",
          "url": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510efa",
          "public_id": "levis_jeans_3",
          "url": "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.3,
      "numOfReviews": 278,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.908Z"
    },
    {
      "_id": "687030506723476b04c968b4",
      "name": "Fitbit Charge 5",
      "description": "Advanced fitness tracker with built-in GPS and stress management tools",
      "price": 179,
      "discountedPrice": 149,
      "stock": 41,
      "category": "Electronics",
      "brand": "Fitbit",
      "images": [
        {
          "_id": "6872718efdf15b135a510efb",
          "public_id": "fitbit_charge_1",
          "url": "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510efc",
          "public_id": "fitbit_charge_2",
          "url": "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500&h=500&fit=crop"
        },
        {
          "_id": "6872718efdf15b135a510efd",
          "public_id": "fitbit_charge_3",
          "url": "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&h=500&fit=crop"
        }
      ],
      "ratings": 4.3,
      "numOfReviews": 178,
      "reviews": [],
      "isFeatured": true,
      "createdAt": "2025-07-12T14:30:38.909Z"
    }
  ]
};

// Extract just the products array for easy access
export const DEMO_PRODUCTS: DemoProduct[] = DEMO_PRODUCTS_RESPONSE.products;

// Search products by query
export function searchProducts(query: string, filters?: { maxPrice?: number; category?: string; diabeticFriendly?: boolean }): DemoProduct[] {
  const searchTerm = query.toLowerCase();
  let results = DEMO_PRODUCTS.filter(product => 
    product.name.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm) ||
    product.brand.toLowerCase().includes(searchTerm)
  );

  if (filters?.maxPrice) {
    results = results.filter(p => (p.discountedPrice || p.price) <= filters.maxPrice!);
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
  return DEMO_PRODUCTS.find(p => p._id === id);
}

// Get products by category
export function getProductsByCategory(category: string): DemoProduct[] {
  return DEMO_PRODUCTS.filter(p => p.category.toLowerCase().includes(category.toLowerCase()));
}

// Get diabetic-friendly products
export function getDiabeticFriendlyProducts(): DemoProduct[] {
  return DEMO_PRODUCTS.filter(p => p.isDiabeticFriendly === true);
}

// Get featured products
export function getFeaturedProducts(): DemoProduct[] {
  return DEMO_PRODUCTS.filter(p => p.isFeatured === true);
}

// Get products by brand
export function getProductsByBrand(brand: string): DemoProduct[] {
  return DEMO_PRODUCTS.filter(p => p.brand.toLowerCase().includes(brand.toLowerCase()));
}

// Simulate API response format for chatbot
export function getProductsApiResponse(query?: string, page = 1, limit = 10): ProductsResponse {
  let filteredProducts = query ? searchProducts(query) : DEMO_PRODUCTS;
  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
  
  return {
    success: true,
    count: paginatedProducts.length,
    totalProducts: filteredProducts.length,
    totalPages: Math.ceil(filteredProducts.length / limit),
    currentPage: page,
    products: paginatedProducts
  };
}

// Add to cart function (simulates frontend cart functionality)
export function addToCart(productId: string, quantity: number = 1): { success: boolean; message: string; product?: DemoProduct } {
  const product = getProductById(productId);
  
  if (!product) {
    return {
      success: false,
      message: "Product not found"
    };
  }
  
  if (product.stock < quantity) {
    return {
      success: false,
      message: `Only ${product.stock} items available in stock`
    };
  }
  
  // In a real app, this would interact with cart state/API
  // For demo purposes, we'll just return success
  return {
    success: true,
    message: `${product.name} has been added to your cart!`,
    product: product
  };
}

// Remove from cart function (simulates frontend cart functionality)
export function removeFromCart(productId: string): { success: boolean; message: string; product?: DemoProduct } {
  const product = getProductById(productId);
  
  if (!product) {
    return {
      success: false,
      message: "Product not found"
    };
  }
  
  return {
    success: true,
    message: `${product.name} has been removed from your cart`,
    product: product
  };
}
