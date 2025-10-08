import { LoginData, RegistrationData } from "@/types/auth";
import axiosInstance from "./axiosInstance";

export const registerUser = async (data: RegistrationData) => {
  const res = await axiosInstance.post("/auth/register", data);
  return res.data;
};

export const loginUser = async (data: LoginData) => {
  const res = await axiosInstance.post("/auth/login", data);
  return res.data;
};

export const getUser = async (token: string) => {
  const res = await axiosInstance.get("/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
  return res.data;
};