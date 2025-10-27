import z from "zod";

// --- Validation schema ---
export const insertSchema = z.object({
  date: z.string().nonempty("Date is required"),
  time: z.string().nonempty("Time is required"),
  description: z.string().optional(),
  paymentMethod: z.string().nonempty("Payment method is required"),
  category: z.string().nonempty("Category is required"),
  amount: z.number().min(1, "Amount must be at least 1"),
});

export type InsertData = z.infer<typeof insertSchema>;

export type Transaction = InsertData & {
  id: string | number;
};

export type InsertFormProps = {
  type: "income" | "expense" ;
  close: () => void;
  transaction?: Transaction | null; // 👈 for editing
};

export interface CreateTransactionDTO {
  type: "income" | "expense";
  amount: number;
  description?: string;
  date: string;   // YYYY-MM-DD
  time: string;   // HH:MM
  category_id: string;
  paymentMethod_id: string;
}

export interface UpdateTransactionDTO extends CreateTransactionDTO {
  _id: string;
}

export interface TransactionQueryDTO {
  type?: "income" | "expense";
  category_id?: string;
  paymentMethod_id?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}
