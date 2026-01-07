import { format, addDays, subDays, isSameDay } from 'date-fns';

interface DateSelectorProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export const DateSelector = ({ selectedDate, onDateChange }: DateSelectorProps) => {
  const today = new Date();
  
  // Generate 7 days centered around today
  const dates = Array.from({ length: 7 }, (_, i) => {
    return addDays(subDays(today, 3), i);
  });

  return (
    <div className="flex items-center justify-between gap-2 py-4 overflow-x-auto">
      {dates.map((date) => {
        const isSelected = isSameDay(date, selectedDate);
        const isToday = isSameDay(date, today);

        return (
          <button
            key={date.toISOString()}
            onClick={() => onDateChange(date)}
            className={`date-pill min-w-[52px] ${isSelected ? 'active' : ''}`}
          >
            <span className="text-xs font-medium uppercase">
              {format(date, 'EEE')}
            </span>
            <span className={`text-lg font-bold ${isToday && !isSelected ? 'text-primary' : ''}`}>
              {format(date, 'd')}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default DateSelector;
