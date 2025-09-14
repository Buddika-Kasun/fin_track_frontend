// 'use client';

// import { useMemo, useState } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Calendar } from '@/components/ui/calendar';
// import { Progress } from '@/components/ui/progress';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { 
//   LineChart, 
//   Line, 
//   XAxis, 
//   YAxis, 
//   ResponsiveContainer, 
//   PieChart, 
//   Pie, 
//   Cell, 
//   BarChart, 
//   Bar,
//   Tooltip,
//   Legend
// } from 'recharts';
// import { CalendarDays, TrendingUp, TrendingDown, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

// const incomeExpenseData = [
//   { month: 'Jan', income: 8000, expenses: 3200 },
//   { month: 'Feb', income: 6500, expenses: 2800 },
//   { month: 'Mar', income: 9200, expenses: 4100 },
//   { month: 'Apr', income: 7800, expenses: 3500 },
//   { month: 'May', income: 11500, expenses: 4800 },
//   { month: 'Jun', income: 8900, expenses: 4200 },
// ];

// const paymentMethodData = [
//   { name: 'Cash', value: 60, percentage: 25, color: '#E5E7EB' },
//   { name: 'Credit Card', value: 150, percentage: 50, color: '#8B5CF6' },
//   { name: 'Bank Transfer', value: 90, percentage: 25, color: '#3B82F6' },
// ];

// const expenseData = [
//   { category: 'Rent', amount: 225, percentage: 45, color: '#F97316' },
//   { category: 'Utilities', amount: 100, percentage: 20, color: '#F97316' },
//   { category: 'Groceries', amount: 150, percentage: 30, color: '#F97316' },
//   { category: 'Entertainment', amount: 25, percentage: 5, color: '#F97316' },
// ];

// const incomeByTypeData = [
//   { type: 'Salary', amount: 480 },
//   { type: 'Freelance', amount: 200 },
//   { type: 'Bonus', amount: 100 },
//   { type: 'Investments', amount: 20 },
// ];

// // Custom tooltip component
// const CustomTooltip = ({ active, payload, label }: any) => {
//   if (active && payload && payload.length) {
//     return (
//       <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
//         <p className="font-medium text-gray-900">{label}</p>
//         {payload.map((entry: any, index: number) => (
//           <p key={index} className="text-sm" style={{ color: entry.color }}>
//             {entry.name}: ${entry.value?.toLocaleString()}
//           </p>
//         ))}
//       </div>
//     );
//   }
//   return null;
// };

// export default function Dashboard() {
//   const [date, setDate] = useState<Date | undefined>(new Date(2024, 6, 5)); // July 5, 2024
//   const [selectedDateRange, setSelectedDateRange] = useState('July 1, 2024 - July 31, 2024');

//   const [calendarMonth, setCalendarMonth] = useState(new Date(2024, 6)); // July 2024

//   // Generate years array (current year ± 10 years)
//   const currentYear = new Date().getFullYear();
//   const years = useMemo(() => {
//     const yearArray = [];
//     for (let i = currentYear - 10; i <= currentYear + 10; i++) {
//       yearArray.push(i);
//     }
//     return yearArray;
//   }, [currentYear]);

//   const months = [
//     'January', 'February', 'March', 'April', 'May', 'June',
//     'July', 'August', 'September', 'October', 'November', 'December'
//   ];

//   const handleMonthChange = (monthIndex: string) => {
//     const newDate = new Date(calendarMonth.getFullYear(), parseInt(monthIndex));
//     setCalendarMonth(newDate);
//   };

//   const handleYearChange = (year: string) => {
//     const newDate = new Date(parseInt(year), calendarMonth.getMonth());
//     setCalendarMonth(newDate);
//   };

//   const navigateMonth = (direction: 'prev' | 'next') => {
//     const newDate = new Date(calendarMonth);
//     if (direction === 'prev') {
//       newDate.setMonth(newDate.getMonth() - 1);
//     } else {
//       newDate.setMonth(newDate.getMonth() + 1);
//     }
//     setCalendarMonth(newDate);
//   };


