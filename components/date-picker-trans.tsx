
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
  const [showPicker, setShowPicker] = useState(false);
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

  const prevDay = () => {
    const newDate = new Date(displayDate);
    newDate.setDate(newDate.getDate() - 1);
    setDisplayDate(newDate);
    setSelectedDate(newDate);
  };

  const nextDay = () => {
    const newDate = new Date(displayDate);
    newDate.setDate(newDate.getDate() + 1);
    setDisplayDate(newDate);
    setSelectedDate(newDate);
  };

  return (
    <div className='relative'>
      <div className="flex items-center space-x-2 text-sm card px-3 py-2">
        <button onClick={prevMonth} className="px-2 py-1 rounded hover:bg-[var(--background)] cursor-pointer">«</button>
        <button onClick={prevDay} className="px-2 py-1 rounded hover:bg-[var(--background)] cursor-pointer">‹</button>

        {/* Month & Year */}
        <div className="flex items-center justify-center w-36 space-x-1">
          <span
            onClick={() => {
              setShowPicker(!showPicker);
            }}
            className="cursor-pointer hover:underline"
          >
            {displayDate.getDate()}
            &nbsp;&nbsp;
            {monthNames[displayDate.getMonth()]}
          </span>
        </div>

        <button onClick={nextDay} className="px-2 py-1 rounded hover:bg-[var(--background)] cursor-pointer">›</button>
        <button onClick={nextMonth} className="px-2 py-1 rounded hover:bg-[var(--background)] cursor-pointer">»</button>
      </div>

      {showPicker && (
        <div className="absolute mt-2 z-50 trans">
          <Calendar
            value={displayDate}
            onChange={(value) => {
              if (value instanceof Date) {
                setDisplayDate(value);
                setSelectedDate(value);
                setShowPicker(false);
              }
            }}
            // view="decade"
            // maxDetail="decade"
            className="w-full border rounded-md shadow-md bg-[var(--header-footer)]"
            showNeighboringMonth={false}
            activeStartDate={new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)}

          />
        </div>
      )}

    </div>
  );
};

export default DatePicker;
