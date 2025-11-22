import { create } from "zustand";
import { authApi } from "../api/authApi";

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("token") || null,
  isLoading: false,

  initialize: async () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        // Try to fetch user data if token exists
        const res = await authApi.getMe();
        if (res.data?.user) {
          set({ user: res.data.user, token });
        } else {
          // If token is invalid, clear it
          localStorage.removeItem("token");
          set({ user: null, token: null });
        }
      } catch (error) {
        // Token is invalid or expired, clear it
        localStorage.removeItem("token");
        set({ user: null, token: null });
      }
    }
  },

  register: async (data) => {
    set({ isLoading: true });
    try {
      const res = await authApi.register(data);
      set({ isLoading: false });
      return res.data;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  login: async (data) => {
    set({ isLoading: true });
    try {
      const res = await authApi.login(data);
      localStorage.setItem("token", res.data.token);
      set({ user: res.data.user, token: res.data.token, isLoading: false });
      return res.data;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, token: null });
    // Clear cart store when logging out
    import("./cartStore").then(({ useCartStore }) => {
      useCartStore.getState().clearItems();
    });
  },
}));