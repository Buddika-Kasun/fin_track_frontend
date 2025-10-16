import { ChangePasswordData, SetPasswordData } from "@/types/user.type";
import axiosInstance from "./axiosInstance";

export const setPassword = async (data: SetPasswordData) => {
  const res = await axiosInstance.put("/user/password/set", data);
  return res.data;
};

export const changePassword = async (data: ChangePasswordData) => {
  const res = await axiosInstance.put("/user/password/change", data);
  return res.data;
}