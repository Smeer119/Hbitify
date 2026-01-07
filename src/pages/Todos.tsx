import { useState, useEffect } from 'react';
import { format, parseISO, isBefore, startOfDay } from 'date-fns';
import { Plus, Calendar, Clock } from 'lucide-react';
import { getTodos, saveTodo, deleteTodo, toggleTodoComplete, generateId, Todo } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import TodoItem from '@/components/TodoItem';
import BottomNavigation from '@/components/BottomNavigation';

const Todos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newDate, setNewDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [newTime, setNewTime] = useState('');

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = () => {
    setTodos(getTodos());
  };

  const handleAddTodo = () => {
    if (!newTitle.trim()) return;

    const todo: Todo = {
      id: generateId(),
      title: newTitle.trim(),
      description: newDescription.trim(),
      date: newDate,
      time: newTime,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    saveTodo(todo);
    loadTodos();
    resetForm();
    setIsAddOpen(false);
  };

  const resetForm = () => {
    setNewTitle('');
    setNewDescription('');
    setNewDate(format(new Date(), 'yyyy-MM-dd'));
    setNewTime('');
  };

  const handleToggle = (todoId: string) => {
    toggleTodoComplete(todoId);
    loadTodos();
  };

  const handleDelete = (todoId: string) => {
    deleteTodo(todoId);
    loadTodos();
  };

  // Separate todos by status
  const today = startOfDay(new Date());
  const pendingTodos = todos.filter(t => !t.completed).sort((a, b) => {
    const dateA = parseISO(a.date);
    const dateB = parseISO(b.date);
    return dateA.getTime() - dateB.getTime();
  });
  const completedTodos = todos.filter(t => t.completed);

  const overdueTodos = pendingTodos.filter(t => isBefore(parseISO(t.date), today));
  const upcomingTodos = pendingTodos.filter(t => !isBefore(parseISO(t.date), today));

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="px-6 pt-8 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Todos</h1>
            <p className="text-muted-foreground mt-1">
              {pendingTodos.length} tasks pending
            </p>
          </div>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-xl h-12 px-4 shadow-button">
                <Plus size={20} className="mr-1" />
                Add Task
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>New Task</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <label className="text-sm font-semibold mb-2 block">Title</label>
                  <Input
                    placeholder="What needs to be done?"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-2 block">Description</label>
                  <Textarea
                    placeholder="Add details (optional)"
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    className="rounded-xl resize-none"
                    rows={2}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold mb-2 block flex items-center gap-2">
                      <Calendar size={14} />
                      Date
                    </label>
                    <Input
                      type="date"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block flex items-center gap-2">
                      <Clock size={14} />
                      Time
                    </label>
                    <Input
                      type="time"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      className="rounded-xl"
                    />
                  </div>
                </div>
                <Button
                  onClick={handleAddTodo}
                  disabled={!newTitle.trim()}
                  className="w-full rounded-xl h-12 font-semibold"
                >
                  Create Task
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="px-6 space-y-6">
        {/* Overdue Section */}
        {overdueTodos.length > 0 && (
          <section>
            <h2 className="font-bold text-destructive mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-destructive" />
              Overdue ({overdueTodos.length})
            </h2>
            <div className="space-y-3">
              {overdueTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={() => handleToggle(todo.id)}
                  onDelete={() => handleDelete(todo.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Upcoming Section */}
        {upcomingTodos.length > 0 && (
          <section>
            <h2 className="font-bold text-foreground mb-3">Upcoming</h2>
            <div className="space-y-3">
              {upcomingTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={() => handleToggle(todo.id)}
                  onDelete={() => handleDelete(todo.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Completed Section */}
        {completedTodos.length > 0 && (
          <section>
            <h2 className="font-bold text-muted-foreground mb-3">
              Completed ({completedTodos.length})
            </h2>
            <div className="space-y-3">
              {completedTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={() => handleToggle(todo.id)}
                  onDelete={() => handleDelete(todo.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {todos.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-habit-blue/30 flex items-center justify-center">
              <span className="text-4xl">✅</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              All caught up!
            </h3>
            <p className="text-muted-foreground">
              Tap "Add Task" to create your first todo
            </p>
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
};

export default Todos;