//   return (
//     <div className="min-h-screen bg-gray-50">
      
//       <div className="mx-auto px-10 sm:px-6 lg:px-20 py-8">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-8">
//           <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
//           <div className="flex items-center space-x-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border">
//             <CalendarDays className="w-4 h-4" />
//             <span>{selectedDateRange}</span>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
//           {/* Left Column - Main Content */}
//           <div className="lg:col-span-3 space-y-6">
//             {/* Financial Overview Cards */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//               <Card>
//                 <CardHeader className="pb-2">
//                   <CardTitle className="text-sm font-medium text-gray-600">Total Income</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold text-gray-900">$12,500</div>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardHeader className="pb-2">
//                   <CardTitle className="text-sm font-medium text-gray-600">Total Expenses</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold text-gray-900">$4,200</div>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardHeader className="pb-2">
//                   <CardTitle className="text-sm font-medium text-gray-600">Balance</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl font-bold text-green-600">$8,300</div>
//                 </CardContent>
//               </Card>
//             </div>

//             {/* Charts Row */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//               {/* Income & Expenses Trend */}
//               <Card>
//                 <CardHeader>
//                   <div className="flex justify-between items-center">
//                     <CardTitle className="text-lg font-semibold">Income & Expenses Trend</CardTitle>
//                     <div className="flex items-center text-sm text-green-600">
//                       <TrendingUp className="w-4 h-4 mr-1" />
//                       Current Month +6%
//                     </div>
//                   </div>
//                   <div className="text-2xl font-bold">+$1200</div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="h-48">
//                     <ResponsiveContainer width="100%" height="100%">
//                       <LineChart data={incomeExpenseData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
//                         <XAxis 
//                           dataKey="month" 
//                           axisLine={false}
//                           tickLine={false}
//                           tick={{ fontSize: 12, fill: '#6B7280' }}
//                         />
//                         <YAxis 
//                           axisLine={false}
//                           tickLine={false}
//                           tick={{ fontSize: 12, fill: '#6B7280' }}
//                           tickFormatter={(value) => `$${value / 1000}k`}
//                         />
//                         <Tooltip content={<CustomTooltip />} />
//                         <Line 
//                           type="monotone" 
//                           dataKey="income" 
//                           stroke="#3B82F6" 
//                           strokeWidth={3}
//                           dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
//                           name="Income"
//                         />
//                         <Line 
//                           type="monotone" 
//                           dataKey="expenses" 
//                           stroke="#EF4444" 
//                           strokeWidth={3}
//                           dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }}
//                           name="Expenses"
//                         />
//                       </LineChart>
//                     </ResponsiveContainer>
//                   </div>
//                 </CardContent>
//               </Card>

//               {/* Payment Method Totals */}
//               <Card>
//                 <CardHeader>
//                   <div className="flex justify-between items-center">
//                     <CardTitle className="text-lg font-semibold">Payment Method Totals</CardTitle>
//                     <div className="flex items-center text-sm text-green-600">
//                       <TrendingUp className="w-4 h-4 mr-1" />
//                       Current Month +2%
//                     </div>
//                   </div>
//                   <div className="text-2xl font-bold">+$300</div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="flex items-center justify-center h-48">
//                     <div className="relative">
//                       <ResponsiveContainer width={200} height={200}>
//                         <PieChart>
//                           <Pie
//                             data={paymentMethodData}
//                             cx={100}
//                             cy={100}
//                             innerRadius={60}
//                             outerRadius={90}
//                             paddingAngle={0}
//                             dataKey="percentage"
//                           >
//                             {paymentMethodData.map((entry, index) => (
//                               <Cell key={`cell-${index}`} fill={entry.color} />
//                             ))}
//                           </Pie>
//                           <Tooltip 
//                             formatter={(value: any, name: any) => [`${value}%`, name]}
//                             labelFormatter={(label) => `${label}`}
//                           />
//                         </PieChart>
//                       </ResponsiveContainer>
//                     </div>
//                     <div className="ml-6 space-y-2">
//                       {paymentMethodData.map((item, index) => (
//                         <div key={index} className="flex items-center space-x-2 text-sm">
//                           <div 
//                             className="w-3 h-3 rounded-full" 
//                             style={{ backgroundColor: item.color }}
//                           ></div>
//                           <span className="text-gray-600">{item.name}: ${item.value} ({item.percentage}%)</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>

