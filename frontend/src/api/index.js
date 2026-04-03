import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const signup = (data) => api.post("/auth/signup", data);
export const login = (data) => api.post("/auth/login", data);
export const getMe = () => api.get("/auth/me");

export const getPosts = (page = 1) => api.get(`/posts?page=${page}`);
export const createPost = (formData) =>
  api.post("/posts", formData, { headers: { "Content-Type": "multipart/form-data" } });
export const likePost = (id) => api.put(`/posts/${id}/like`);
export const commentPost = (id, text) => api.post(`/posts/${id}/comment`, { text });
export const deletePost = (id) => api.delete(`/posts/${id}`);

export default api;
