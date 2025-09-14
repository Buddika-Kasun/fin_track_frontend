import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { traceDeprecation } from 'process';

const TransactionsTable = () => {
  const transactions = [
    {
      date: 'Oct 26',
      description: 'Monthly Salary',
      category: 'Income',
      amount: '+$2,500.00',
      isPositive: true,
    },
    {
      date: 'Oct 25',
      description: 'Grocery Store',
      category: 'Food',
      amount: '-$75.40',
      isPositive: false,
    },
    {
      date: 'Oct 24',
      description: 'Gas Station',
      category: 'Transport',
      amount: '-$62.10',
      isPositive: false,
    },
    {
      date: 'Oct 23',
      description: 'Movie Tickets',
      category: 'Fun',
      amount: '-$28.00',
      isPositive: false,
    },
  ];

  return (
    <section className="pb-16 px-4 bg-muted/50">
      <div className="container mx-auto max-w-6xl">
        <Card className='card hover:scale-102'>
          <CardHeader>
            <CardTitle className='text-md font-bold'>Recent Transactions</CardTitle>
            <p className="text-xs text-muted-foreground">
              A quick look at your latest financial activities.
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto rounded-md">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-300 dark:bg-[var(--background)]">
                    <th className="text-left py-3 px-4 font-semibold text-xs text-muted-foreground">
                      DATE
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-xs text-muted-foreground">
                      DESCRIPTION
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-xs text-muted-foreground">
                      CATEGORY
                    </th>
                    <th className="text-right py-3 px-4 font-semibold text-xs text-muted-foreground">
                      AMOUNT
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction, index) => (
                    <tr key={index} className="border-b border-gray-300 dark:border-gray-800">
                      <td className="py-3 px-4 text-xs opacity-80">{transaction.date}</td>
                      <td className="py-3 px-4 text-xs opacity-80 font-medium">
                        {transaction.description}
                      </td>
                      <td className="py-3 px-4 text-xs opacity-80 text-muted-foreground">
                        {transaction.category}
                      </td>
                      <td className={`py-3 px-4 text-xs opacity-80 text-right font-medium ${
                        transaction.isPositive ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default TransactionsTable;