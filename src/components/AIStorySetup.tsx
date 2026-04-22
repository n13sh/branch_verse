import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, BrainCircuit } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { useAudio } from '@/context/AudioContext';

interface AIStorySetupProps {
    onStart: (genre: string, premise: string) => void;
    onBack: () => void;
}

const GENRES = [
    { id: 'scifi', label: 'Sci-Fi', emoji: '🚀' },
    { id: 'horror', label: 'Horror', emoji: '👻' },
    { id: 'fantasy', label: 'Fantasy', emoji: '⚔️' },
    { id: 'cyberpunk', label: 'Cyberpunk', emoji: 'neon-city' },
    { id: 'postapocalyptic', label: 'Wasteland', emoji: '☢️' },
    { id: 'mystery', label: 'Mystery', emoji: '🔍' },
];

export default function AIStorySetup({ onStart, onBack }: AIStorySetupProps) {
    const { playSFX } = useAudio();
    const [selectedGenre, setSelectedGenre] = useState<string>('scifi');
    const [premise, setPremise] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleStart = () => {
        if (!premise.trim()) return;
        playSFX('success');
        setIsGenerating(true);
        onStart(selectedGenre, premise);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-white">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl space-y-8"
            >
                {/* Header */}
                <div className="text-center space-y-2">
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600 flex items-center justify-center gap-3">
                        <BrainCircuit className="w-10 h-10 text-pink-500" />
                        Infinite Adventure
                    </h1>
                    <p className="text-zinc-400">
                        Powered by AI. No two stories are ever the same.
                    </p>
                </div>

                <Card className="p-8 bg-black/60 border-purple-500/30 backdrop-blur-xl space-y-8">
                    {/* Genre Selection */}
                    <div className="space-y-4">
                        <label className="text-sm font-bold uppercase tracking-widest text-purple-400">
                            Select Genre
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                            {GENRES.map((g) => (
                                <button
                                    key={g.id}
                                    onClick={() => {
                                        playSFX('click');
                                        setSelectedGenre(g.id);
                                    }}
                                    className={`
                                        p-4 rounded-xl border transition-all duration-300 flex flex-col items-center gap-2
                                        ${selectedGenre === g.id
                                            ? 'bg-purple-600/20 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.4)] transform scale-105'
                                            : 'bg-zinc-900/50 border-zinc-800 hover:border-purple-500/50 hover:bg-zinc-800'}
                                    `}
                                >
                                    <span className="text-2xl">{g.emoji === 'neon-city' ? '🌃' : g.emoji}</span>
                                    <span className="text-sm font-medium">{g.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Premise Input */}
                    <div className="space-y-4">
                        <label className="text-sm font-bold uppercase tracking-widest text-purple-400">
                            Your Premise
                        </label>
                        <textarea
                            value={premise}
                            onChange={(e) => setPremise(e.target.value)}
                            placeholder="E.g., A time traveler stuck in 1899 London, trying to stop a clockwork uprising..."
                            className="w-full h-32 bg-zinc-900/80 border border-zinc-700 rounded-xl p-4 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                        <Button variant="secondary" onClick={onBack} className="w-1/3">
                            Back
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleStart}
                            disabled={!premise.trim() || isGenerating}
                            className={`w-2/3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 border-none
                                ${!premise.trim() ? 'opacity-50 cursor-not-allowed' : 'animate-pulse-slow'}
                            `}
                        >
                            {isGenerating ? (
                                <span className="flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 animate-spin" />
                                    Generating World...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    Start Simulation <ArrowRight className="w-4 h-4" />
                                </span>
                            )}
                        </Button>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
}