//             {/* Bottom Charts Row */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//               {/* Expenses by Type */}
//               <Card>
//                 <CardHeader>
//                   <div className="flex justify-between items-center">
//                     <CardTitle className="text-lg font-semibold">Expenses by Type</CardTitle>
//                     <div className="flex items-center text-sm text-red-600">
//                       <TrendingDown className="w-4 h-4 mr-1" />
//                       Current Month -3%
//                     </div>
//                   </div>
//                   <div className="text-2xl font-bold">-$500</div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="space-y-4">
//                     {expenseData.map((item, index) => (
//                       <div key={index}>
//                         <div className="flex justify-between items-center mb-2">
//                           <span className="text-sm font-medium text-gray-700">{item.category}</span>
//                           <span className="text-sm text-gray-600">${item.amount} ({item.percentage}%)</span>
//                         </div>
//                         <Progress value={item.percentage} className="h-2" />
//                       </div>
//                     ))}
//                   </div>
//                 </CardContent>
//               </Card>

//               {/* Income by Type */}
//               <Card>
//                 <CardHeader>
//                   <div className="flex justify-between items-center">
//                     <CardTitle className="text-lg font-semibold">Income by Type</CardTitle>
//                     <div className="flex items-center text-sm text-green-600">
//                       <TrendingUp className="w-4 h-4 mr-1" />
//                       Current Month +5%
//                     </div>
//                   </div>
//                   <div className="text-2xl font-bold">+$800</div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="h-48">
//                     <ResponsiveContainer width="100%" height="100%">
//                       <BarChart data={incomeByTypeData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
//                         <XAxis 
//                           dataKey="type" 
//                           axisLine={false}
//                           tickLine={false}
//                           tick={{ fontSize: 12, fill: '#6B7280' }}
//                           angle={-45}
//                           textAnchor="end"
//                           height={60}
//                         />
//                         <YAxis 
//                           axisLine={false}
//                           tickLine={false}
//                           tick={{ fontSize: 12, fill: '#6B7280' }}
//                           tickFormatter={(value) => `$${value}`}
//                         />
//                         <Tooltip 
//                           formatter={(value: any) => [`$${value}`, 'Amount']}
//                           labelStyle={{ color: '#374151' }}
//                           contentStyle={{ 
//                             backgroundColor: 'white', 
//                             border: '1px solid #E5E7EB',
//                             borderRadius: '8px'
//                           }}
//                         />
//                         <Bar 
//                           dataKey="amount" 
//                           fill="#3B82F6" 
//                           radius={[4, 4, 0, 0]}
//                           name="Income Amount"
//                         />
//                       </BarChart>
//                     </ResponsiveContainer>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>

//           {/* Right Column - Sidebar */}
//           <div className="space-y-6">
//             {/* Quick Insert */}
//             <Card>
//               <CardHeader className='m-0 pt-3 pb-2'>
//                 <CardTitle className="text-lg font-semibold">Quick Insert</CardTitle>
//               </CardHeader>
//               <CardContent className="flex gap-4 pb-5">
//                 <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
//                   {/* <Plus className="w-4 h-4 mr-2" /> */}
//                   Income
//                 </Button>
//                 <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
//                   {/* <Plus className="w-4 h-4 mr-2" /> */}
//                   Expense
//                 </Button>
//               </CardContent>
//             </Card>

