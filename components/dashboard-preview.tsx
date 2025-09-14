import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, CreditCard, ChevronDown } from 'lucide-react';

const DashboardPreview = () => {
  return (
    <section className="px-4 mb-6">
      <div className="container mx-auto max-w-6xl p-6 card hover:scale-102">
        <div className="flex items-center justify-between py-2 border-b border-gray-300 dark:border-gray-600">
          <h2 className="text-md font-bold">Dashboard Preview</h2>
          <Button variant="outline" size="sm" className='border-0 text-gray-600 dark:text-gray-400 text-xs'>
            This Month
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
          {/* Income Card */}
          <Card className='sub-card'>
            <CardHeader className="flex flex-row items-center justify-between pb-0">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Income
              </CardTitle>
              <TrendingUp className="text-green-600 dark:text-green-700 bg-green-200 dark:bg-green-300 rounded-full p-2 w-8 h-8" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">$5,230.50</div>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +12% vs last month
              </p>
            </CardContent>
          </Card>

          {/* Expenses Card */}
          <Card className='sub-card'>
            <CardHeader className="flex flex-row items-center justify-between pb-0">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Expenses
              </CardTitle>
              <TrendingDown className="text-red-600 dark:text-red-700 bg-red-200 dark:bg-red-300 rounded-full p-2 w-8 h-8" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">$2,150.75</div>
              <p className="text-xs text-red-600 flex items-center mt-1">
                <TrendingDown className="h-3 w-3 mr-1" />
                -6% vs last month
              </p>
            </CardContent>
          </Card>

          {/* Balance Card */}
          <Card className='sub-card'>
            <CardHeader className="flex flex-row items-center justify-between pb-0">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Balance
              </CardTitle>
              <CreditCard className="text-blue-600 dark:text-blue-700 bg-blue-200 dark:bg-blue-300 rounded-full p-2 w-8 h-8" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">$3,079.75</div>
              <p className="text-xs text-muted-foreground mt-1 text-blue-600 dark:text-blue-700">
                Your current balance
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default DashboardPreview;