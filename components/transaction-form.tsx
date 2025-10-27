"use client"
import { Button } from "@radix-ui/themes";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useScrollLock } from "@/hooks/useScrollLock";
import { CreateTransactionDTO, InsertData, InsertFormProps, insertSchema } from "@/types/transaction.type";
import { useSettings } from "@/context/settingsContext";
import { useEffect, useState } from "react";
import { Setting } from "@/types/settings.type";
import { useLoading } from "@/context/loadingContext";
import Loader from "./loader";
import { useSearchParams } from "next/navigation";
import { createTransaction } from "@/api/transactionsApi";

const TransactionForm = ({ type, close, transaction }: InsertFormProps) => {

  const { settings } = useSettings();

  const { isLoading, setIsLoading } = useLoading();

  const searchParams = useSearchParams();
  const urlDate = searchParams.get("date");

  const [categories, setCategories] = useState<Setting[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<Setting[]>([]);
  
  useEffect(() => {
    setCategories(settings[type]);
    setPaymentMethods(settings['payment'])
  }, [type, settings]);
 
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<InsertData>({
    resolver: zodResolver(insertSchema),
    defaultValues: transaction
      ? { ...transaction } // 👈 pre-fill when editing
      : {
          date: urlDate || new Date().toISOString().slice(0, 10),
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false, // or true for AM/PM
          }),
          description: "",
          paymentMethod: "",
          category: "",
          amount: 0,
        },
  });


  // Lock scroll when popup is open
  useScrollLock(true);

  const handleClose = () => {
    close();
    reset();
  };

  const onChange = (val: string, input: 'category' | 'paymentMethod') => {
    if (["income", "expense", "payment"].includes(val)) {
      setIsLoading(true);
      window.location.href = `/settings?open=true&type=${val}`;
    } else {
      setValue(input, val, { shouldValidate: true });
    }
  };

  const onSubmit = async (data: InsertData) => {
    setIsLoading(true);
    try {
      const payload: CreateTransactionDTO = {
        ...data,
        type,                   // include transaction type
        amount: Number(data.amount),
        //date: data.date,        // already correct
        //time: data.time,
        category_id: data.category,
        paymentMethod_id: data.paymentMethod,
      };

      await createTransaction(payload);

      toast.success(
        `${type === "income" ? "Income" : "Expense"} added successfully!`
      );

      handleClose();
    } catch (error) {
      console.error("Submit Error:", error);
      toast.error("Failed to add transaction!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 overflow-auto">
      {isLoading && <Loader />}
      <div className="bg-[var(--background)] rounded-lg shadow-xl p-6 w-full max-w-lg relative">
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black dark:hover:text-white cursor-pointer"
        >
          ✕
        </button>

        <h2 className="text-lg font-semibold mb-4">
          {transaction ? "Edit" : "Add"} {type === "income" ? "Income" : "Expense"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date" className="form-label">Date</Label>
            <Input type="date" id="date" {...register("date")} />
            {errors.date && <p className="text-sm text-red-600">{errors.date.message}</p>}
          </div>

          {/* Time */}
          <div className="space-y-2">
            <Label htmlFor="time" className="form-label">Time</Label>
            <Input type="time" id="time" {...register("time")} />
            {errors.time && <p className="text-sm text-red-600">{errors.time.message}</p>}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label className="form-label">Category</Label>
            <Select
              defaultValue={transaction?.category}
              onValueChange={(val) => onChange(val, 'category')}
            >
              <SelectTrigger className="cursor-pointer">
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent className="bg-[var(--background)] py-2">
                {categories.map((c) => (
                  <SelectItem key={c._id} value={c._id ?? ''} className="cursor-pointer hover:bg-gray-500">
                    {c.name}
                  </SelectItem>
                ))}
                <SelectItem value={`${type}`} className="blue-btn">
                  Add Category
                </SelectItem>
              </SelectContent>
            </Select>
            {errors.category && <p className="text-sm text-red-600">{errors.category.message}</p>}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="form-label">Description</Label>
            <Input id="description" placeholder="Optional" {...register("description")} />
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <Label className="form-label">Payment Method</Label>
            <Select
              defaultValue={transaction?.paymentMethod}
              onValueChange={(val) => onChange(val, 'paymentMethod')}
            >
              <SelectTrigger className="cursor-pointer">
                <SelectValue placeholder="Select Payment Method" />
              </SelectTrigger>
              <SelectContent className="bg-[var(--background)] py-2">
                {paymentMethods.map((m) => (
                  <SelectItem key={m._id} value={m._id ?? ''} className="cursor-pointer hover:bg-gray-500">
                    {m.name}
                  </SelectItem>
                ))}
                <SelectItem value={'payment'} className="blue-btn">
                  Add Method
                </SelectItem>
              </SelectContent>
            </Select>
            {errors.paymentMethod && <p className="text-sm text-red-600">{errors.paymentMethod.message}</p>}
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount" className="form-label">
              {type === "income" ? "Income (LKR)" : "Expense (LKR)"}
            </Label>
            <Input type="number" id="amount" {...register("amount", { valueAsNumber: true })} />
            {errors.amount && <p className="text-sm text-red-600">{errors.amount.message}</p>}
          </div>

          <div className="flex gap-4">
            <Button
              type="submit"
              className={`mb-4 mt-8 w-full rounded-md p-2 blue-btn flex-2`}
            >
              {transaction ? "Update" : "Save"} {type}
            </Button>
            <Button
              type="reset"
              className={`mb-4 mt-8 w-full rounded-md p-2 red-btn flex-1`}
            >
              Clear
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
