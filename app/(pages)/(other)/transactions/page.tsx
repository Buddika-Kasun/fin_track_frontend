"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { format } from "date-fns";
import DatePicker from "@/components/date-picker-trans";
import { useState, useEffect } from "react";
import InsertTrans from "@/components/insert-trans";
import IncomeCard from "@/components/income-card";
import BalanceCard from "@/components/balance-card";
import ExpenseCard from "@/components/expense-card";
import IncomeChart from "@/components/income-chart";
import ExpenseChart from "@/components/expense-chart";
import PaymentChart from "@/components/payment-chart";
import TransactionTable from "@/components/transaction-table";
import { useLoading } from "@/context/loadingContext";
//import { PageLoader } from "@/components/pageLoader";

const DailyTransactionsPage = () => {
  const router = useRouter();
  const params = useSearchParams();
  
  // Get date from query param or default to today
  const queryDate = params.get("date");
  const defaultDate = queryDate ? new Date(queryDate) : new Date();
  
  const [selectedDate, setSelectedDate] = useState(defaultDate);

  const { isLoading, setIsLoading } = useLoading();

  // Sync selectedDate when query param changes (for browser back/forward)
  useEffect(() => {
    if (queryDate) {
      setSelectedDate(new Date(queryDate));
      setIsLoading(false);
    }
  }, [queryDate, setIsLoading]);

  // Update query param when date changes
  const handleDateChange = (date: Date) => {
    setIsLoading(true);
    //setSelectedDate(date);
    const isoDate = date.toISOString().split("T")[0];
    router.push(`/transactions?date=${isoDate}`);
    // fetchTransactions(isoDate); // call API here
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto px-10 sm:px-6 lg:px-20 py-8">
        {/* Navigator */}
        {/* <div className="text-sm pb-4">
          <span
            className="opacity-50 cursor-pointer hover:underline"
            onClick={() => router.push('/dashboard')}
          >
            Dashboard
          </span> 
          &nbsp; &gt; &nbsp;Daily Transactions
        </div> */}

        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="pt-2">
              <span className="text-2xl font-bold">Transactions :</span>
              <span className="text-xl opacity-50">&nbsp;&nbsp;{format(selectedDate, "MMMM dd, yyyy")}</span>
            </h1>
            <p className="text-xs p-1 opacity-60">View and manage your income and expenses for the selected day.</p>
          </div>
          
          {/* Date Picker */}
          <DatePicker 
            selectedDate={selectedDate} 
            setSelectedDate={handleDateChange} 
          />

          <InsertTrans />
        </div>

        {/* Body */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-9 gap-6">
            <IncomeCard />
            <ExpenseCard />
            <BalanceCard />
          </div> 

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <IncomeChart />
            <ExpenseChart />
            <PaymentChart />
          </div>

          <div className="flex flex-col gap-6">
            <TransactionTable type={"income"} />
            <TransactionTable type={"expense"} />
          </div>        
        </div>
      </div>

      {/* {isLoading && <PageLoader />} */}

    </div>
  );
};

export default DailyTransactionsPage;
