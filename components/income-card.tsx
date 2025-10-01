import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { TrendingUp } from "lucide-react";

const IncomeCard = () => {

    const data = {
        total: '$5,230.50',
        monthPercentage: '+12%'
    };

    return (
        <Card className='card flex col-span-3'>
            <div className='flex-3 flex flex-col justify-between'>
                <CardHeader className="flex flex-row items-center justify-between pb-0">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Income
                    </CardTitle>
                    {/* <TrendingUp className="text-green-600 dark:text-green-700 bg-green-200 dark:bg-green-300 rounded-full p-2 w-8 h-8" /> */}
                </CardHeader>
                <CardContent className='pt-2 pb-4'>
                    <div className="text-3xl font-bold py-2">{data.total}</div>
                    <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {data.monthPercentage} vs last month
                    </p>
                </CardContent>
            </div>
            <div className='flex flex-1 items-center justify-end pr-8'>
                    <TrendingUp className="text-green-600 dark:text-green-700 bg-green-200 dark:bg-green-300 rounded-full p-4 w-16 h-16" />
            </div>
        </Card>
    )
}

export default IncomeCard;