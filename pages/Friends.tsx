import React from 'react';
import { useUser } from '../hooks/useUser';
import { UserPlus, Check, X, Loader2 } from 'lucide-react';

const Friends: React.FC = () => {
  const { friends, friendRequests, loading } = useUser();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-brand-blue" />
      </div>
    );
  }
  
  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Friends</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            See your friends' progress and stay motivated together.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-brand-blue text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-blue-600 transition-all duration-200 transform hover:scale-105">
          <UserPlus size={18} />
          <span>Add Friend</span>
        </button>
      </header>

      {friendRequests.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-4">Friend Requests</h2>
          <div className="space-y-3">
            {friendRequests.map(req => (
              <div key={req.id} className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={req.from.avatarUrl} alt={req.from.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">{req.from.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Wants to be your friend</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200 transition-colors">
                    <Check size={20} />
                  </button>
                  <button className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors">
                    <X size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-4">Your Friends ({friends.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {friends.map(friend => (
            <div key={friend.id} className="bg-white dark:bg-slate-800 text-center p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
              <img src={friend.avatarUrl} alt={friend.name} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-slate-200 dark:border-slate-700" />
              <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">{friend.name}</h3>
              <div className="mt-4 flex justify-center gap-4 text-slate-500 dark:text-slate-400">
                <div className="text-center">
                  <p className="font-bold text-brand-blue dark:text-blue-400 text-xl">{friend.longestStreak}</p>
                  <p className="text-xs">Best Streak</p>
                </div>
                <div className="text-center">
                  <p className="font-bold text-brand-green dark:text-green-400 text-xl">{friend.mutualHabits}</p>
                  <p className="text-xs">Mutual Habits</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Friends;
