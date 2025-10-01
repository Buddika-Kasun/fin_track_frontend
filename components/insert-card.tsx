/*
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const QuickInsertCard = () => {
    return (
        <Card className='card flex flex-col justify-center gap-3 col-span-3 md:col-span-2'>
            <CardHeader className='m-0 pt-3 pb-2'>
                <CardTitle className="text-lg font-semibold">Quick Insert</CardTitle>
            </CardHeader>
            <CardContent className="flex space-x-3 pb-5">
                <Button className="flex-1 blue-btn">
                {/* <Plus className="w-4 h-4 mr-2" /> *
                Income
                </Button>
                <Button className="flex-1 red-btn">
                {/* <Plus className="w-4 h-4 mr-2" /> *
                Expense
                </Button>
            </CardContent>
        </Card>
    )
}

export default QuickInsertCard;
*/

"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useScrollLock } from "@/lib/utils";

// --- Validation schema ---
const insertSchema = z.object({
  date: z.string().nonempty("Date is required"),
  time: z.string().nonempty("Time is required"),
  description: z.string().optional(),
  paymentMethod: z.string().nonempty("Payment method is required"),
  category: z.string().nonempty("Category is required"),
  amount: z
    .number({ invalid_type_error: "Amount must be a number" })
    .min(1, "Amount must be at least 1"),
});

type InsertData = z.infer<typeof insertSchema>;

// Hardcoded dropdown values (later from DB)
const categories = ["Salary", "Freelance", "Bonus", "Investments"];
const paymentMethods = ["Cash", "Card", "Bank Transfer"];

const QuickInsertCard = () => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<"income" | "expense" | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<InsertData>({
    resolver: zodResolver(insertSchema),
    defaultValues: {
      date: new Date().toISOString().slice(0, 10),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      description: "",
      paymentMethod: "",
      category: "",
      amount: 0,
    },
  });

  // Lock scroll when popup is open
  useScrollLock(open);

  const handleOpen = (t: "income" | "expense") => {
    setType(t);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setType(null);
    reset();
  };

  const onSubmit = (data: InsertData) => {
    toast.success(`${type === "income" ? "Income" : "Expense"} added successfully!`);
    console.log("Form submitted:", { ...data, type });
    handleClose();
  };

  return (
    <>
      <Card className="card flex flex-col justify-center gap-3 col-span-3 md:col-span-2">
        <CardHeader className="m-0 pt-3 pb-2">
          <CardTitle className="text-lg font-semibold">Quick Insert</CardTitle>
        </CardHeader>
        <CardContent className="flex space-x-3 pb-5">
          <Button className="flex-1 blue-btn" onClick={() => handleOpen("income")}>
            Income
          </Button>
          <Button className="flex-1 red-btn" onClick={() => handleOpen("expense")}>
            Expense
          </Button>
        </CardContent>
      </Card>

      {open && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[var(--background)] rounded-lg shadow-xl p-6 w-full max-w-lg relative">
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-black dark:hover:text-white"
            >
              ✕
            </button>

            <h2 className="text-lg font-semibold mb-4">
              Add {type === "income" ? "Income" : "Expense"}
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Date */}
              <div className="space-y-2">
                <Label htmlFor="date" className="form-label">
                  Date
                </Label>
                <Input type="date" id="date" {...register("date")} />
                {errors.date && <p className="text-sm text-red-600">{errors.date.message}</p>}
              </div>

              {/* Time */}
              <div className="space-y-2">
                <Label htmlFor="time" className="form-label">
                  Time
                </Label>
                <Input type="time" id="time" {...register("time")} />
                {errors.time && <p className="text-sm text-red-600">{errors.time.message}</p>}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="form-label">
                  Description
                </Label>
                <Input id="description" placeholder="Optional" {...register("description")} />
              </div>

              {/* Payment Method */}
              <div className="space-y-2">
                <Label className="form-label">Payment Method</Label>
                <Select
                  onValueChange={(val) => setValue("paymentMethod", val, { shouldValidate: true })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Payment Method" />
                  </SelectTrigger>
                  <SelectContent className="bg-[var(--background)] py-2">
                    {paymentMethods.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.paymentMethod && (
                  <p className="text-sm text-red-600">{errors.paymentMethod.message}</p>
                )}
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label className="form-label">Category</Label>
                <Select onValueChange={(val) => setValue("category", val, { shouldValidate: true })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent className="bg-[var(--background)] py-2">
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && (
                  <p className="text-sm text-red-600">{errors.category.message}</p>
                )}
              </div>

              {/* Amount */}
              <div className="space-y-2">
                <Label htmlFor="amount" className="form-label">
                  {type === "income" ? "Income (LKR)" : "Expense (LKR)"}
                </Label>
                <Input type="number" id="amount" {...register("amount", { valueAsNumber: true })} />
                {errors.amount && (
                  <p className="text-sm text-red-600">{errors.amount.message}</p>
                )}
              </div>

              <Button type="submit" className={`mb-4 mt-8 w-full ${type === "income" ? "blue-btn" : "red-btn"}`}>
                Save {type}
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default QuickInsertCard;

