import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Home, Users, Award, BrainCircuit, Settings, Sun, Moon } from 'lucide-react';
import { useUser } from '../hooks/useUser';
import { useTheme } from '../hooks/useTheme';
import { Page } from '../types';

const navItems = [
  { path: `/${Page.Dashboard}`, label: 'Dashboard', icon: Home },
  { path: `/${Page.Friends}`, label: 'Friends', icon: Users },
  { path: `/${Page.Rewards}`, label: 'Rewards', icon: Award },
  { path: `/${Page.HabitGenius}`, label: 'Habit Genius', icon: BrainCircuit },
  { path: `/${Page.Settings}`, label: 'Settings', icon: Settings },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { user } = useUser();
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="w-64 bg-white dark:bg-slate-800/50 backdrop-blur-sm border-r border-slate-200 dark:border-slate-700 flex flex-col p-4 fixed h-full">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="bg-gradient-to-br from-brand-blue to-brand-green p-2 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
        </div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-white">HabitQuest</h1>
      </div>
      
      <nav className="flex-grow">
        <ul>
          {navItems.map(({ path, label, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`
                }
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {user && (
        <div className="mt-auto">
           <button 
             onClick={toggleTheme}
             className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-200 mb-4"
           >
            {isDarkMode ? <Sun size={18}/> : <Moon size={18}/>}
            <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
           </button>
          <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-100 dark:bg-slate-700/50">
            <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold text-sm text-slate-800 dark:text-slate-100">{user.name}</p>
              <div className="flex items-center gap-1 text-yellow-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/></svg>
                <span className="text-xs font-bold">{user.coins.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


const Layout: React.FC = () => {
  return (
    <div className="flex min-h-screen font-sans">
      <Sidebar />
      <main className="flex-1 ml-64 bg-slate-50 dark:bg-slate-900">
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
