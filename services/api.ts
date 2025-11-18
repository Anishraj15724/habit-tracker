import type { User, Habit, Friend, Reward, FriendRequest } from '../types';

const mockUser: User = {
  id: 1,
  name: 'Alex Ryder',
  email: 'alex.ryder@example.com',
  avatarUrl: 'https://picsum.photos/seed/alex/100/100',
  bio: 'Building better habits, one day at a time. Big fan of morning runs and reading.',
  coins: 1250,
  preferences: {
    darkMode: false,
    notifications: {
      friendRequests: true,
      streakReminders: true,
    },
    sharing: true,
  },
};

const mockHabits: Habit[] = [
  { id: 1, name: 'Morning Run', icon: '🏃', streak: 21, target: 7, current: 5, history: Array.from({length: 30}).map((_, i) => ({date: `2024-07-${30-i}`, completed: Math.random() > 0.3})) },
  { id: 2, name: 'Read 20 Pages', icon: '📚', streak: 15, target: 7, current: 7, history: Array.from({length: 30}).map((_, i) => ({date: `2024-07-${30-i}`, completed: Math.random() > 0.2})) },
  { id: 3, name: 'Meditate 10 Mins', icon: '🧘', streak: 7, target: 5, current: 2, history: Array.from({length: 30}).map((_, i) => ({date: `2024-07-${30-i}`, completed: Math.random() > 0.5})) },
  { id: 4, name: 'Drink 8 Glasses of Water', icon: '💧', streak: 0, target: 7, current: 6, history: Array.from({length: 30}).map((_, i) => ({date: `2024-07-${30-i}`, completed: Math.random() > 0.1})) },
];

const mockFriends: Friend[] = [
  { id: 2, name: 'Ben Carter', avatarUrl: 'https://picsum.photos/seed/ben/100/100', mutualHabits: 2, longestStreak: 128 },
  { id: 3, name: 'Chloe Davis', avatarUrl: 'https://picsum.photos/seed/chloe/100/100', mutualHabits: 3, longestStreak: 95 },
  { id: 4, name: 'David Evans', avatarUrl: 'https://picsum.photos/seed/david/100/100', mutualHabits: 1, longestStreak: 72 },
];

const mockFriendRequests: FriendRequest[] = [
    { id: 1, from: { id: 5, name: 'Eva Williams', avatarUrl: 'https://picsum.photos/seed/eva/100/100' } },
];

const mockRewards: Reward[] = [
  { id: 1, name: '20% Off Fitness Gear', description: 'Get a discount at our partner store.', cost: 500, imageUrl: 'https://picsum.photos/seed/reward1/400/300' },
  { id: 2, name: 'Premium App Icon Pack', description: 'Unlock exclusive app icons.', cost: 800, imageUrl: 'https://picsum.photos/seed/reward2/400/300' },
  { id: 3, name: '1-Month Meditation App Subscription', description: 'Free access to a premium meditation app.', cost: 1500, imageUrl: 'https://picsum.photos/seed/reward3/400/300' },
  { id: 4, name: 'Donate to Charity', description: 'We will donate $5 to a charity of your choice.', cost: 2000, imageUrl: 'https://picsum.photos/seed/reward4/400/300' },
];

const delay = <T,>(data: T, ms = 500): Promise<T> => 
  new Promise(resolve => setTimeout(() => resolve(data), ms));

export const api = {
  getUser: () => delay(mockUser),
  getHabits: () => delay(mockHabits),
  getFriends: () => delay(mockFriends),
  getFriendRequests: () => delay(mockFriendRequests),
  getRewards: () => delay(mockRewards),
  updateUser: (user: User) => delay(user),
};
