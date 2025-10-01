import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { CreditCard } from "lucide-react";

const BalanceCard = () => {

    const data = {
        total: "$3,079.75",
    };

    return (
        <Card className='card flex col-span-3'>
            <div className='flex-3 flex flex-col justify-between'>
                <CardHeader className="flex flex-row items-center justify-between pb-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Balance
                </CardTitle>
                {/* <CreditCard className="text-blue-600 dark:text-blue-700 bg-blue-200 dark:bg-blue-300 rounded-full p-2 w-8 h-8" /> */}
                </CardHeader>
                <CardContent className='pt-2 pb-4'>
                    <div className="text-3xl font-bold py-2">{data.total}</div>
                    <p className="text-xs text-muted-foreground mt-1 text-blue-600 dark:text-blue-700">
                        Your current balance
                    </p>
                </CardContent>
            </div>
            <div className='flex flex-1 items-center justify-end pr-8'>
                    <CreditCard className="text-blue-600 dark:text-blue-700 bg-blue-200 dark:bg-blue-300 rounded-full p-4 w-16 h-16" />
            </div>
        </Card>
    )
}

export default BalanceCard;