export interface User {
  id: number;
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
  coins: number;
  preferences: {
    darkMode: boolean;
    notifications: {
      friendRequests: boolean;
      streakReminders: boolean;
    };
    sharing: boolean;
  };
}

export interface Habit {
  id: number;
  name: string;
  icon: string;
  streak: number;
  target: number;
  current: number;
  history: { date: string; completed: boolean }[];
}

export interface Friend {
  id: number;
  name: string;
  avatarUrl: string;
  mutualHabits: number;
  longestStreak: number;
}

export interface Reward {
  id: number;
  name: string;
  description: string;
  cost: number;
  imageUrl: string;
}

export interface FriendRequest {
    id: number;
    from: Pick<Friend, 'id' | 'name' | 'avatarUrl'>;
}

export enum Page {
    Dashboard = 'dashboard',
    Friends = 'friends',
    Rewards = 'rewards',
    HabitGenius = 'habit-genius',
    Settings = 'settings',
}
