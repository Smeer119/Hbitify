import { Check, Clock, Trash2 } from 'lucide-react';
import { format, isAfter, isBefore, parseISO, startOfDay } from 'date-fns';
import { Todo } from '@/lib/storage';

interface TodoItemProps {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
}

export const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  const todoDate = parseISO(todo.date);
  const today = startOfDay(new Date());
  const isOverdue = isBefore(todoDate, today) && !todo.completed;

  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-2xl bg-card border transition-all ${
        todo.completed ? 'opacity-60' : ''
      } ${isOverdue ? 'border-destructive/50 bg-destructive/5' : 'border-border'}`}
    >
      <button
        onClick={onToggle}
        className={`checkbox-habit flex-shrink-0 ${todo.completed ? 'completed' : ''}`}
      >
        {todo.completed && <Check size={16} className="text-white" strokeWidth={3} />}
      </button>

      <div className="flex-1 min-w-0">
        <h4
          className={`font-semibold ${
            todo.completed ? 'line-through text-muted-foreground' : ''
          }`}
        >
          {todo.title}
        </h4>
        {todo.description && (
          <p className="text-sm text-muted-foreground truncate">{todo.description}</p>
        )}
        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
          <Clock size={12} />
          <span className={isOverdue ? 'text-destructive font-medium' : ''}>
            {format(todoDate, 'MMM d')}
            {todo.time && ` at ${todo.time}`}
          </span>
          {isOverdue && <span className="text-destructive">• Overdue</span>}
        </div>
      </div>

      <button
        onClick={onDelete}
        className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-lg hover:bg-destructive/10"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default TodoItem;
