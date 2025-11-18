import React, { useState, useEffect, ChangeEvent } from 'react';
import { useUser } from '../hooks/useUser';
import { useTheme } from '../hooks/useTheme';
import { Loader2 } from 'lucide-react';
import type { User } from '../types';

const Settings: React.FC = () => {
  const { user, loading, updateUser } = useUser();
  const { isDarkMode, toggleTheme } = useTheme();
  const [formData, setFormData] = useState<Partial<User>>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        bio: user.bio,
        preferences: { ...user.preferences },
      });
    }
  }, [user]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleToggleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    if (name === 'darkMode') {
        toggleTheme();
    }
    setFormData(prev => ({
        ...prev,
        preferences: { ...prev.preferences!, [name]: checked }
    }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSaving(true);
    await updateUser({ ...user, ...formData } as User);
    setIsSaving(false);
    alert('Settings saved!');
  };

  if (loading) {
    return <div className="flex items-center justify-center h-full"><Loader2 className="h-8 w-8 animate-spin text-brand-blue" /></div>;
  }
  
  if (!user) {
    return <p>Could not load user data.</p>
  }

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your account and preferences.</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Profile Settings */}
        <section className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">Profile Information</h2>
            <div className="flex items-center gap-6 mb-6">
                <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full" />
                <button type="button" className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-4 py-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                    Change Avatar
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Name</label>
                    <input type="text" id="name" name="name" value={formData.name || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Email</label>
                    <input type="email" id="email" name="email" value={formData.email || ''} onChange={handleInputChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div className="md:col-span-2">
                    <label htmlFor="bio" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Bio</label>
                    <textarea id="bio" name="bio" value={formData.bio || ''} onChange={handleInputChange} rows={3} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"></textarea>
                </div>
            </div>
        </section>

        {/* Preferences */}
        <section className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">Preferences</h2>
            <div className="space-y-4">
               {['darkMode', 'sharing', 'streakReminders', 'friendRequests'].map(key => {
                   const isNested = ['streakReminders', 'friendRequests'].includes(key);
                   const isChecked = isNested ? formData.preferences?.notifications?.[key as 'streakReminders'] : formData.preferences?.[key as 'darkMode'];
                   const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                   return (
                     <label key={key} htmlFor={key} className="flex items-center justify-between cursor-pointer">
                        <span className="text-slate-700 dark:text-slate-200">{label}</span>
                        <div className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" id={key} name={key} checked={key === 'darkMode' ? isDarkMode : !!isChecked} onChange={handleToggleChange} className="sr-only peer" />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600"></div>
                        </div>
                    </label>
                   )
               })}
            </div>
        </section>
        
        <div className="flex justify-end">
            <button type="submit" disabled={isSaving} className="flex items-center justify-center bg-brand-blue text-white font-semibold px-6 py-2.5 rounded-lg shadow-md hover:bg-blue-600 transition-all duration-200 transform hover:scale-105 disabled:bg-slate-400 disabled:scale-100">
                {isSaving ? <Loader2 className="animate-spin h-5 w-5"/> : 'Save Changes'}
            </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
