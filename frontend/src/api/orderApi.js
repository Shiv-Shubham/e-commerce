import axiosClient from "./axiosClient";

export const orderApi = {
  createOrder: () => axiosClient.post("/orders"),
  getMyOrders: () => axiosClient.get("/orders/my"),
  getAll: () => axiosClient.get("/orders"),
};