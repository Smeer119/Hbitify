import {
  Book,
  Dumbbell,
  Home,
  Briefcase,
  Flame,
  Moon,
  Sun,
  Heart,
  Music,
  Utensils,
  Droplets,
  Brain,
  Pen,
  Code,
  Wallet,
  Lightbulb,
  Target,
  Trophy,
  Bike,
  Camera,
  LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  book: Book,
  dumbbell: Dumbbell,
  home: Home,
  briefcase: Briefcase,
  flame: Flame,
  moon: Moon,
  sun: Sun,
  heart: Heart,
  music: Music,
  utensils: Utensils,
  droplets: Droplets,
  brain: Brain,
  pen: Pen,
  code: Code,
  wallet: Wallet,
  lightbulb: Lightbulb,
  target: Target,
  trophy: Trophy,
  bike: Bike,
  camera: Camera,
};

interface HabitIconProps {
  name: string;
  size?: number;
  className?: string;
}

export const HabitIcon = ({ name, size = 24, className = '' }: HabitIconProps) => {
  const IconComponent = iconMap[name] || Book;
  return <IconComponent size={size} className={className} />;
};

export default HabitIcon;
