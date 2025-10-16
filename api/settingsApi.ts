import axiosInstance from "./axiosInstance";
import { CreateSettingDTO, UpdateSettingDTO } from "@/types/settings.type";

// Get all settings (group fetch)
export const getAllSettings = async () => {
  const res = await axiosInstance.get(`/settings/all`);
  return res.data;
};

// Create new setting
export const createSetting = async (data: CreateSettingDTO) => {
  const res = await axiosInstance.post("/settings/add", data);
  return res.data;
};

// Update setting
export const updateSetting = async (data: UpdateSettingDTO) => {
  const res = await axiosInstance.put(`/settings/update`, data);
  return res.data;
};

// Delete setting
export const deleteSetting = async (id: string) => {
  const res = await axiosInstance.delete(`/settings/delete/${id}`);
  return res.data;
};
