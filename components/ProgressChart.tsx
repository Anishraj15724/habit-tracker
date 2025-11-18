import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Habit } from '../types';
import { useTheme } from '../hooks/useTheme';

interface ProgressChartProps {
  habits: Habit[];
}

const ProgressChart: React.FC<ProgressChartProps> = ({ habits }) => {
  const { isDarkMode } = useTheme();

  // Aggregate data for the chart
  const data = habits.map(habit => ({
    name: habit.name,
    streak: habit.streak,
    completed: habit.history.filter(h => h.completed).length,
  }));

  const chartColors = {
    grid: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
    tick: isDarkMode ? '#94a3b8' : '#64748b',
    bar: '#3b82f6',
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md h-80 animate-fadeIn">
      <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100 mb-4">30-Day Progress</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
          <XAxis dataKey="name" tick={{ fill: chartColors.tick, fontSize: 12 }} />
          <YAxis tick={{ fill: chartColors.tick, fontSize: 12 }} />
          <Tooltip
            cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}
            contentStyle={{
              backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
              borderColor: isDarkMode ? '#334155' : '#e2e8f0',
              borderRadius: '0.5rem',
            }}
          />
          <Bar dataKey="completed" name="Days Completed" fill={chartColors.bar} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;
