
import { Dispatch, SetStateAction, useState, useEffect } from "react";
import Calendar from "react-calendar";

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

interface DatePickerProps {
  selectedDate: Date;
  setSelectedDate: Dispatch<SetStateAction<Date>>;
}

const DatePicker: React.FC<DatePickerProps> = ({ selectedDate, setSelectedDate }) => {
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [displayDate, setDisplayDate] = useState(selectedDate);

  // keep displayDate synced when selectedDate changes
  useEffect(() => {
    setDisplayDate(selectedDate);
  }, [selectedDate]);

  const prevMonth = () => {
    const newDate = new Date(displayDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setDisplayDate(newDate);
    setSelectedDate(newDate); // sync back
  };

  const nextMonth = () => {
    const newDate = new Date(displayDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setDisplayDate(newDate);
    setSelectedDate(newDate);
  };

  const prevYear = () => {
    const newDate = new Date(displayDate);
    newDate.setFullYear(newDate.getFullYear() - 1);
    setDisplayDate(newDate);
    setSelectedDate(newDate);
  };

  const nextYear = () => {
    const newDate = new Date(displayDate);
    newDate.setFullYear(newDate.getFullYear() + 1);
    setDisplayDate(newDate);
    setSelectedDate(newDate);
  };

  return (
    <div className='relative'>
      <div className="flex items-center space-x-2 text-sm card px-3 py-2">
        <button onClick={prevYear} className="px-2 py-1 rounded hover:bg-[var(--background)] cursor-pointer">«</button>
        <button onClick={prevMonth} className="px-2 py-1 rounded hover:bg-[var(--background)] cursor-pointer">‹</button>

        {/* Month & Year */}
        <div className="flex items-center justify-center w-36 space-x-1">
          <span
            onClick={() => {
              setShowMonthPicker(!showMonthPicker);
              setShowYearPicker(false);
            }}
            className="cursor-pointer hover:underline"
          >
            {monthNames[displayDate.getMonth()]}
          </span>
          <span
            onClick={() => {
              setShowYearPicker(!showYearPicker);
              setShowMonthPicker(false);
            }}
            className="cursor-pointer hover:underline"
          >
            {displayDate.getFullYear()}
          </span>
        </div>

        <button onClick={nextMonth} className="px-2 py-1 rounded hover:bg-[var(--background)] cursor-pointer">›</button>
        <button onClick={nextYear} className="px-2 py-1 rounded hover:bg-[var(--background)] cursor-pointer">»</button>
      </div>

      {showYearPicker && (
        <div className="absolute mt-2 z-50">
          <Calendar
            value={displayDate}
            onChange={(value) => {
              if (value instanceof Date) {
                setDisplayDate(value);
                setSelectedDate(value);
                setShowYearPicker(false);
              }
            }}
            view="decade"
            maxDetail="decade"
            className="border rounded-md shadow-md"
          />
        </div>
      )}

      {showMonthPicker && (
        <div className="absolute mt-2 z-50">
          <Calendar
            value={displayDate}
            onChange={(value) => {
              if (value instanceof Date) {
                setDisplayDate(value);
                setSelectedDate(value);
                setShowMonthPicker(false);
              }
            }}
            view="year"
            maxDetail="year"
            className="border rounded-md shadow-md"
          />
        </div>
      )}
    </div>
  );
};

export default DatePicker;
