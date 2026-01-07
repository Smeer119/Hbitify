import { Check } from 'lucide-react';
import { Habit, HabitColor } from '@/lib/storage';
import HabitIcon from './HabitIcon';

interface HabitCardProps {
  habit: Habit;
  isCompleted: boolean;
  onToggle: () => void;
  size?: 'normal' | 'large';
}

const colorClasses: Record<HabitColor, string> = {
  yellow: 'bg-habit-yellow',
  green: 'bg-habit-green',
  blue: 'bg-habit-blue',
  pink: 'bg-habit-pink',
  purple: 'bg-habit-purple text-white',
  orange: 'bg-habit-orange',
  mint: 'bg-habit-mint',
  coral: 'bg-habit-coral',
};

export const HabitCard = ({ habit, isCompleted, onToggle, size = 'normal' }: HabitCardProps) => {
  const isLarge = size === 'large';
  const isPurple = habit.color === 'purple';

  return (
    <div
      className={`habit-card ${colorClasses[habit.color]} ${
        isLarge ? 'col-span-2 row-span-2' : ''
      }`}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-start justify-between mb-3">
          <div className={`p-2 rounded-xl ${isPurple ? 'bg-white/20' : 'bg-foreground/10'}`}>
            <HabitIcon 
              name={habit.icon} 
              size={isLarge ? 28 : 22} 
              className={isPurple ? 'text-white' : 'text-foreground'}
            />
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className={`checkbox-habit ${isCompleted ? 'completed' : ''} ${
              isPurple ? 'border-white/50' : ''
            }`}
          >
            {isCompleted && (
              <Check 
                size={16} 
                className={`${isPurple ? 'text-habit-purple' : 'text-white'} animate-check-bounce`}
                strokeWidth={3}
              />
            )}
          </button>
        </div>
        
        <div className="mt-auto">
          <h3 className={`font-bold ${isLarge ? 'text-lg' : 'text-base'} mb-1`}>
            {habit.name}
          </h3>
          {habit.description && (
            <p className={`text-sm ${isPurple ? 'text-white/70' : 'text-foreground/60'} line-clamp-2`}>
              {habit.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HabitCard;
