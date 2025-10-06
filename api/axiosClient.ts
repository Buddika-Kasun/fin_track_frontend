import { useLoading } from "@/context/loadingContext";
import axios from "axios";

const useAxios = () => {
  const { setIsLoading } = useLoading();

  const client = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
    headers: {
        "Content-Type": "application/json",
    },
  });

  // Show loader on request
  client.interceptors.request.use((config) => {
    setIsLoading(true);
    return config;
  });

  // Hide loader on response/error
  client.interceptors.response.use(
    (response) => {
      setIsLoading(false);
      return response;
    },
    (error) => {
      setIsLoading(false);
      return Promise.reject(error);
    }
  );

  return client;
};

export default useAxios;
