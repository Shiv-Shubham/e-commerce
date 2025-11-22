import axiosClient from "./axiosClient";

export const cartApi = {
  getCart: () => axiosClient.get("/cart"),
  addItem: (productId, quantity) =>
    axiosClient.post("/cart", { productId, quantity }),
  removeItem: (productId) => axiosClient.delete(`/cart/${productId}`),
  clearCart: () => axiosClient.delete("/cart"),
};