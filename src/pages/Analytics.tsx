import { useState, useEffect } from 'react';
import { format, subDays, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import {
  getHabits,
  getCompletionStatsForDate,
  getHabitStreak,
  Habit,
} from '@/lib/storage';
import BottomNavigation from '@/components/BottomNavigation';
import ProgressRing from '@/components/ProgressRing';
import HabitIcon from '@/components/HabitIcon';

const Analytics = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    setHabits(getHabits());
  }, []);

  const dateStr = format(selectedDate, 'yyyy-MM-dd');
  const stats = getCompletionStatsForDate(dateStr, habits);

  // Generate calendar days
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Get first day offset
  const startDayOfWeek = monthStart.getDay();
  const emptyDays = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const getColorForPercentage = (percentage: number): string => {
    if (percentage === 0) return 'bg-secondary';
    if (percentage < 50) return 'bg-habit-coral/60';
    if (percentage < 80) return 'bg-habit-yellow';
    return 'bg-habit-green';
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="px-6 pt-8 pb-4">
        <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground mt-1">Track your progress over time</p>
      </header>

      {/* Daily Stats Card */}
      <section className="px-6 py-4">
        <div className="bg-card rounded-3xl p-6 shadow-card border border-border">
          <h2 className="font-semibold text-muted-foreground mb-4">
            {format(selectedDate, 'EEEE, MMMM d')}
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-4xl font-bold text-foreground">
                {stats.completed}/{stats.total}
              </p>
              <p className="text-muted-foreground">habits completed</p>
            </div>
            <ProgressRing percentage={stats.percentage} size={100} strokeWidth={10} />
          </div>
        </div>
      </section>

      {/* Monthly Calendar */}
      <section className="px-6 py-4">
        <div className="bg-card rounded-3xl p-6 shadow-card border border-border">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={prevMonth}
              className="p-2 rounded-xl bg-secondary text-foreground"
            >
              <ChevronLeft size={20} />
            </button>
            <h2 className="font-bold text-lg">{format(currentMonth, 'MMMM yyyy')}</h2>
            <button
              onClick={nextMonth}
              className="p-2 rounded-xl bg-secondary text-foreground"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <div
                key={i}
                className="text-center text-xs font-semibold text-muted-foreground py-1"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for days before month start */}
            {Array.from({ length: emptyDays }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}

            {/* Actual days */}
            {calendarDays.map((day) => {
              const dayStr = format(day, 'yyyy-MM-dd');
              const dayStats = getCompletionStatsForDate(dayStr, habits);
              const isSelected = dayStr === dateStr;
              const isToday = dayStr === format(new Date(), 'yyyy-MM-dd');

              return (
                <button
                  key={dayStr}
                  onClick={() => setSelectedDate(day)}
                  className={`aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all ${
                    getColorForPercentage(dayStats.percentage)
                  } ${isSelected ? 'ring-2 ring-foreground ring-offset-2' : ''} ${
                    isToday ? 'font-bold' : ''
                  }`}
                >
                  {format(day, 'd')}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-4 mt-6 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-secondary" />
              <span>0%</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-habit-coral/60" />
              <span>&lt;50%</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-habit-yellow" />
              <span>&lt;80%</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-habit-green" />
              <span>100%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Habit Streaks */}
      <section className="px-6 py-4">
        <h2 className="font-bold text-lg mb-4">Current Streaks</h2>
        <div className="space-y-3">
          {habits.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              Create habits to see your streaks!
            </p>
          ) : (
            habits.map((habit) => {
              const streak = getHabitStreak(habit.id);
              return (
                <div
                  key={habit.id}
                  className="flex items-center gap-4 p-4 bg-card rounded-2xl border border-border"
                >
                  <div className={`p-3 rounded-xl bg-habit-${habit.color}`}>
                    <HabitIcon name={habit.icon} size={20} className="text-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{habit.name}</h3>
                  </div>
                  <div className="flex items-center gap-1 text-habit-orange">
                    <Flame size={18} />
                    <span className="font-bold">{streak}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      <BottomNavigation />
    </div>
  );
};

export default Analytics;
