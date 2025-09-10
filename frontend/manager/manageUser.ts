import { create } from "zustand";
import axiosInstance from "../lib/axios";
import { toast } from "react-hot-toast";
import axios from "axios";
import { User } from "./types";

interface Register {
  fullName: string;
  email: string;
  password: string;
}

interface Login {
  email: string;
  password: string;
}

interface ManageUser {
  user: User | null;
  loading: boolean;
  checkingAuth: boolean;
  signup: (data: Register) => Promise<void>;
  login: (data: Login) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  refreshToken: () => Promise<User | null>;
}

export const manageUser = create<ManageUser>((set, get) => ({
  user: null,
  loading: false,
  checkingAuth: true,

  signup: async ({ fullName, email, password }: Register) => {
    set({ loading: true });
    try {
      const res = await axiosInstance.post("/auth/signup", {
        fullName,
        email,
        password,
      });
      set({
        user: res.data.user || res.data,
        loading: false,
        checkingAuth: false,
      });
      toast.success("Account created successfully!");
    } catch (error: unknown) {
      set({ loading: false });
      if (axios.isError(error)) {
        if (error.response?.status === 409) {
          toast.error("This email is already registered, Pls Login.");
        } else {
          toast.error("Failed to create account. Please try again.");
        }
      } else {
        toast.error("An unexpected error occurred. Please try again.");
      }
    }
  },

  login: async ({ email, password }: Login) => {
    set({ loading: true });
    try {
      const res = await axiosInstance.post(
        "/auth/login",
        { email, password },
        { withCredentials: true }
      );
      toast.success("Logged in successfully!");
      set({ user: res.data, loading: false, checkingAuth: false });
    } catch (error: unknown) {
      set({ loading: false });
      if (axios.isError(error)) {
        if (error.response?.status === 404) {
          toast.error("Account not found. Please check your email or sign up.");
        } else if (error.response?.status === 401) {
          toast.error("Invalid Email or Password.");
        } else {
          toast.error("Failed to sign in. Please try again.");
        }
      } else {
        toast.error("An unexpected error occurred. Please try again.");
      }
    }
  },

  logout: async () => {
    set({ loading: true });
    try {
      await axiosInstance.post("/auth/logout");
      set({ user: null, loading: false });
      toast.success("Logged out successfully!");
    } catch (error: unknown) {
      set({ loading: false });
      toast.error("Error logging out");
      if (axios.isError(error)) {
        console.log(
          error.response?.data?.message || "An error occurred during logout"
        );
      } else {
        console.log("An error occurred during logout");
      }
    }
  },

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/profile", {
        withCredentials: true,
      });
      set({ user: res.data.user || res.data, checkingAuth: false });
    } catch (error: unknown) {
      set({ user: null, checkingAuth: false });
      if (axios.isError(error)) {
        console.log(error.response?.data?.message || "An error occurred");
      } else {
        console.log("An error occurred");
      }
    }
  },

  refreshToken: async () => {
    if (get().checkingAuth) return null;
    set({ checkingAuth: true });
    try {
      const response = await axiosInstance.post("/auth/refresh-token");
      set({ checkingAuth: false });
      return response.data.user || response.data;
    } catch (error: unknown) {
      set({ user: null, checkingAuth: false });
      throw error;
    }
  },
}));

//  interceptor for token refresh
let refreshPromise: Promise<User | null> | null = null;

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isError(error)) return Promise.reject(error);
    const originalRequest = error.config as any;
    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      try {
        if (refreshPromise) {
          await refreshPromise;
          return axiosInstance(originalRequest);
        }
        refreshPromise = manageUser.getState().refreshToken();
        await refreshPromise;
        refreshPromise = null;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        manageUser.getState().logout();
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);
