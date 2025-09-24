import axios from "axios";

export const API_BASE = "https://cc-app-001-server.vercel.app/api";
// export const API_BASE = "http://localhost:3001/api";

export const API = axios.create({
  baseURL: API_BASE,
});

// Add authorization header to all requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchItems = () => API.get("/items/");
export const getItem = (id) => API.get(`/items/${id}`);
export const addItem = (formData) => API.post("/items/", formData);
export const editItem = (id, formData) => API.put(`/items/${id}`, formData);
export const deleteItem = (id) => API.delete(`/items/${id}`);

export const adminLogin = (email, password) => API.post("/auth/admin/login", { email, password });
export const adminRegister = (name, email, password, adminSecret) => API.post("/auth/admin/register", { name, email, password, adminSecret });

// Order management
export const fetchOrders = () => API.get("/orders/");
export const getOrder = (id) => API.get(`/orders/${id}`);
export const updateOrderStatus = (id, data) => API.put(`/orders/${id}/status`, data);
export const deleteOrder = (id) => API.delete(`/orders/${id}`);
export const getOrderStats = () => API.get("/orders/stats");
export const getAnalytics = () => API.get("/analytics");
