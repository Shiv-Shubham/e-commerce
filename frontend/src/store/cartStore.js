import { create } from "zustand";
import { cartApi } from "../api/cartApi";

export const useCartStore = create((set) => ({
  items: [],
  isLoading: false,

  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const res = await cartApi.getCart();
      set({ items: res.data, isLoading: false });
    } catch (error) {
      // Clear cart items on authentication error or other errors
      if (error.response?.status === 401 || error.response?.status === 403) {
        set({ items: [], isLoading: false });
      } else {
        set({ isLoading: false });
      }
      console.error(error);
    }
  },

  addItem: async (productId, quantity) => {
    try {
      await cartApi.addItem(productId, quantity);
      // Refetch cart
      const res = await cartApi.getCart();
      set({ items: res.data });
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  removeItem: async (productId) => {
    try {
      await cartApi.removeItem(productId);
      set((state) => ({
        items: state.items.filter((item) => item.productId !== productId),
      }));
    } catch (error) {
      console.error(error);
    }
  },

  clearCart: async () => {
    try {
      await cartApi.clearCart();
      set({ items: [] });
    } catch (error) {
      console.error(error);
    }
  },

  clearItems: () => {
    set({ items: [] });
  },
}));