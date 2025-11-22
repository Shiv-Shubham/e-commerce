import axiosClient from "./axiosClient";

export const productApi = {
  getAll: (page = 1, limit = 12, filters = {}) =>
    axiosClient.get("/products", { params: { page, limit, ...filters } }),
  getOne: (id) => axiosClient.get(`/products/${id}`),
};