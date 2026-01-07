import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Bell, Settings } from 'lucide-react';
import { 
  getHabits, 
  getUserName, 
  toggleCompletion, 
  isHabitCompleted,
  Habit 
} from '@/lib/storage';
import DateSelector from '@/components/DateSelector';
import HabitCard from '@/components/HabitCard';
import BottomNavigation from '@/components/BottomNavigation';

const Home = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<Record<string, boolean>>({});
  const userName = getUserName();

  const dateStr = format(selectedDate, 'yyyy-MM-dd');
  const dayOfWeek = format(selectedDate, 'EEE');

  useEffect(() => {
    loadHabits();
  }, []);

  useEffect(() => {
    // Update completions when date changes
    const newCompletions: Record<string, boolean> = {};
    habits.forEach(habit => {
      newCompletions[habit.id] = isHabitCompleted(habit.id, dateStr);
    });
    setCompletions(newCompletions);
  }, [habits, dateStr]);

  const loadHabits = () => {
    const allHabits = getHabits();
    setHabits(allHabits);
  };

  const handleToggleCompletion = (habitId: string) => {
    const newCompleted = toggleCompletion(habitId, dateStr);
    setCompletions(prev => ({ ...prev, [habitId]: newCompleted }));
  };

  // Filter habits for selected day
  const habitsForDay = habits.filter(habit => {
    if (habit.interval.includes('Every day')) return true;
    return habit.interval.includes(dayOfWeek);
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Assign sizes for visual variety
  const getCardSize = (index: number): 'normal' | 'large' => {
    // First card is large, then alternating pattern
    if (index === 0) return 'large';
    return 'normal';
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="px-6 pt-8 pb-2">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground font-medium">{getGreeting()},</p>
            <h1 className="text-3xl font-bold text-foreground">{userName}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl bg-secondary text-foreground">
              <Bell size={22} />
            </button>
            <button className="p-2 rounded-xl bg-secondary text-foreground">
              <Settings size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Date Selector */}
      <div className="px-6">
        <DateSelector selectedDate={selectedDate} onDateChange={setSelectedDate} />
      </div>

      {/* Habits Grid */}
      <main className="px-6 py-4">
        {habitsForDay.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-habit-yellow/30 flex items-center justify-center">
              <span className="text-4xl">🌱</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No habits for this day
            </h3>
            <p className="text-muted-foreground">
              Tap the + button to create your first habit!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 auto-rows-[140px]">
            {habitsForDay.map((habit, index) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                isCompleted={completions[habit.id] || false}
                onToggle={() => handleToggleCompletion(habit.id)}
                size={getCardSize(index)}
              />
            ))}
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
};

export default Home;
