import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { TrendingUp } from "lucide-react";
import { PieChart, Cell, Pie, ResponsiveContainer, Tooltip } from "recharts";
import { useTheme } from "next-themes";
import { getRandomColor } from "@/lib/utils";
import { useMemo } from "react";

const PaymentChart = () => {

    const { theme } = useTheme();

    const paymentMethodData = useMemo(
        () => [
            { name: "Cash", value: 60, percentage: 15, color: getRandomColor() },
            { name: "Credit Card", value: 150, percentage: 50, color: getRandomColor() },
            { name: "Bank Transfer", value: 90, percentage: 25, color: getRandomColor() },
        ],
        [] // empty deps → only generated once
    );

    return (
        <Card className='card'>
            <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle className="text-lg font-semibold opacity-80">Payment Method Totals</CardTitle>
                <div className="flex items-center text-sm text-green-600">
                <TrendingUp className="w-4 h-4 mr-1" />
                Current Month +2%
                </div>
            </div>
            <div className="text-2xl font-bold">+$300</div>
            </CardHeader>
            <CardContent>
            <div className="flex items-center justify-center h-48">
                <div className="relative">
                <ResponsiveContainer width={200} height={200}>
                    <PieChart className=''>
                    <Pie                         
                        data={paymentMethodData}
                        cx={100}
                        cy={100}
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={0}
                        stroke={theme === "dark" ? "#0b111c" : "#e9e9ec"}
                        strokeWidth={2}
                        dataKey="percentage"
                    >
                        {paymentMethodData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value, name) => [`${value}%`, name]}
                        labelFormatter={(label) => `${label}`}
                        contentStyle={{
                            backgroundColor: theme === "dark" ? "#11182777" : "#ededed77",
                            border: '1px solid',
                            borderColor: theme === "dark" ? "#11182780" : "#ededed",
                            borderRadius: '8px',
                            color: 'white'
                        }}
                    />
                    </PieChart>
                </ResponsiveContainer>
                </div>
                <div className="ml-6 space-y-2">
                {paymentMethodData.map((item, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                    <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="form-label">{item.name}: ${item.value} ({item.percentage}%)</span>
                    </div>
                ))}
                </div>
            </div>
            </CardContent>
        </Card>
    )
}

export default PaymentChart;