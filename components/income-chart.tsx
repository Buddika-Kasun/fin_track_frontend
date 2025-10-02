import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { TrendingUp } from "lucide-react";
import { useTheme } from "next-themes";
import { getRandomColor } from "@/lib/utils";
import { useMemo } from "react";

const IncomeChart = () => {

    const { theme } = useTheme();

    const data = useMemo(
        () => ({
            monthData: {
                value: "+$800",
                percentage: "+5%",
            },
            incomeByTypeData: [
                { type: "Salary", amount: 480, color: getRandomColor() },
                { type: "Freelance", amount: 200, color: getRandomColor() },
                { type: "Bonus", amount: 100, color: getRandomColor() },
                { type: "Investments", amount: 20, color: getRandomColor() },
            ],
        }),
        [] // run only once
    );

    return (
        <Card className='card'>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="text-lg font-semibold opacity-80">Income by Type</CardTitle>
                    <div className="flex items-center text-sm text-green-600">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    Current Month {data.monthData.percentage}
                    </div>
                </div>
                <div className="text-2xl font-bold">{data.monthData.value}</div>
            </CardHeader>
            <CardContent>
            <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                    data={data.incomeByTypeData} 
                    margin={{ 
                        top: 20, 
                        right: 30, 
                        left: 20, 
                        bottom: 20 
                    }}
                >
                    <XAxis
                    dataKey="type"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: theme === "dark" ? "#D1D5DC" : "#6A7282",}}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                    />
                    <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                    tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip
                    formatter={(value: any) => [`$${value}`, 'Amount']}
                    labelStyle={{ color:'' }}
                    contentStyle={{
                        backgroundColor: theme === "dark" ? "#11182777" : "#ededed77",
                        border: '1px solid',
                        borderColor: theme === "dark" ? "#11182780" : "#ededed",
                        borderRadius: '8px'
                    }}
                    />
                    {/* <Bar
                    dataKey="amount"
                    fill={getRandomColor()}
                    radius={[4, 4, 0, 0]}
                    name="Income Amount"
                    /> */}
                    <Bar dataKey="amount" radius={[4, 4, 0, 0]} name="Income Amount">
                        {data.incomeByTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                </BarChart>
                </ResponsiveContainer>
            </div>
            </CardContent>
        </Card>
    )
}

export default IncomeChart;