import React, { useState, useCallback } from 'react';
import { BrainCircuit, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { generateHabitIdeas, GeneratedHabit } from '../services/geminiService';

const HabitSuggestionCard: React.FC<{ habit: GeneratedHabit }> = ({ habit }) => (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 flex items-start gap-4 animate-fadeIn">
        <div className="text-3xl bg-slate-100 dark:bg-slate-700 p-3 rounded-lg">{habit.icon}</div>
        <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">{habit.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{habit.reason}</p>
        </div>
        <button className="ml-auto text-sm bg-brand-blue text-white font-semibold px-3 py-1 rounded-md hover:bg-blue-600 transition-colors">
            Add
        </button>
    </div>
);

const HabitGenius: React.FC = () => {
    const [goal, setGoal] = useState<string>('');
    const [suggestions, setSuggestions] = useState<GeneratedHabit[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const isApiKeyMissing = !process.env.API_KEY;

    const handleGenerate = useCallback(async () => {
        if (!goal.trim() || isApiKeyMissing) return;

        setLoading(true);
        setError(null);
        setSuggestions([]);

        try {
            const ideas = await generateHabitIdeas(goal);
            setSuggestions(ideas);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("An unknown error occurred.");
            }
        } finally {
            setLoading(false);
        }
    }, [goal, isApiKeyMissing]);

    return (
        <div className="space-y-8 animate-fadeIn">
            <header className="text-center">
                 <Wand2 size={48} className="mx-auto text-purple-500 mb-4" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Habit Genius</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-2xl mx-auto">
                    Feeling stuck? Describe a goal, and our AI will suggest specific, actionable habits to help you get there.
                </p>
            </header>

            <div className="max-w-xl mx-auto">
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-lg shadow-md">
                    <input
                        type="text"
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        placeholder="e.g., 'Improve my mental clarity' or 'Get in better shape'"
                        className="w-full bg-transparent p-2 text-slate-700 dark:text-slate-200 focus:outline-none"
                        disabled={loading || isApiKeyMissing}
                    />
                    <button
                        onClick={handleGenerate}
                        disabled={loading || !goal.trim() || isApiKeyMissing}
                        className="flex items-center gap-2 bg-purple-500 text-white font-semibold px-4 py-2 rounded-md shadow-md hover:bg-purple-600 transition-all duration-200 transform hover:scale-105 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:scale-100"
                    >
                        {loading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                        <span>Generate</span>
                    </button>
                </div>
                {isApiKeyMissing && (
                    <p className="text-center text-sm text-red-500 mt-3">
                        The Gemini API key is not configured. This feature is disabled.
                    </p>
                )}
            </div>

            {loading && (
                 <div className="text-center text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2 pt-8">
                     <BrainCircuit size={20} className="animate-pulse"/>
                    <p>Genius at work... crafting your new habits!</p>
                </div>
            )}
            
            {error && <p className="text-center text-red-500 pt-8">{error}</p>}
            
            {suggestions.length > 0 && (
                <section className="pt-8">
                    <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-4 text-center">Here are some ideas for you!</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {suggestions.map((habit, index) => (
                            <HabitSuggestionCard key={index} habit={habit} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default HabitGenius;
