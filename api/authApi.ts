
import { LoginData, RegistrationData } from "@/types/auth.type";
import axiosInstance from "./axiosInstance";

export const registerUser = async (data: RegistrationData) => {
  const res = await axiosInstance.post("/auth/register", data);
  return res.data;
};

export const loginUser = async (data: LoginData) => {
  const res = await axiosInstance.post("/auth/login", data);
  return res.data;
};

export const getUser = async () => {
  const res = await axiosInstance.get("/auth/profile");
  return res.data;
};

export const refreshToken = async (refreshToken: string) => {
  const res = await axiosInstance.post("/auth/refresh", { refreshToken });
  return res.data;
};

export const logoutUser = async () => {
  const res = await axiosInstance.post("/auth/logout");
  return res.data;
};