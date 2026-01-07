import { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { HABIT_ICONS, HABIT_COLORS, DAYS_OF_WEEK } from '@/lib/constants';
import { Habit, HabitColor, generateId, saveHabit } from '@/lib/storage';
import HabitIcon from './HabitIcon';

interface CreateHabitModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onHabitCreated: () => void;
}

export const CreateHabitModal = ({ open, onOpenChange, onHabitCreated }: CreateHabitModalProps) => {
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
    onHabitCreated();
    resetForm();
    onOpenChange(false);
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setSelectedIcon('book');
    setSelectedColor('yellow');
    setIntervalType('everyday');
    setCustomDays([]);
  };

  const toggleDay = (day: string) => {
    setCustomDays(prev => 
      prev.includes(day) 
        ? prev.filter(d => d !== day)
        : [...prev, day]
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md mx-auto max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-bold">Let's start a new habit</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Name */}
          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">Name</label>
            <Input
              placeholder="Type habit name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border-2 border-primary/20 focus:border-primary"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">Description</label>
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
            <label className="text-sm font-semibold text-foreground mb-2 block">Intervals</label>
            <Select value={intervalType} onValueChange={setIntervalType}>
              <SelectTrigger className="rounded-xl">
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
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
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
            <div className="grid grid-cols-5 gap-2">
              {HABIT_ICONS.map((icon) => (
                <button
                  key={icon.name}
                  onClick={() => setSelectedIcon(icon.name)}
                  className={`icon-grid-item ${colorClasses[selectedColor]} ${
                    selectedIcon === icon.name ? 'selected' : ''
                  }`}
                >
                  <HabitIcon name={icon.name} size={24} className="text-foreground" />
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
                  className={`w-10 h-10 rounded-xl ${colorClasses[color.name]} ${
                    selectedColor === color.name ? 'ring-2 ring-foreground ring-offset-2' : ''
                  } transition-all`}
                />
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={!name.trim() || (intervalType === 'custom' && customDays.length === 0)}
            className="w-full rounded-xl h-12 text-base font-semibold"
          >
            Create Habit
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateHabitModal;
