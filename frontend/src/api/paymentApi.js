import axiosClient from "./axiosClient";

export const paymentApi = {
  createCheckoutSession: () =>
    axiosClient.post("/payments/create-checkout-session"),
};

