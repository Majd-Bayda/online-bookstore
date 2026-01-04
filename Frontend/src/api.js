const API_BASE = "http://localhost:5000/api";

// BOOKS
export const getBooks = async () => {
  const res = await fetch(`${API_BASE}/books`);
  if (!res.ok) throw new Error("Failed to fetch books");
  return res.json();
};

export const getBookById = async (id) => {
  const res = await fetch(`${API_BASE}/books/${id}`);
  if (!res.ok) throw new Error("Failed to fetch book");
  return res.json();
};

// AUTH
export const login = async (data) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const signup = async (data) => {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};
export const getBook = async (id) => {
  const response = await fetch(
    `${process.env.REACT_APP_API_URL}/books/${id}`
  );
  return response.json();
};

