"use client"

import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", income: 4500, expense: 2400 },
  { month: "Feb", income: 2500, expense: 3398 },
  { month: "Mar", income: 5000, expense: 2000 },
  { month: "Apr", income: 2780, expense: 5908 },
  { month: "May", income: 4890, expense: 2800 },
  { month: "Jun", income: 6390, expense: 7700 },
  { month: "Jul", income: 3490, expense: 5500 },
];

const ChartsSection = () => {
  return (
    <section className="mb-6 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Expense Breakdown */}
          <Card className='card hover:scale-102 h-full flex flex-col justify-between'>
            <CardHeader>
              <CardTitle className='text-md font-bold'>Expense Breakdown</CardTitle>
              <p className="text-xs text-muted-foreground">
                See where your money goes with a detailed category breakdown.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-5 pb-5">
                <div className='flex items-center justify-between'>
                  <div className="text-sm w-60">
                    Housing
                  </div>
                  <div className="flex w-full bg-secondary rounded-full relative">
                    <div className="bg-blue-500 h-3 rounded-full z-1" style={{ width: '60%' }}></div>
                    <div className="absolute right-0 bg-gray-300 opacity-60 dark:opacity-10 h-3 rounded-r-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div className='flex items-center justify-between'>
                  <div className="text-sm w-60">
                    Food & Dining                  </div>
                  <div className="w-full bg-secondary rounded-full relative flex">
                    <div className="bg-red-500 h-3 rounded-full z-1" style={{ width: '25%' }}></div>
                    <div className="absolute right-0 bg-gray-300 opacity-60 dark:opacity-10 h-3 rounded-r-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div className='flex items-center justify-between'>
                  <div className="text-sm w-60">
                    Transportation
                  </div>
                  <div className="w-full bg-secondary rounded-full relative flex">
                    <div className="bg-orange-500 h-3 rounded-full z-1" style={{ width: '20%' }}></div>
                    <div className="absolute right-0 bg-gray-300 opacity-60 dark:opacity-10 h-3 rounded-r-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div className='flex items-center justify-between'>
                  <div className="text-sm w-60">
                    Entertainment                  </div>
                  <div className="w-full bg-secondary rounded-full relative flex">
                    <div className="bg-purple-500 h-3 rounded-full z-1" style={{ width: '15%' }}></div>
                    <div className="absolute right-0 bg-gray-300 opacity-60 dark:opacity-10 h-3 rounded-r-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Income vs Expense Chart */}
          <Card className="card hover:scale-102">
            <CardHeader>
              <CardTitle className="text-md font-bold">Income vs. Expense</CardTitle>
              <p className="text-xs text-muted-foreground">
                Track your cash flow over time to ensure you&apos;re on the right track.
              </p>
            </CardHeader>
            <CardContent>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%" className='sub-card rounded-lg py-1 pr-6 pt-8'>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" fontSize={10} />
                    <YAxis fontSize={10} />
                    {/* <Tooltip /> */}
                    <Line
                      type="monotone"
                      dataKey="income"
                      stroke="#10b981" // green
                      strokeWidth={8}
                      dot={true}
                      activeDot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="expense"
                      stroke="#ef4444" // red
                      strokeWidth={8}
                      dot={true}
                      activeDot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default ChartsSection;