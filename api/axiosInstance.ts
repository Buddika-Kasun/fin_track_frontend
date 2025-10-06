/*
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
*/

// api/axiosInstance.ts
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

