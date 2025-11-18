import React from 'react';
import { useUser } from '../hooks/useUser';
import { Loader2 } from 'lucide-react';
import type { Reward } from '../types';

interface RewardCardProps {
    reward: Reward;
    userCoins: number;
    onRedeem: (id: number) => void;
}

const RewardCard: React.FC<RewardCardProps> = ({ reward, userCoins, onRedeem }) => {
    const canAfford = userCoins >= reward.cost;

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300">
            <img src={reward.imageUrl} alt={reward.name} className="w-full h-40 object-cover"/>
            <div className="p-5 flex flex-col flex-grow">
                <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">{reward.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 flex-grow">{reward.description}</p>
                <div className="mt-4 flex items-center justify-between">
                     <div className="flex items-center gap-1 text-yellow-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/></svg>
                        <span className="text-lg font-bold">{reward.cost.toLocaleString()}</span>
                    </div>
                    <button 
                        onClick={() => onRedeem(reward.id)}
                        disabled={!canAfford}
                        className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 ${
                            canAfford 
                            ? 'bg-brand-green text-white shadow-md hover:bg-green-600'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-500 cursor-not-allowed'
                        }`}
                    >
                        Redeem
                    </button>
                </div>
            </div>
        </div>
    );
};

const Rewards: React.FC = () => {
  const { user, rewards, loading, redeemReward } = useUser();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-brand-blue" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Rewards</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Spend your hard-earned coins on exciting rewards.
        </p>
      </header>

      <div className="bg-gradient-to-r from-yellow-300 to-orange-400 p-6 rounded-xl shadow-lg flex items-center justify-between text-white">
        <div>
          <p className="text-lg">Your Balance</p>
          <p className="text-4xl font-bold">{user?.coins.toLocaleString()}</p>
        </div>
         <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/50"><path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/></svg>
      </div>

      <section>
        <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-4">Available Rewards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map(reward => (
            <RewardCard key={reward.id} reward={reward} userCoins={user?.coins ?? 0} onRedeem={redeemReward} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Rewards;
