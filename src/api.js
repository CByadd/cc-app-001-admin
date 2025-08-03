import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/items",
});

export const fetchItems = () => API.get("/");
export const getItem = (id) => API.get(`/${id}`);
export const addItem = (formData) => API.post("/", formData);
export const editItem = (id, formData) => API.put(`/${id}`, formData);
export const deleteItem = (id) => API.delete(`/${id}`);
