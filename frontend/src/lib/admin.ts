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
    throw new Error(data.message || `HTTP error! status: ${response.status}`);
  }
  return data;
}

// Product Management
export async function addProduct(formData: FormData) {
  const res = await fetch(`${API_BASE_URL}/api/admin/add-product`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: formData, // FormData for file uploads
  });
  return handleApiResponse(res);
}

export async function updateProduct(id: string, formData: FormData) {
  const res = await fetch(`${API_BASE_URL}/api/admin/update-product/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: formData, // FormData for file uploads
  });
  return handleApiResponse(res);
}

export async function deleteProduct(id: string) {
  const res = await fetch(`${API_BASE_URL}/api/admin/delete-product/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

export async function getAllProducts() {
  const res = await fetch(`${API_BASE_URL}/api/admin/products`, {
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

// Order Management
export async function updateOrderStatus(data: {
  orderId: string;
  userId: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
}) {
  const res = await fetch(`${API_BASE_URL}/api/admin/update-order-status`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(data),
  });
  return handleApiResponse(res);
}

export async function getAllOrders() {
  const res = await fetch(`${API_BASE_URL}/api/admin/orders`, {
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

// User Management
export async function getAllUsers() {
  const res = await fetch(`${API_BASE_URL}/api/admin/users`, {
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

export async function getUserById(userId: string) {
  const res = await fetch(`${API_BASE_URL}/api/admin/get-user/${userId}`, {
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

export async function deleteUser(userId: string) {
  const res = await fetch(`${API_BASE_URL}/api/admin/delete-user/${userId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}

// Analytics
export async function getDashboardStats() {
  const res = await fetch(`${API_BASE_URL}/api/admin/dashboard-stats`, {
    headers: getAuthHeaders(),
  });
  return handleApiResponse(res);
}
