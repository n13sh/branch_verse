"use client";

import React, { useState } from 'react';
import { useGame } from '@/context/GameContext';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';
import StorySelection from '@/components/StorySelection';
import OptionsMenu from '@/components/OptionsMenu';
import AIStorySetup from '@/components/AIStorySetup';
import MainMenuBackground from '@/components/MainMenuBackground';
import { BrainCircuit, BookOpen, Play } from 'lucide-react';

import { useAudio } from '@/context/AudioContext';

export default function MainMenu() {
    const { loadStory, startGame, isLoading, hasSaveGame, loadGame, startAIStory } = useGame();
    const { playBGM, playSFX } = useAudio();
    const [view, setView] = useState<'main' | 'selection' | 'options' | 'ai-setup'>('main');

    // Trigger Menu BGM on mount
    React.useEffect(() => {
        playBGM('menu');
    }, [playBGM]);

    const handleStartGame = async (storyId: string) => {
        await loadStory(storyId);
        startGame();
    };

    const handleAIStart = async (genre: string, premise: string) => {
        await startAIStory(genre, premise);
        // GameContext sets view to 'game' automatically
    };

    const handleContinue = async () => {
        const success = await loadGame();
        if (!success) {
            alert("Failed to load game");
        }
    }

    if (view === 'selection') {
        return (
            <div className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden overflow-y-auto theme-scifi">
                <MainMenuBackground />
                <div className="relative z-10 w-full pt-20">
                    <StorySelection
                        onSelect={handleStartGame}
                        onBack={() => setView('main')}
                    />
                </div>
            </div>
        );
    }

    if (view === 'ai-setup') {
        return (
            <div className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden theme-scifi">
                <MainMenuBackground />
                <div className="relative z-10 w-full">
                    <AIStorySetup
                        onStart={handleAIStart}
                        onBack={() => setView('main')}
                    />
                </div>
            </div>
        );
    }

    if (view === 'options') {
        return (
            <div className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden theme-scifi">
                <MainMenuBackground />
                <div className="relative z-10 w-full pt-20">
                    <OptionsMenu onBack={() => setView('main')} />
                </div>
            </div>
        );
    }

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden theme-scifi scanlines">
            <MainMenuBackground />

            {/* Content Container */}
            <div className="z-10 text-center space-y-8 md:space-y-16 max-w-4xl w-full p-6 md:p-12 relative overflow-hidden group">

                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <h1 className="text-5xl md:text-9xl font-black tracking-tighter mb-2 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple drop-shadow-[0_0_25px_rgba(0,243,255,0.6)] animate-pulse">
                        BRANCH<span className="text-neon-purple text-glow">VERSE</span>
                    </h1>
                    <div className="h-1 w-20 md:w-32 bg-gradient-to-r from-transparent via-neon-blue to-transparent mx-auto mt-4" />
                    <p className="text-neon-blue text-xs md:text-lg tracking-[0.3em] uppercase mt-4 font-bold opacity-80">
                        Interactive Narrative Engine V2.0
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto"
                >
                    {/* Offline Mode */}
                    <button
                        onClick={() => { playSFX('click'); setView('selection'); }}
                        disabled={isLoading}
                        className="group relative flex flex-col items-center justify-center p-8 bg-black/60 border border-white/10 rounded-xl hover:border-neon-blue hover:bg-neon-blue/10 transition-all duration-300"
                    >
                        <BookOpen className="w-12 h-12 text-neon-blue mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-bold text-white mb-2">OFFLINE STORIES</h3>
                        <p className="text-zinc-400 text-sm">Curated adventures. No internet required.</p>
                    </button>

                    {/* AI Mode */}
                    <button
                        onClick={() => { playSFX('click'); setView('ai-setup'); }}
                        disabled={isLoading}
                        className="group relative flex flex-col items-center justify-center p-8 bg-black/60 border border-white/10 rounded-xl hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300"
                    >
                        <BrainCircuit className="w-12 h-12 text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-bold text-white mb-2">INFINITE ADVENTURE</h3>
                        <p className="text-zinc-400 text-sm">AI-generated stories. Unlimited possibilities.</p>
                        <div className="absolute top-2 right-2 bg-purple-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">BETA</div>
                    </button>

                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="flex flex-col gap-3 max-w-xs mx-auto"
                >
                    <Button
                        variant="secondary"
                        onClick={handleContinue}
                        disabled={!hasSaveGame || isLoading}
                        className={!hasSaveGame ? 'opacity-50' : ''}
                    >
                        Continue Last Save
                    </Button>
                    <Button variant="ghost" onClick={() => setView('options')}>
                        Options
                    </Button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-8 left-0 w-full text-center text-zinc-600 text-xs"
                >
                    v0.3.0 AI-Enabled
                </motion.div>
            </div>
        </div>
    );
}
