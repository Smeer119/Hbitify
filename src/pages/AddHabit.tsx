import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { HABIT_ICONS, HABIT_COLORS, DAYS_OF_WEEK } from '@/lib/constants';
import { Habit, HabitColor, generateId, saveHabit } from '@/lib/storage';
import HabitIcon from '@/components/HabitIcon';
import BottomNavigation from '@/components/BottomNavigation';

const AddHabit = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('book');
  const [selectedColor, setSelectedColor] = useState<HabitColor>('yellow');
  const [intervalType, setIntervalType] = useState('everyday');
  const [customDays, setCustomDays] = useState<string[]>([]);

  const handleSubmit = () => {
    if (!name.trim()) return;

    const habit: Habit = {
      id: generateId(),
      name: name.trim(),
      description: description.trim(),
      icon: selectedIcon,
      color: selectedColor,
      interval: intervalType === 'everyday' ? ['Every day'] : customDays,
      createdAt: new Date().toISOString().split('T')[0],
    };

    saveHabit(habit);
    navigate('/');
  };

  const toggleDay = (day: string) => {
    setCustomDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const colorClasses: Record<HabitColor, string> = {
    yellow: 'bg-habit-yellow',
    green: 'bg-habit-green',
    blue: 'bg-habit-blue',
    pink: 'bg-habit-pink',
    purple: 'bg-habit-purple',
    orange: 'bg-habit-orange',
    mint: 'bg-habit-mint',
    coral: 'bg-habit-coral',
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="px-6 pt-8 pb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl bg-secondary text-foreground"
          >
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-2xl font-bold">Let's start a new habit</h1>
        </div>
      </header>

      <main className="px-6 space-y-6">
        {/* Name */}
        <div>
          <label className="text-sm font-semibold text-foreground mb-2 block">Name</label>
          <Input
            placeholder="Type habit name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border-2 border-primary/20 focus:border-primary h-12"
          />
        </div>

        {/* Description */}
        <div>
          <label className="text-sm font-semibold text-foreground mb-2 block">
            Description
          </label>
          <Textarea
            placeholder="Describe a habit"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="rounded-xl border-2 border-border resize-none"
            rows={2}
          />
        </div>

        {/* Interval */}
        <div>
          <label className="text-sm font-semibold text-foreground mb-2 block">
            Intervals
          </label>
          <Select value={intervalType} onValueChange={setIntervalType}>
            <SelectTrigger className="rounded-xl h-12">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="everyday">Every day</SelectItem>
              <SelectItem value="custom">Custom days</SelectItem>
            </SelectContent>
          </Select>

          {intervalType === 'custom' && (
            <div className="flex flex-wrap gap-2 mt-3">
              {DAYS_OF_WEEK.map((day) => (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    customDays.includes(day)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Icon Grid */}
        <div>
          <label className="text-sm font-semibold text-foreground mb-3 block">Icon</label>
          <div className="grid grid-cols-5 gap-3">
            {HABIT_ICONS.map((icon) => (
              <button
                key={icon.name}
                onClick={() => setSelectedIcon(icon.name)}
                className={`icon-grid-item ${colorClasses[selectedColor]} ${
                  selectedIcon === icon.name ? 'selected' : ''
                }`}
              >
                <HabitIcon
                  name={icon.name}
                  size={24}
                  className={selectedColor === 'purple' ? 'text-white' : 'text-foreground'}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Color Selection */}
        <div>
          <label className="text-sm font-semibold text-foreground mb-3 block">Color</label>
          <div className="flex flex-wrap gap-3">
            {HABIT_COLORS.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={`w-12 h-12 rounded-xl ${colorClasses[color.name]} ${
                  selectedColor === color.name ? 'ring-2 ring-foreground ring-offset-2' : ''
                } transition-all`}
              />
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={
            !name.trim() || (intervalType === 'custom' && customDays.length === 0)
          }
          className="w-full rounded-xl h-14 text-lg font-bold shadow-button"
        >
          Create Habit
        </Button>
      </main>

      <BottomNavigation />
    </div>
  );
};

export default AddHabit;