//             {/* Calendar */}
//             <Card>
//               <CardHeader>
//                 <div className="flex justify-between items-center">
//                   <CardTitle className="text-lg font-semibold">Calendar</CardTitle>
//                 </div>
//                 <p className="text-sm text-gray-600">Click a date to see the day&apos;s transactions</p>

//                 {/* Month/Year Navigation */}
//                   <div className="flex items-center justify-between space-x-2">
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       onClick={() => navigateMonth('prev')}
//                       className="h-8 w-8 p-0"
//                     >
//                       <ChevronLeft className="h-4 w-4" />
//                     </Button>
                    
//                     <div className="flex space-x-2">
//                       <Select
//                         value={calendarMonth.getMonth().toString()}
//                         onValueChange={handleMonthChange}
//                       >
//                         <SelectTrigger className="w-32 h-8 text-sm">
//                           <SelectValue />
//                         </SelectTrigger>
//                         <SelectContent>
//                           {months.map((month, index) => (
//                             <SelectItem key={index} value={index.toString()}>
//                               {month}
//                             </SelectItem>
//                           ))}
//                         </SelectContent>
//                       </Select>
                      
//                       <Select
//                         value={calendarMonth.getFullYear().toString()}
//                         onValueChange={handleYearChange}
//                       >
//                         <SelectTrigger className="w-20 h-8 text-sm">
//                           <SelectValue />
//                         </SelectTrigger>
//                         <SelectContent>
//                           {years.map((year) => (
//                             <SelectItem key={year} value={year.toString()}>
//                               {year}
//                             </SelectItem>
//                           ))}
//                         </SelectContent>
//                       </Select>
//                     </div>
                    
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       onClick={() => navigateMonth('next')}
//                       className="h-8 w-8 p-0"
//                     >
//                       <ChevronRight className="h-4 w-4" />
//                     </Button>
//                   </div>

//               </CardHeader>
//               <CardContent>

//                 {/* <Calendar
//                     mode="single"
//                     selected={date}
//                     onSelect={setDate}
//                     month={calendarMonth}
//                     onMonthChange={setCalendarMonth}
//                     showOutsideDays={false}                 // <-- remove prev/next month days entirely
//                     className="rounded-md border p-0"      // use `border` (Tailwind) not `border-1`
//                     classNames={{
//                     months: "",
//                     month: "space-y-4 w-full flex flex-col items-center justify-center", // items-center
//                     caption: "flex justify-center relative items-center",
//                     caption_label: "hidden",
//                     nav: "hidden",
//                     table: "w-full border-collapse", 
//                     head_row: "flex mt-4",                                                // more space above day names
//                     head_cell: "text-gray-500 w-10 font-normal text-[0.8rem] pt-1 text-center",
//                     row: "flex w-full mt-2",
//                     cell:
//                         "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-blue-100 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
//                     day:
//                         "h-10 w-10 p-0 font-normal hover:bg-gray-100 rounded-md cursor-pointer text-center leading-10",
//                     day_selected:
//                         "bg-blue-500 text-white hover:bg-blue-600 focus:bg-blue-500 focus:text-white",
//                     day_today: "bg-gray-100 text-gray-900",
//                     // With showOutsideDays={false} these won't render — but keep safe defaults:
//                     day_outside: "hidden pointer-events-none",   // hidden removes from layout (not just invisible)
//                     day_disabled: "text-gray-400 opacity-50 cursor-default pointer-events-none",
//                     day_range_middle: "aria-selected:bg-blue-100 aria-selected:text-blue-900",
//                     day_hidden: "invisible",
//                     }}
//                 /> 

//                 <Calendar
//                     mode="single"
//                     selected={date}
//                     onSelect={setDate}
//                     className="rounded-md border shadow-sm"
//                     captionLayout="dropdown"
//                 />                */}
                
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }