import { useState, useEffect } from 'react';
import { User, Palette, Bell, Info, Heart } from 'lucide-react';
import { getUserName, setUserName, getHabits, getCompletions } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import BottomNavigation from '@/components/BottomNavigation';

const Profile = () => {
  const [name, setName] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setName(getUserName());
  }, []);

  const handleSaveName = () => {
    if (name.trim()) {
      setUserName(name.trim());
      setIsEditing(false);
    }
  };

  const habits = getHabits();
  const completions = getCompletions();
  const completedCount = completions.filter(c => c.completed).length;

  const stats = [
    { label: 'Total Habits', value: habits.length, icon: '📝' },
    { label: 'Completions', value: completedCount, icon: '✅' },
    { label: 'Days Active', value: new Set(completions.map(c => c.date)).size, icon: '📅' },
  ];

  const menuItems = [
    { icon: Palette, label: 'Appearance', description: 'Theme settings' },
    { icon: Bell, label: 'Notifications', description: 'Reminders setup' },
    { icon: Info, label: 'About', description: 'App information' },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="px-6 pt-8 pb-6">
        <h1 className="text-3xl font-bold text-foreground">Profile</h1>
      </header>

      {/* Profile Card */}
      <section className="px-6 mb-6">
        <div className="bg-card rounded-3xl p-6 shadow-card border border-border">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center">
              <User size={36} className="text-primary-foreground" />
            </div>
            <div className="flex-1">
              {isEditing ? (
                <div className="flex gap-2">
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-xl"
                    autoFocus
                  />
                  <Button onClick={handleSaveName} className="rounded-xl">
                    Save
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold">{name}</h2>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-sm text-primary font-medium"
                  >
                    Edit name
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 mb-6">
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-2xl p-4 text-center shadow-card border border-border"
            >
              <span className="text-2xl mb-1 block">{stat.icon}</span>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Menu */}
      <section className="px-6 mb-6">
        <h3 className="font-bold text-muted-foreground text-sm uppercase tracking-wide mb-3">
          Settings
        </h3>
        <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`w-full flex items-center gap-4 p-4 text-left hover:bg-secondary/50 transition-colors ${
                  index !== menuItems.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                  <Icon size={20} className="text-foreground" />
                </div>
                <div>
                  <p className="font-semibold">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <section className="px-6 text-center">
        <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
          Made with <Heart size={14} className="text-habit-pink" /> for better habits
        </p>
        <p className="text-muted-foreground/50 text-xs mt-1">v1.0.0</p>
      </section>

      <BottomNavigation />
    </div>
  );
};

export default Profile;
