import axios from "axios";

export const API_BASE = "http://localhost:5000/api";

export const API = axios.create({
  baseURL: API_BASE,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("admin_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const fetchItems = () => API.get("/items/");
export const getItem = (id) => API.get(`/items/${id}`);
export const addItem = (formData) => API.post("/items/", formData);
export const editItem = (id, formData) => API.put(`/items/${id}`, formData);
export const deleteItem = (id) => API.delete(`/items/${id}`);

export const adminLogin = (email, password) => API.post("/auth/login", { email, password });
export const adminRegister = (name, email, password, adminSecret) => API.post("/auth/admin/register", { name, email, password, adminSecret });
