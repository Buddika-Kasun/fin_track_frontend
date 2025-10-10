/*
import axios from "axios";
import { toast } from "@/lib/utils";

// Optional: pass `setLoading` function from context
export const axiosInstance = (setLoading?: (loading: boolean) => void) => {
  const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Request interceptor
  instance.interceptors.request.use((config) => {
    setLoading?.(true);
    return config;
  });

  // Response interceptor
  instance.interceptors.response.use(
    (response) => {
      setLoading?.(false);
      return response;
    },
    (error) => {
      setLoading?.(false);
      toast.error(error.response?.data?.message || "Something went wrong!");
      return Promise.reject(error);
    }
  );

  return instance;
};

export default axiosInstance();
*/

import axios from "axios";
import { toast } from "@/lib/utils";
import Cookies from "js-cookie";

// Optional: pass `setLoading` from context
export const axiosInstance = (setLoading?: (loading: boolean) => void) => {
  const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Request interceptor
  instance.interceptors.request.use((config) => {
    setLoading?.(true);

    if (!config.headers) {
      config.headers = {};
    }
    
    // Attach token from cookie (if exists)
    const token = Cookies.get("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  // Response interceptor
  instance.interceptors.response.use(
    (response) => {
      setLoading?.(false);
      return response;
    },
    (error) => {
      setLoading?.(false);

      const status = error.response?.status;

      // Handle Unauthorized (401)
      if (status === 401) {
        toast.error("Session expired. Please log in again.");

        // Clear tokens
        Cookies.remove("accessToken");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("expiresIn");

        // Redirect to login (client-side only)
        if (typeof window !== "undefined") {
          const currentPath = window.location.pathname;
          window.location.href = `/login?from=${encodeURIComponent(currentPath)}`;
        }
      } else {
        toast.error(error.response?.data?.message || "Something went wrong!");
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

export default axiosInstance();

