import { HabitColor } from './storage';

export const HABIT_ICONS = [
  { name: 'book', label: 'Reading' },
  { name: 'dumbbell', label: 'Exercise' },
  { name: 'home', label: 'Home' },
  { name: 'briefcase', label: 'Work' },
  { name: 'flame', label: 'Fire' },
  { name: 'moon', label: 'Sleep' },
  { name: 'sun', label: 'Morning' },
  { name: 'heart', label: 'Health' },
  { name: 'music', label: 'Music' },
  { name: 'utensils', label: 'Food' },
  { name: 'droplets', label: 'Water' },
  { name: 'brain', label: 'Mind' },
  { name: 'pen', label: 'Writing' },
  { name: 'code', label: 'Coding' },
  { name: 'wallet', label: 'Finance' },
  { name: 'lightbulb', label: 'Ideas' },
  { name: 'target', label: 'Goals' },
  { name: 'trophy', label: 'Achievement' },
  { name: 'bike', label: 'Cycling' },
  { name: 'camera', label: 'Photo' },
];

export const HABIT_COLORS: { name: HabitColor; hex: string }[] = [
  { name: 'yellow', hex: '#FFD166' },
  { name: 'green', hex: '#B7E56A' },
  { name: 'blue', hex: '#A0C4FF' },
  { name: 'pink', hex: '#FFAFCC' },
  { name: 'purple', hex: '#5E60CE' },
  { name: 'orange', hex: '#FF9F43' },
  { name: 'mint', hex: '#7ED6A0' },
  { name: 'coral', hex: '#FF8A8A' },
];

export const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const INTERVAL_OPTIONS = [
  { value: 'everyday', label: 'Every day' },
  { value: 'custom', label: 'Custom days' },
];
