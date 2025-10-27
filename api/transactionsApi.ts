import { CreateTransactionDTO, TransactionQueryDTO, UpdateTransactionDTO } from "@/types/transaction.type";
import axiosInstance from "./axiosInstance";

// Get ALL transactions with filters (optional)
export const getAllTransactions = async (query?: TransactionQueryDTO) => {
  const params = query
    ? new URLSearchParams(
        query as unknown as Record<string, string>
      ).toString()
    : "";
  const res = await axiosInstance.get(`/transactions/all${params ? `?${params}` : ""}`);
  return res.data;
};

// Create new transaction
export const createTransaction = async (data: CreateTransactionDTO) => {
  const res = await axiosInstance.post("/transactions/add", data);
  return res.data;
};

// Update transaction
export const updateTransaction = async (data: UpdateTransactionDTO) => {
  const res = await axiosInstance.put(`/transactions/update`, data);
  return res.data;
};

// Delete transaction
export const deleteTransaction = async (id: string) => {
  const res = await axiosInstance.delete(`/transactions/delete/${id}`);
  return res.data;
};
