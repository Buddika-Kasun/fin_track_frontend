'use client';

import { useState } from 'react';
import IncomeCard from '@/components/income-card';
import ExpenseCard from '@/components/expense-card';
import BalanceCard from '@/components/balance-card';
import QuickInsertCard from '@/components/insert-card';
import TrendChart from '@/components/trend-chart';
import PaymentChart from '@/components/payment-chart';
import ExpenseChart from '@/components/expense-chart';
import IncomeChart from '@/components/income-chart';
import CalenderCard from '@/components/calender-card';
import DatePicker from '@/components/date-picker';

export default function Dashboard() {
  
    const [selectedDate, setSelectedDate] = useState(new Date());

    return (
        <div className="min-h-screen">

            <div className="mx-auto px-10 sm:px-6 lg:px-20 py-8">

                {/* Header */}
                <div className="flex justify-between items-center mb-12">

                    <h1 className="text-2xl font-bold">Dashboard</h1>
                    
                    {/* Date Picker */}
                    <DatePicker 
                        selectedDate={selectedDate} 
                        setSelectedDate={setSelectedDate} 
                    />

                </div>

                {/* Body */}
                <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
                    <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-11 gap-6">
                        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6"> */}

                            {/* Income Card */}
                            <IncomeCard />

                            {/* Expenses Card */}
                            <ExpenseCard />

                            {/* Balance Card */}
                            <BalanceCard />

                            {/* Quick Insert Card */}
                            <QuickInsertCard />

                        {/* </div> */}
                    </div>
                    
                    {/* Left Column - Main Content */}
                    <div className="lg:col-span-4 space-y-6">

                        {/* Top Charts Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                            {/* Income & Expenses Trend */}
                            <TrendChart />

                            {/* Payment Method Totals */}
                            <PaymentChart />
                            
                        </div>

                        {/* Bottom Charts Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            
                            {/* Expenses by Type */}
                            <ExpenseChart />

                            {/* Income by Type */}
                            <IncomeChart />

                        </div>
                        
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="space-y-6 lg:col-span-2">

                        {/* Calendar */}
                        <CalenderCard 
                            selectedDate={selectedDate} 
                            setSelectedDate={setSelectedDate} 
                        />
                        
                    </div>
                </div>

            </div>

        </div>
    );
}