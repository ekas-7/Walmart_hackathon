const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL is not defined");
}

function getAuthHeaders() {
  const token = localStorage.getItem("authToken");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Helper function for handling API responses
async function handleApiResponse(response: Response) {
  const data = await response.json();
  if (!response.ok) {
    console.error("API Error:", {
      status: response.status,
      statusText: response.statusText,
      data,
    });
    throw new Error(data.message || `HTTP error! status: ${response.status}`);
  }
  return data;
}

// Products
export async function getAllProducts(params?: {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "price_asc" | "price_desc" | "rating" | "name";
  page?: number;
  limit?: number;
}) {
  const queryParams = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        queryParams.append(key, value.toString());
      }
    });
  }

  const url = `${API_BASE_URL}/api/user/products${
    queryParams.toString() ? `?${queryParams.toString()}` : ""
  }`;
  const res = await fetch(url);
  return handleApiResponse(res);
}

export async function getSingleProduct(id: string) {
  const res = await fetch(`${API_BASE_URL}/api/user/get-product/${id}`);
  return handleApiResponse(res);
}

export async function getCategories() {
  const res = await fetch(`${API_BASE_URL}/api/user/categories`);
  return handleApiResponse(res);
}

export async function getFeaturedProducts(limit?: number) {
  const url = `${API_BASE_URL}/api/user/featured-products${
    limit ? `?limit=${limit}` : ""
  }`;
  const res = await fetch(url);
  return handleApiResponse(res);
}

// Profile
export async function getUserProfile() {
  const res = await fetch(`${API_BASE_URL}/api/user/profile`, {
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

export async function updateUserProfile(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/update-profile`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return handleApiResponse(res);
}

// Cart
export async function getCart() {
  console.log("getCart: Starting request");
  const headers = getAuthHeaders();
  console.log("getCart: Headers:", headers);

  const res = await fetch(`${API_BASE_URL}/api/user/cart`, {
    headers,
  });

  console.log("getCart: Response status:", res.status);
  console.log(
    "getCart: Response headers:",
    Object.fromEntries(res.headers.entries())
  );

  return handleApiResponse(res);
}

export async function addToCart(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/add-to-cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return handleApiResponse(res);
}

export async function updateCartQuantity(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/update-cart-quantity`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return handleApiResponse(res);
}

export async function removeFromCart(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/remove-from-cart`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return handleApiResponse(res);
}

// Wishlist
export async function addToWishlist(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/add-to-wishlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return handleApiResponse(res);
}

export async function removeFromWishlist(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/remove-from-wishlist`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return handleApiResponse(res);
}

export async function getWishlist() {
  const res = await fetch(`${API_BASE_URL}/api/user/wishlist`, {
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

// Orders
export async function placeOrder(data: {
  userId: string;
  orders: { product: string; quantity: number }[];
  shippingInfo: {
    address: string;
    street: string;
    city: string;
    pincode: string;
    state: string;
    country: string;
    phone: string;
  };
  paymentInfo: {
    method: string;
    status: string;
    transactionId?: string;
  };
}) {
  const res = await fetch(`${API_BASE_URL}/api/user/place-order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(data),
  });
  return handleApiResponse(res);
}

export async function getAllOrders() {
  const res = await fetch(`${API_BASE_URL}/api/user/orders`, {
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

export async function getSingleOrder(id: string) {
  const res = await fetch(`${API_BASE_URL}/api/user/order/${id}`, {
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

// Reviews
export async function addReview(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/add-review`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return handleApiResponse(res);
}

export async function updateReview(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/update-review`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return handleApiResponse(res);
}

export async function deleteReview(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/delete-review`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return handleApiResponse(res);
}

export async function getAllReviews(productId: string) {
  const res = await fetch(`${API_BASE_URL}/api/user/reviews/${productId}`);
  return handleApiResponse(res);
}
