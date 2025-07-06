const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function signup(data: {
  email: string;
  password: string;
  name?: string;
}) {
  const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function signin(data: { email: string; password: string }) {
  const res = await fetch(`${API_BASE_URL}/api/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}
