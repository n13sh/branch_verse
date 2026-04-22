"use client";

import React, { useEffect, useState } from 'react';
import { useGame } from '@/context/GameContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Inventory from '@/components/Inventory';
import { motion, AnimatePresence } from 'framer-motion';
import { useImageGeneration } from '@/hooks/useImageGeneration';
import HUDManager from '@/components/hud/HUDManager';
import TypewriterText from '@/components/TypewriterText';
import AnimatedFrame from '@/components/AnimatedFrame';
import { useAudio } from '@/context/AudioContext';
import ToastContainer from '@/components/ui/ToastContainer';

export default function GameView() {
    const { currentStory, currentNode, makeChoice, returnToMenu, gameState, isLoading } = useGame();
    const { imageUrl, generateImage } = useImageGeneration();
    const { playBGM, playSFX } = useAudio();
    const [showInventory, setShowInventory] = useState(false);

    // Initial BGM Trigger
    useEffect(() => {
        if (currentStory?.genre) {
            playBGM(currentStory.genre);
        }
    }, [currentStory?.genre, playBGM]);

    // Local loading state to track ACTUAL image download
    const [isImageLoading, setIsImageLoading] = useState(false);

    useEffect(() => {
        if (currentNode?.imagePrompt) {
            setIsImageLoading(true); // Start loading when prompt changes
            generateImage(currentNode.imagePrompt);
        }
    }, [currentNode?.id, currentNode?.imagePrompt, generateImage]);

    // Guard clause
    if (!currentNode) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <div className="p-10 text-center text-zinc-400">Loading Story Node...</div>
                <Button variant="ghost" onClick={returnToMenu}>Return to Menu</Button>
            </div>
        );
    }

    const themeClass = currentStory?.genre ? `theme-${currentStory.genre}` : 'theme-scifi';
    const toggleInventory = () => {
        playSFX('click');
        setShowInventory(prev => !prev);
    };

    const handleChoice = (index: number) => {
        playSFX('click');
        makeChoice(index);
    };

    const handleReturnToMenu = () => {
        playSFX('click');
        playBGM('menu'); // Switch back to menu theme
        returnToMenu();
    };

    return (
        <div className={`relative min-h-screen w-full overflow-hidden flex flex-col ${themeClass}`}>
            {/* Background Layer */}
            <div className="absolute inset-0 bg-zinc-900 z-0">
                {/* Dynamic Background Image */}
                <AnimatePresence mode="wait">
                    {imageUrl && (
                        <motion.img
                            key={imageUrl}
                            src={imageUrl}
                            alt="Background"
                            className="absolute inset-0 w-full h-full object-cover opacity-60"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: isImageLoading ? 0 : 0.6 }} // Keep hidden while loading
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1 }}
                            onLoad={() => setIsImageLoading(false)} // Reveal when loaded
                            onError={(e) => {
                                console.warn("Image load failed, switching to fallback:", imageUrl);
                                setIsImageLoading(false);
                                // Fallback to a genre-appropriate placeholder
                                // We use the story genre AND node ID as the seed to get a consistent "vibe" image that CHANGES per scene
                                const genre = currentStory?.genre || 'story';
                                const seed = `${genre}-${currentNode?.id}`;
                                e.currentTarget.src = `https://picsum.photos/seed/${seed}/1920/1080?grayscale&blur=2`;
                            }}
                        />
                    )}
                </AnimatePresence>

                {/* Loading Pulse Overlay */}
                {isImageLoading && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-0 flex items-center justify-center transition-opacity duration-500">
                        <div className="flex flex-col items-center gap-2">
                            <div className="w-8 h-8 border-2 border-neon-blue border-t-transparent rounded-full animate-spin"></div>
                            <div className="text-neon-blue text-xs tracking-widest animate-pulse">RENDERING SCENE...</div>
                        </div>
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 z-1" />
            </div>

            {/* AI Generation Loading Overlay */}
            <AnimatePresence>
                {/* We use isLoading from context, which is set during AI generation */}
                {/* Note: We conflict with 'isImageLoading' locally. Let's rename context one if needed, but context is 'isLoading' */}
                {/* Actually GameView doesn't expose 'isLoading' from context in props, we need to get it from useGame() */}
            </AnimatePresence>

            {/* HUD Layer - Delegate to Manager */}
            <HUDManager
                title={currentStory?.title}
                returnToMenu={handleReturnToMenu}
                gameState={gameState}
                toggleInventory={toggleInventory}
                showInventory={showInventory}
            />

            {/* AI Loading Indicator */}
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                    >
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                            <div className="text-purple-400 font-bold tracking-widest animate-pulse">GENERATING NARRATIVE...</div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Inventory Panel */}
            <AnimatePresence>
                {showInventory && (
                    <motion.div
                        className="fixed inset-0 md:absolute md:inset-auto md:top-24 md:right-4 z-40 md:z-20 flex items-center justify-center md:block p-4 md:p-0 bg-black/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        onClick={() => toggleInventory()} // Close on backdrop click (mobile)
                    >
                        <div onClick={(e) => e.stopPropagation()}>
                            <Inventory />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <ToastContainer />

            {/* Main Content Area */}
            <div className="relative z-10 flex-grow flex flex-col justify-end p-4 pb-20 md:p-12 gap-4 md:gap-6 max-w-5xl mx-auto w-full">

                {/* Dialogue / Text Area */}
                <div className="relative w-full">

                    {/* Badge Positioned ABSOLUTELY relative to container, outside frame */}
                    <AnimatePresence>
                        {currentNode.isEnding && (
                            <motion.div
                                initial={{ scale: 0, opacity: 0, y: 20 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className={`absolute -top-4 right-0 z-30 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-black border border-[var(--theme-primary)] text-[var(--theme-primary)] shadow-[0_0_15px_var(--theme-primary)]`}
                            >
                                Ending: {currentNode.endingType}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatedFrame className="min-h-[200px] flex items-center justify-center">
                        <div className="relative z-10 p-8 w-full flex flex-col items-center justify-center">
                            <TypewriterText
                                text={currentNode.text}
                                className="text-xl md:text-3xl text-[var(--foreground)] font-medium leading-relaxed text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                                speed={15}
                            />
                        </div>
                    </AnimatedFrame>
                </div>

                {/* Choices Area */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    {currentNode.choices && currentNode.choices.map((choice, index) => {
                        const missingItems = choice.requiredItems?.filter(i => !gameState.inventory.includes(i)) || [];
                        const isLocked = missingItems.length > 0;

                        return (
                            <Button
                                key={`${currentNode.id}-choice-${index}`}
                                variant={isLocked ? "ghost" : "secondary"}
                                size="lg"
                                onClick={() => !isLocked && handleChoice(index)}
                                disabled={isLocked}
                                onMouseEnter={() => !isLocked && playSFX('hover')}
                                className={`group relative w-full text-left justify-start h-auto py-5 px-6 border border-white/5 hover:border-[var(--theme-primary)] hover:bg-black/80 transition-all duration-300 overflow-hidden ${isLocked ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-[0_0_20px_var(--theme-primary)] hover:shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]'}`}
                            >
                                {/* Active Hover Bar */}
                                <span className={`absolute left-0 top-0 bottom-0 w-1 bg-[var(--theme-primary)] transition-transform duration-300 ${isLocked ? 'scale-y-0' : 'scale-y-0 group-hover:scale-y-100'}`} />

                                <span className="mr-3 text-[var(--theme-primary)] group-hover:translate-x-1 transition-transform opacity-70 group-hover:opacity-100">›</span>
                                <span className="text-zinc-300 group-hover:text-white font-semibold tracking-wide transition-colors relative z-10">{choice.text}</span>
                                {isLocked && (
                                    <span className="ml-2 text-xs text-red-400 uppercase tracking-wider font-bold">
                                        (LOCKED: {missingItems.join(', ')})
                                    </span>
                                )}
                            </Button>
                        );
                    })}

                    {currentNode.isEnding && (
                        <Button variant="primary" onClick={handleReturnToMenu} className="md:col-span-2 bg-[var(--theme-primary)] hover:bg-[var(--theme-secondary)] text-black font-bold py-6 text-xl tracking-widest uppercase hover:scale-[1.02] transition-transform shadow-[0_0_30px_var(--theme-primary)]">
                            Return to Main Menu
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
