/*
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
// import { Calendar } from "@/components/ui/calendar"; // your calendar component
import { format } from "date-fns";

// Dummy Data (later replace with DB data)
const incomeData = [
  { time: "09:30 AM", category: "Salary", description: "Monthly paycheck", method: "Direct Deposit", amount: 5000 },
  { time: "11:15 AM", category: "Freelance", description: "Web design project", method: "PayPal", amount: 1200 },
  { time: "02:45 PM", category: "Investment", description: "Dividends", method: "Brokerage Account", amount: 350 },
];

const expenseData = [
  { time: "10:00 AM", category: "Rent", description: "Monthly rent payment", method: "Bank Transfer", amount: -2500 },
  { time: "12:30 PM", category: "Groceries", description: "Weekly grocery shopping", method: "Credit Card", amount: -250 },
  { time: "04:00 PM", category: "Utilities", description: "Electricity bill", method: "Online Payment", amount: -150 },
  { time: "06:15 PM", category: "Dining", description: "Dinner at a restaurant", method: "Cash", amount: -75 },
];

export default function DailyTransactionsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const totalIncome = incomeData.reduce((acc, d) => acc + d.amount, 0);
  const totalExpenses = Math.abs(expenseData.reduce((acc, d) => acc + d.amount, 0));
  const netBalance = totalIncome - totalExpenses;

  return (
    <div className="p-6 space-y-6">
      {/* Header *
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold">Daily Transactions</h2>
          <p className="text-muted-foreground">
            {date ? `Transactions for ${format(date, "MMMM dd, yyyy")}` : "Select a date"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* <Calendar selected={date} onSelect={setDate} mode="single" className="rounded-md border shadow-md" /> *
          <Button className="blue-btn">+ Add Transaction</Button>
        </div>
      </div>

      {/* Stats *
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Total Income</CardTitle>
          </CardHeader>
          <CardContent className="text-green-500 text-2xl font-semibold">
            LKR {totalIncome.toLocaleString()}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Expenses</CardTitle>
          </CardHeader>
          <CardContent className="text-red-500 text-2xl font-semibold">
            LKR {totalExpenses.toLocaleString()}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Net Balance</CardTitle>
          </CardHeader>
          <CardContent className="text-blue-500 text-2xl font-semibold">
            LKR {netBalance.toLocaleString()}
          </CardContent>
        </Card>
      </div>

      {/* Income + Expenses Tables *
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Income *
        <Card>
          <CardHeader>
            <CardTitle>Income</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b text-left">
                  <th className="p-2">Time</th>
                  <th className="p-2">Category</th>
                  <th className="p-2">Description</th>
                  <th className="p-2">Payment Method</th>
                  <th className="p-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                {incomeData.map((row, idx) => (
                  <tr key={idx} className="border-b last:border-none">
                    <td className="p-2">{row.time}</td>
                    <td className="p-2">{row.category}</td>
                    <td className="p-2">{row.description}</td>
                    <td className="p-2">{row.method}</td>
                    <td className="p-2 font-semibold text-green-500">+ LKR {row.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Expenses *
        <Card>
          <CardHeader>
            <CardTitle>Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b text-left">
                  <th className="p-2">Time</th>
                  <th className="p-2">Category</th>
                  <th className="p-2">Description</th>
                  <th className="p-2">Payment Method</th>
                  <th className="p-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                {expenseData.map((row, idx) => (
                  <tr key={idx} className="border-b last:border-none">
                    <td className="p-2">{row.time}</td>
                    <td className="p-2">{row.category}</td>
                    <td className="p-2">{row.description}</td>
                    <td className="p-2">{row.method}</td>
                    <td className="p-2 font-semibold text-red-500">- LKR {Math.abs(row.amount).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
*/

"use client";

import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import DatePicker from "@/components/date-picker-trans";
import { useState } from "react";
import InsertTrans from "@/components/insert-trans";
import IncomeCard from "@/components/income-card";
import BalanceCard from "@/components/balance-card";
import ExpenseCard from "@/components/expense-card";
import IncomeChart from "@/components/income-chart";
import ExpenseChart from "@/components/expense-chart";
import PaymentChart from "@/components/payment-chart";
import TransactionTable from "@/components/transaction-table";

const DailyTransactionsPage = () => {
    const params = useParams<{ date?: string }>();
    const date = params?.date ?? null;
    const [selectedDate, setSelectedDate] = useState(new Date(date as string));

    const router = useRouter();

    return (
        <div className="min-h-screen">

            <div className="mx-auto px-10 sm:px-6 lg:px-20 pt-4 pb-8">

                {/* Navigator */}
                <div className="text-sm pb-4">
                  <span
                    className="opacity-50 cursor-pointer hover:underline"
                    onClick={() => router.push('/dashboard')}
                  >
                    Dashboard
                  </span> 
                  &nbsp; &gt; &nbsp;Daily Transactions
                </div>

                {/* Header */}
                <div className="flex justify-between items-center mb-12">

                    <div>
                      <h1 className="">
                          <span className="text-2xl font-bold">Transactions :</span>
                          <span className="text-xl opacity-50">&nbsp;&nbsp;{format(selectedDate, "MMMM dd, yyyy")}</span>
                      </h1>
                      <p className="text-xs p-1 opacity-60">View and manage your income and expenses for the selected day.</p>
                    </div>
                    
                    {/* Date Picker */}
                    <DatePicker 
                        selectedDate={selectedDate} 
                        setSelectedDate={setSelectedDate} 
                    />

                    <InsertTrans />

                </div>

                {/* Body */}
                <div className="flex flex-col gap-6">

                  <div className="grid grid-cols-1 md:grid-cols-9 gap-6">
                  
                    {/* Income Card */}
                    <IncomeCard />

                    {/* Expenses Card */}
                    <ExpenseCard />

                    {/* Balance Card */}
                    <BalanceCard />
                    
                  </div> 

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                    {/* Income Card */}
                    <IncomeChart />

                    {/* Expenses Card */}
                    <ExpenseChart />

                    {/* Balance Card */}
                    <PaymentChart />
                    
                  </div>

                  <div className="flex flex-col gap-6">

                    {/* Income */}
                    <TransactionTable type={"income"} />

                    {/* Expense */}
                    <TransactionTable type={"expense"} />

                  </div>        
                </div>
            </div>

        </div>
    );
}

export default DailyTransactionsPage;