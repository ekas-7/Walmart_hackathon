const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  (typeof window !== 'undefined' && (window as any).API_BASE_URL) ||
  (typeof window !== 'undefined'
    ? `${window.location.protocol}//${window.location.hostname}:3000`
    : 'http://localhost:3000');

function getAuthHeaders() {
  const token = localStorage.getItem('authToken');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Products
export async function getAllProducts() {
  const res = await fetch(`${API_BASE_URL}/api/user/products`);
  return res.json();
}
export async function getSingleProduct(id: string) {
  const res = await fetch(`${API_BASE_URL}/api/user/get-product/${id}`);
  return res.json();
}

// Profile
export async function updateUserProfile(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/update-profile`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return res.json();
}

// Cart
export async function addToCart(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/add-to-cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return res.json();
}
export async function updateCartQuantity(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/update-cart-quantity`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return res.json();
}
export async function removeFromCart(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/remove-from-cart`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return res.json();
}

// Wishlist
export async function addToWishlist(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/add-to-wishlist`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return res.json();
}
export async function removeFromWishlist(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/remove-from-wishlist`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return res.json();
}
export async function getWishlist() {
  const res = await fetch(`${API_BASE_URL}/api/user/wishlist`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}

// Orders
export async function placeOrder(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/place-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return res.json();
}
export async function getAllOrders() {
  const res = await fetch(`${API_BASE_URL}/api/user/orders`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}
export async function getSingleOrder(id: string) {
  const res = await fetch(`${API_BASE_URL}/api/user/order/${id}`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}

// Reviews
export async function addReview(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/add-review`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return res.json();
}
export async function updateReview(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/update-review`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return res.json();
}
export async function deleteReview(data: any) {
  const res = await fetch(`${API_BASE_URL}/api/user/delete-review`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return res.json();
}
export async function getAllReviews(productId: string) {
  const res = await fetch(`${API_BASE_URL}/api/user/reviews/${productId}`);
  return res.json();
}
