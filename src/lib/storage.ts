// Types
export interface Habit {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: HabitColor;
  interval: string[];
  createdAt: string;
}

export interface HabitCompletion {
  habitId: string;
  date: string;
  completed: boolean;
}

export interface Todo {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  completed: boolean;
  createdAt: string;
}

export type HabitColor = 'yellow' | 'green' | 'blue' | 'pink' | 'purple' | 'orange' | 'mint' | 'coral';

// Storage keys
const STORAGE_KEYS = {
  HABITS: 'habitTracker_habits',
  COMPLETIONS: 'habitTracker_completions',
  TODOS: 'habitTracker_todos',
  ONBOARDED: 'habitTracker_onboarded',
  USER_NAME: 'habitTracker_userName',
};

// Generate UUID
export const generateId = (): string => {
  return crypto.randomUUID();
};

// Onboarding
export const hasOnboarded = (): boolean => {
  return localStorage.getItem(STORAGE_KEYS.ONBOARDED) === 'true';
};

export const setOnboarded = (value: boolean): void => {
  localStorage.setItem(STORAGE_KEYS.ONBOARDED, String(value));
};

export const getUserName = (): string => {
  return localStorage.getItem(STORAGE_KEYS.USER_NAME) || 'Friend';
};

export const setUserName = (name: string): void => {
  localStorage.setItem(STORAGE_KEYS.USER_NAME, name);
};

// Habits
export const getHabits = (): Habit[] => {
  const data = localStorage.getItem(STORAGE_KEYS.HABITS);
  return data ? JSON.parse(data) : [];
};

export const saveHabit = (habit: Habit): void => {
  const habits = getHabits();
  const existingIndex = habits.findIndex(h => h.id === habit.id);
  
  if (existingIndex >= 0) {
    habits[existingIndex] = habit;
  } else {
    habits.push(habit);
  }
  
  localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
};

export const deleteHabit = (habitId: string): void => {
  const habits = getHabits().filter(h => h.id !== habitId);
  localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
  
  // Also delete completions for this habit
  const completions = getCompletions().filter(c => c.habitId !== habitId);
  localStorage.setItem(STORAGE_KEYS.COMPLETIONS, JSON.stringify(completions));
};

// Completions
export const getCompletions = (): HabitCompletion[] => {
  const data = localStorage.getItem(STORAGE_KEYS.COMPLETIONS);
  return data ? JSON.parse(data) : [];
};

export const getCompletionsForDate = (date: string): HabitCompletion[] => {
  return getCompletions().filter(c => c.date === date);
};

export const toggleCompletion = (habitId: string, date: string): boolean => {
  const completions = getCompletions();
  const existingIndex = completions.findIndex(
    c => c.habitId === habitId && c.date === date
  );
  
  let newCompleted: boolean;
  
  if (existingIndex >= 0) {
    newCompleted = !completions[existingIndex].completed;
    completions[existingIndex].completed = newCompleted;
  } else {
    newCompleted = true;
    completions.push({ habitId, date, completed: true });
  }
  
  localStorage.setItem(STORAGE_KEYS.COMPLETIONS, JSON.stringify(completions));
  return newCompleted;
};

export const isHabitCompleted = (habitId: string, date: string): boolean => {
  const completion = getCompletions().find(
    c => c.habitId === habitId && c.date === date
  );
  return completion?.completed || false;
};

// Todos
export const getTodos = (): Todo[] => {
  const data = localStorage.getItem(STORAGE_KEYS.TODOS);
  return data ? JSON.parse(data) : [];
};

export const saveTodo = (todo: Todo): void => {
  const todos = getTodos();
  const existingIndex = todos.findIndex(t => t.id === todo.id);
  
  if (existingIndex >= 0) {
    todos[existingIndex] = todo;
  } else {
    todos.push(todo);
  }
  
  localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos));
};

export const deleteTodo = (todoId: string): void => {
  const todos = getTodos().filter(t => t.id !== todoId);
  localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos));
};

export const toggleTodoComplete = (todoId: string): boolean => {
  const todos = getTodos();
  const todoIndex = todos.findIndex(t => t.id === todoId);
  
  if (todoIndex >= 0) {
    todos[todoIndex].completed = !todos[todoIndex].completed;
    localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos));
    return todos[todoIndex].completed;
  }
  
  return false;
};

// Analytics helpers
export const getCompletionStatsForDate = (date: string, habits: Habit[]): { total: number; completed: number; percentage: number } => {
  const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
  const habitsForDay = habits.filter(h => h.interval.includes(dayOfWeek) || h.interval.includes('Every day'));
  const completions = getCompletionsForDate(date);
  
  const total = habitsForDay.length;
  const completed = habitsForDay.filter(h => 
    completions.some(c => c.habitId === h.id && c.completed)
  ).length;
  
  return {
    total,
    completed,
    percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
};

export const getMonthlyStats = (year: number, month: number, habits: Habit[]): { date: string; percentage: number }[] => {
  const stats: { date: string; percentage: number }[] = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  for (let day = 1; day <= daysInMonth; day++) {
    const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const { percentage } = getCompletionStatsForDate(date, habits);
    stats.push({ date, percentage });
  }
  
  return stats;
};

export const getHabitStreak = (habitId: string): number => {
  const completions = getCompletions()
    .filter(c => c.habitId === habitId && c.completed)
    .map(c => c.date)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  
  if (completions.length === 0) return 0;
  
  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);
  
  for (const dateStr of completions) {
    const completionDate = new Date(dateStr);
    completionDate.setHours(0, 0, 0, 0);
    
    const diffDays = Math.floor((currentDate.getTime() - completionDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 1) {
      streak++;
      currentDate = completionDate;
    } else {
      break;
    }
  }
  
  return streak;
};
