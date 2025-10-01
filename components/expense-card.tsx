import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { TrendingDown } from "lucide-react";

const ExpenseCard = () => {

    const data = {
        total: "$2,150.75",
        monthPercentage: "-6%"
    }

    return (
        <Card className='card flex col-span-3'>
            <div className='flex-3 flex flex-col justify-between'>
                <CardHeader className="flex flex-row items-center justify-between pb-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Expenses
                </CardTitle>
                {/* <TrendingDown className="text-red-600 dark:text-red-700 bg-red-200 dark:bg-red-300 rounded-full p-2 w-8 h-8" /> */}
                </CardHeader>
                <CardContent className='pt-2 pb-4'>
                    <div className="text-3xl font-bold py-2">{data.total}</div>
                    <p className="text-xs text-red-600 flex items-center mt-1">
                        <TrendingDown className="h-3 w-3 mr-1" />
                        {data.monthPercentage} vs last month
                    </p>
                </CardContent>
            </div>
            <div className='flex flex-1 items-center justify-end pr-8'>
                    <TrendingDown className="text-red-600 dark:text-red-700 bg-red-200 dark:bg-red-300 rounded-full p-4 w-16 h-16" />
            </div>
        </Card>
    )
}

export default ExpenseCard;