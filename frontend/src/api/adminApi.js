import axiosClient from "./axiosClient";

export const adminApi = {
  // Products
  getAllProducts: (page = 1, limit = 12, filters = {}) =>
    axiosClient.get("/products", { params: { page, limit, ...filters } }),
  getProduct: (id) => axiosClient.get(`/products/${id}`),
  createProduct: (formData) =>
    axiosClient.post("/products", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  updateProduct: (id, formData) =>
    axiosClient.put(`/products/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  deleteProduct: (id) => axiosClient.delete(`/products/${id}`),

  // Categories
  getAllCategories: () => axiosClient.get("/categories"),
  createCategory: (data) => axiosClient.post("/categories", data),
  updateCategory: (id, data) => axiosClient.put(`/categories/${id}`, data),
  deleteCategory: (id) => axiosClient.delete(`/categories/${id}`),

  // Users
  getAllUsers: () => axiosClient.get("/users"),
  getUser: (id) => axiosClient.get(`/users/${id}`),
  createUser: (data) => axiosClient.post("/users", data),
  updateUser: (id, data) => axiosClient.put(`/users/${id}`, data),
  deleteUser: (id) => axiosClient.delete(`/users/${id}`),
};

