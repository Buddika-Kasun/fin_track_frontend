/*
import { TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { getRandomColor } from "@/lib/utils";

const ExpenseChart = () => {

    const data = {
        monthData: {
            value: "-$500",
            percentage: "-3%"
        },
        expenseData: [
            { category: 'Rent', amount: 225, percentage: 45, color: getRandomColor() },
            { category: 'Utilities', amount: 100, percentage: 20, color: getRandomColor() },
            { category: 'Groceries', amount: 150, percentage: 30, color: getRandomColor() },
            { category: 'Entertainment', amount: 25, percentage: 5, color: getRandomColor() },
        ]
    };

    return (
        <Card className='card'>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="text-lg font-semibold">Expenses by Type</CardTitle>
                    <div className="flex items-center text-sm text-red-600">
                    <TrendingDown className="w-4 h-4 mr-1" />
                        Current Month {data.monthData.percentage}
                    </div>
                </div>
                <div className="text-2xl font-bold">{data.monthData.value}</div>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {data.expenseData
                        .slice() // make a shallow copy so original data is untouched
                        .sort((a, b) => b.percentage - a.percentage) // ascending by percentage
                        .map((item, index) => (
                        <div key={index}>
                            <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium form-label">{item.category}</span>
                            <span className="text-sm form-label">
                                ${item.amount} ({item.percentage}%)
                            </span>
                            </div>
                            <div className="flex w-full bg-secondary rounded-full relative">
                            <div
                                className="h-3 rounded-full z-1"
                                style={{
                                width: `${item.percentage}%`,
                                backgroundColor: getRandomColor(),
                                }}
                            ></div>
                            <div
                                className="absolute right-0 bg-gray-300 opacity-60 dark:opacity-10 h-3 rounded-r-full"
                                style={{ width: "99%" }}
                            ></div>
                            </div>
                        </div>
                        ))}
                </div>
            </CardContent>
        </Card>
    )
}

export default ExpenseChart;
*/

import { TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useEffect, useMemo, useState } from "react";
import { getRandomColor } from "@/lib/utils";

const ExpenseChart = () => {
  // keep data + random colors stable
  const data = useMemo(
    () => ({
      monthData: {
        value: "-$500",
        percentage: "-3%",
      },
      expenseData: [
        { category: "Rent", amount: 225, percentage: 45 },
        { category: "Utilities", amount: 100, percentage: 20 },
        { category: "Groceries", amount: 150, percentage: 30 },
        { category: "Entertainment", amount: 25, percentage: 5 },
      ].map((item) => ({ ...item, color: getRandomColor() })),
    }),
    []
  );

  // state to control animation
  const [animatedPercentages, setAnimatedPercentages] = useState(
    data.expenseData.map(() => 0)
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimatedPercentages(data.expenseData.map((item) => item.percentage));
    }, 200); // small delay for smooth load
    return () => clearTimeout(timeout);
  }, [data.expenseData]);

  return (
    <Card className="card">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg font-semibold opacity-80">
            Expenses by Type
          </CardTitle>
          <div className="flex items-center text-sm text-red-600">
            <TrendingDown className="w-4 h-4 mr-1" />
            Current Month {data.monthData.percentage}
          </div>
        </div>
        <div className="text-2xl font-bold">{data.monthData.value}</div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {data.expenseData
            .slice()
            .sort((a, b) => b.percentage - a.percentage)
            .map((item, index) => (
              <div key={index}>
                {/* Category + Value */}
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">{item.category}</span>
                  <span className="text-sm">
                    ${item.amount} ({item.percentage}%)
                  </span>
                </div>

                {/* Animated Progress Bar */}
                <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-3 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${animatedPercentages[index]}%`,
                      backgroundColor: item.color,
                    }}
                  ></div>
                </div>
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ExpenseChart;
