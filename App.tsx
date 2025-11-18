import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { UserProvider } from './contexts/UserContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Friends from './pages/Friends';
import Rewards from './pages/Rewards';
import Settings from './pages/Settings';
import HabitGenius from './pages/HabitGenius';

function App(): React.ReactNode {
  return (
    <ThemeProvider>
      <UserProvider>
        <HashRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="friends" element={<Friends />} />
              <Route path="rewards" element={<Rewards />} />
              <Route path="habit-genius" element={<HabitGenius />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Route>
          </Routes>
        </HashRouter>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
