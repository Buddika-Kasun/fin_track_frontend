"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import TransactionForm from "./transaction-form";
import DeleteAlert from "./delete-alert";

// Type for transaction
type TransactionType = "income" | "expense";

interface Transaction {
  id: number;
  date: string;     
  time: string;
  paymentMethod: string;
  category: string;
  description?: string;
  amount: number;
}


// ✅ Hardcoded sample data
const sampleTransactions: Transaction[] = [
  {
    id: 1,
    date: "2025-10-02",
    time: "09:30 AM",
    category: "Salary",
    description: "Monthly paycheck",
    paymentMethod: "Direct Deposit",
    amount: 5000,
  },
  {
    id: 2,
    date: "2025-10-02",
    time: "11:15 AM",
    category: "Freelance",
    description: "Web design project",
    paymentMethod: "PayPal",
    amount: 1200,
  },
  {
    id: 3,
    date: "2025-10-02",
    time: "02:45 PM",
    category: "Investment",
    description: "Dividends",
    paymentMethod: "Brokerage Account",
    amount: 350,
  },
];


const TransactionTable = ({ type }: { type: TransactionType }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(sampleTransactions);

  const total = transactions.reduce((sum, row) => sum + row.amount, 0);

  // Track which transaction is being edited/deleted
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [deletingTransaction, setDeletingTransaction] = useState<Transaction | null>(null);

  return (
    <>
      <Card className="card">
        <CardHeader>
          <CardTitle className="text-lg font-semibold opacity-80 capitalize">{type}</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm border-collapse overflow-hidden rounded-sm">
            <thead>
              <tr className="border-b border-gray-700 text-left bg-[var(--background)]">
                <th className="p-2 pt-3">Time</th>
                <th className="p-2 pt-3">Category</th>
                <th className="p-2 pt-3">Description</th>
                <th className="p-2 pt-3">Payment Method</th>
                <th className="p-2 pt-3 text-right">Amount</th>
                <th className="pb-2 pt-3 w-30 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length > 0 ? (
                <>
                  {transactions.map((row) => (
                    <tr key={row.id} className="border-b border-gray-700 last:border-none">
                      <td className="p-2">{row.time}</td>
                      <td className="p-2">{row.category}</td>
                      <td className="p-2">{row.description}</td>
                      <td className="p-2">{row.paymentMethod}</td>
                      <td className={`p-2 font-semibold text-right ${type === "income" ? "text-green-500" : "text-red-500"}`}>
                        {type === "income" ? "+ " : "- "}LKR {row.amount.toLocaleString()}
                      </td>
                      <td className="py-1 flex justify-center">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setEditingTransaction(row)}
                          className="cursor-pointer"
                        >
                          <Pencil className="h-4 w-4 text-blue-500" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeletingTransaction(row)}
                          className="cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </td>
                    </tr>
                  ))}

                  {/* Total row */}
                  <tr className="bg-[var(--background)]">
                    <th colSpan={4} className="p-2 text-left">Total</th>
                    <td className={`p-2 font-bold text-right border-double border-b-4 border-t-1 ${type === "income" ? "text-green-500" : "text-red-500"}`}>
                      {type === "income" ? "+ " : "- "}LKR {total.toLocaleString()}
                    </td>
                    <td></td>
                  </tr>
                </>
              ) : (
                <tr>
                  <td colSpan={6} className="text-center p-4 opacity-70">No transactions found</td>
                </tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Edit Modal */}
      {editingTransaction && (
        <TransactionForm
          type={type}
          transaction={editingTransaction}
          close={() => setEditingTransaction(null)}
        />
      )}

      {/* Delete Confirmation */}
      {deletingTransaction && (
        <DeleteAlert
          type={type}
          transaction={deletingTransaction}
          close={() => setDeletingTransaction(null)}
          onConfirm={() => {
            setTransactions(transactions.filter(t => t.id !== deletingTransaction.id));
          }}
        />
      )}

    </>
  );
};

export default TransactionTable;
