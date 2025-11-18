import React from 'react';
import { useUser } from '../hooks/useUser';
import HabitCard from '../components/HabitCard';
import ProgressChart from '../components/ProgressChart';
import { Loader2 } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, habits, loading } = useUser();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-brand-blue" />
      </div>
    );
  }

  return (
    <div className="space-y-8 bg-gradient-to-br from-blue-50 to-green-50 dark:from-slate-900 dark:to-slate-800 -m-8 p-8 min-h-screen">
      <header>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Here's your habit progress. Keep up the great work!
        </p>
      </header>
      
      <section>
        <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-4">Your Habits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {habits.map(habit => (
            <HabitCard key={habit.id} habit={habit} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-4">Analytics</h2>
        <ProgressChart habits={habits} />
      </section>
    </div>
  );
};

export default Dashboard;
