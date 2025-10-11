"use client";

import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Dispatch, SetStateAction } from "react";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { useLoading } from "@/context/loadingContext";

function clampDateToMonth(base: Date, year: number, month: number) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const day = Math.min(base.getDate(), daysInMonth);
  return new Date(year, month, day);
}

interface CalenderCardProps {
  selectedDate: Date;
  setSelectedDate: Dispatch<SetStateAction<Date>>;
}


const CalenderCard: React.FC<CalenderCardProps> = ({ selectedDate, setSelectedDate }) => {

    const router = useRouter();

    const { setIsLoading } = useLoading();

    const setToday = () => {
        setSelectedDate(new Date());
    };

    const handleDateSelect = (d: Date | undefined) => {
      setIsLoading(true);
      if (d) {
        //setDate(d);
        const formatted = format(d, "yyyy-MM-dd");
        router.push(`/transactions/?date=${formatted}`);
      }
    };

  return (
    <Card className="card">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg font-semibold opacity-80">Calendar</CardTitle>
          <Button 
            className="blue-btn text-xs h-6 w-16"
            onClick={setToday}
          >Today</Button>
        </div>
        <p className="text-sm text-gray-600">Click a date to see the day&apos;s transactions</p>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col items-center w-full dashboard">
          <Calendar
            className="w-full border rounded-md"
            showNeighboringMonth={false}
            // ensure calendar shows the same month as selectedDate
            activeStartDate={new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)}
            // fired when user navigates with arrows, or switches views
            onActiveStartDateChange={({ activeStartDate }) => {
                if (activeStartDate) {
                // clamp to same day if possible
                const newDate = clampDateToMonth(
                    selectedDate,
                    activeStartDate.getFullYear(),
                    activeStartDate.getMonth()
                );
                setSelectedDate(newDate);
                }
            }}
            value={selectedDate}
            onClickDay={handleDateSelect}
            onChange={(value) => {
              if (value instanceof Date) setSelectedDate(value);
            }}
            // keep your custom tile styling if needed...
            tileClassName={({ date: d, view }) => {
              if (view === "month") {
                const today = new Date();
                let classes = "h-15 flex items-center justify-center rounded-md cursor-pointer";
                if (
                  d.getDate() === today.getDate() &&
                  d.getMonth() === today.getMonth() &&
                  d.getFullYear() === today.getFullYear()
                ) {
                  classes += " text-black font-bold";
                }
                if (selectedDate && d.getTime() === selectedDate.getTime()) {
                  classes += " bg-blue-500 text-white font-bold";
                }
                return classes;
              }
              return "";
            }}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default CalenderCard;
