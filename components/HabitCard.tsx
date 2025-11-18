import React from 'react';
import type { Habit } from '../types';

interface HabitCardProps {
  habit: Habit;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit }) => {
  const progress = habit.target > 0 ? (habit.current / habit.target) * 100 : 0;
  const isCompleted = habit.current >= habit.target;

  return (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col gap-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-3xl bg-slate-100 dark:bg-slate-700 p-3 rounded-lg">{habit.icon}</div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">{habit.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Weekly Goal: {habit.target} times</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-orange-500">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.001 4.529c2.349-2.109 5.979-2.039 8.242.228 2.262 2.268 2.34 5.88.236 8.236l-8.48 8.492-8.478-8.492c-2.104-2.356-2.025-5.968.236-8.236 2.265-2.264 5.888-2.34 8.244-.228zm6.826 1.64c-1.563-1.57-4.046-1.635-5.695-.158l-1.13 1.06-1.131-1.06c-1.649-1.478-4.132-1.41-5.695.158-1.563 1.57-1.504 4.045.159 5.696l6.667 6.666 6.664-6.666c1.663-1.65 1.722-4.126.159-5.696z"/></svg>
          <span className="font-bold text-lg">{habit.streak}</span>
        </div>
      </div>
      <div>
        <div className="flex justify-between items-center mb-1">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Progress: {habit.current}/{habit.target}
          </p>
          {isCompleted && <span className="text-xs font-semibold text-green-500 bg-green-100 dark:bg-green-900/50 dark:text-green-400 px-2 py-0.5 rounded-full">Done!</span>}
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
          <div
            className={`bg-gradient-to-r ${isCompleted ? 'from-green-400 to-green-500' : 'from-blue-400 to-blue-500'} h-2.5 rounded-full transition-all duration-500 ease-out`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default HabitCard;
