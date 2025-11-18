import React, { createContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { api } from '../services/api';
import type { User, Habit, Friend, Reward, FriendRequest } from '../types';

interface UserContextType {
  user: User | null;
  habits: Habit[];
  friends: Friend[];
  friendRequests: FriendRequest[];
  rewards: Reward[];
  loading: boolean;
  updateUser: (user: User) => Promise<void>;
  redeemReward: (rewardId: number) => void;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([]);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [userData, habitsData, friendsData, friendRequestsData, rewardsData] = await Promise.all([
          api.getUser(),
          api.getHabits(),
          api.getFriends(),
          api.getFriendRequests(),
          api.getRewards(),
        ]);
        setUser(userData);
        setHabits(habitsData);
        setFriends(friendsData);
        setFriendRequests(friendRequestsData);
        setRewards(rewardsData);
      } catch (error) {
        console.error("Failed to fetch initial data", error);
      } finally {
        setLoading(false);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchData();
  }, []);

  const updateUser = async (updatedUser: User) => {
    const savedUser = await api.updateUser(updatedUser);
    setUser(savedUser);
  };

  const redeemReward = (rewardId: number) => {
    const reward = rewards.find(r => r.id === rewardId);
    if (user && reward && user.coins >= reward.cost) {
        setUser(prevUser => ({
            ...prevUser!,
            coins: prevUser!.coins - reward!.cost,
        }));
        // In a real app, you'd also record the redemption
        alert(`Successfully redeemed "${reward.name}"!`);
    } else {
        alert("Not enough coins or reward not found!");
    }
  };


  const value = useMemo(() => ({
    user,
    habits,
    friends,
    friendRequests,
    rewards,
    loading,
    updateUser,
    redeemReward,
  }), [user, habits, friends, friendRequests, rewards, loading]);

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
