"use client";

import React, { useState, useEffect } from 'react';
import { Story, Genre } from '@/types/story';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { Play, Clock, BarChart, ArrowLeft, Upload } from 'lucide-react';
import { useGame } from '@/context/GameContext';
import { getStoryList } from '@/lib/storyLoader';

interface StorySelectionProps {
    onSelect: (storyId: string) => void;
    onBack: () => void;
}

const GenreBadge = ({ genre }: { genre: Genre }) => {
    const colors = {
        scifi: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.3)]',
        horror: 'bg-red-600/20 text-red-400 border-red-500/50 shadow-[0_0_10px_rgba(220,38,38,0.3)]',
        noir: 'bg-zinc-500/20 text-zinc-300 border-zinc-500/50 shadow-[0_0_10px_rgba(113,113,122,0.3)]',
        fantasy: 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.3)]',
        strategy: 'bg-blue-600/20 text-blue-300 border-blue-500/50 shadow-[0_0_10px_rgba(37,99,235,0.3)]',
        romance: 'bg-pink-500/20 text-pink-300 border-pink-500/50 shadow-[0_0_10px_rgba(236,72,153,0.3)]'
    };

    return (
        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border backdrop-blur-md ${colors[genre] || colors.scifi}`}>
            {genre}
        </span>
    );
};

export default function StorySelection({ onSelect, onBack }: StorySelectionProps) {
    const { startCustomStory, importStory, importedStories, deleteImportedStory } = useGame();
    const [hovered, setHovered] = useState<string | null>(null);
    const [availableStories, setAvailableStories] = useState<Partial<Story>[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    useEffect(() => {
        const fetchStories = async () => {
            try {
                const stories = await getStoryList();
                setAvailableStories(stories);
            } catch (err) {
                console.error("Failed to load stories", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchStories();
    }, []);

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const json = JSON.parse(e.target?.result as string);
                importStory(json);
            } catch (err) {
                console.error("Invalid JSON", err);
                alert("Failed to parse JSON file.");
            }
        };
        reader.readAsText(file);
    };

    return (
        <div className="w-full max-w-7xl mx-auto p-4 flex flex-col items-center">

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-10"
            >
                <h2 className="text-4xl md:text-5xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white via-cyan-100 to-cyan-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                    SELECT SIMULATION
                </h2>
                <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mb-6" />

                <input
                    type="file"
                    accept=".json"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                />

                <Button
                    onClick={handleImportClick}
                    className="flex items-center gap-2 bg-white/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-500 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all px-6 py-2 rounded-full mx-auto"
                >
                    <Upload className="w-4 h-4" /> Import Story JSON
                </Button>
            </motion.div>

            {/* Combined Stories Grid */}
            <div className="w-full mb-12 animate-fadeIn">
                <div className="flex items-center gap-4 mb-6 px-4">
                    <div className="h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent flex-1" />
                    <h3 className="text-xl font-bold text-cyan-400 tracking-widest uppercase glow-text">
                        Available Simulations
                    </h3>
                    <div className="h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent flex-1" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 pb-32">
                    {isLoading ? (
                        <div className="col-span-full text-center text-zinc-500 py-20 flex flex-col items-center">
                            <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                            <p>Loading Simulations...</p>
                        </div>
                    ) : (
                        <>
                            {/* Render Imported Stories First */}
                            {importedStories.map((story) => (
                                <motion.div
                                    key={`imported-${story.storyId}`}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="group relative h-[450px] w-full cursor-pointer rounded-xl overflow-hidden border border-cyan-500/30 bg-black/60 shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all"
                                    onClick={() => startCustomStory(story)}>

                                    {/* Delete Button for Imports */}
                                    <div className="absolute top-2 right-2 z-20">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); deleteImportedStory(story.storyId); }}
                                            className="p-1 hover:bg-red-500/20 rounded-full text-zinc-500 hover:text-red-400 transition-colors bg-black/50 backdrop-blur-sm"
                                            title="Delete Story"
                                        >
                                            <div className="w-4 h-4 flex items-center justify-center">✕</div>
                                        </button>
                                    </div>

                                    <div className="absolute inset-0">
                                        <img
                                            src={story.coverImage || `https://picsum.photos/seed/${story.storyId}/400/600`}
                                            alt={story.title}
                                            className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-80"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                                    </div>

                                    <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-xs font-mono text-cyan-500 bg-cyan-900/30 px-2 py-0.5 rounded border border-cyan-500/30">IMPORTED</span>
                                            {story.genre && <GenreBadge genre={story.genre} />}
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-2 leading-tight drop-shadow-md group-hover:text-cyan-300 transition-colors">
                                            {story.title}
                                        </h3>
                                        <p className="text-sm text-zinc-400 line-clamp-2 mb-4 group-hover:text-zinc-200 transition-colors">
                                            {story.description}
                                        </p>

                                        <div className="flex items-center justify-between text-xs text-zinc-500 mb-4 border-t border-white/10 pt-4 group-hover:border-cyan-500/30 transition-colors">
                                            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {story.estimatedTime || 'Unknown'}</span>
                                            <span className="flex items-center gap-1.5"><BarChart className="w-3.5 h-3.5" /> Lvl {story.difficulty || '?'}</span>
                                        </div>

                                        <motion.button
                                            whileTap={{ scale: 0.95 }}
                                            className="w-full py-3 bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500 text-white rounded-lg flex items-center justify-center gap-2 font-bold tracking-wider uppercase transition-all duration-300 backdrop-blur-sm group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                                        >
                                            <Play className="w-4 h-4 fill-current" /> Initialize
                                        </motion.button>
                                    </div>
                                </motion.div>
                            ))}

                            {/* Render Core Stories */}
                            {availableStories
                                .filter(s => !importedStories.some(imported => imported.storyId === s.storyId)) // Avoid dupes if user imports a core story
                                .map((story, i) => (
                                    <motion.div
                                        key={story.storyId}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        onHoverStart={() => setHovered(story.storyId || null)}
                                        onHoverEnd={() => setHovered(null)}
                                        className="group relative h-[450px] w-full cursor-pointer rounded-xl overflow-hidden border border-white/5 bg-black/40 shadow-2xl transition-all duration-300 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]"
                                        onClick={() => story.storyId && onSelect(story.storyId)}
                                    >
                                        {/* Background Image */}
                                        <div className="absolute inset-0">
                                            <img
                                                src={story.coverImage || `https://picsum.photos/seed/${story.storyId}/400/600`}
                                                alt={story.title}
                                                className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-80"
                                            />
                                            {/* Gradient Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                                        </div>

                                        {/* Content */}
                                        <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
                                            {/* Genre Badge */}
                                            <div className="absolute top-4 right-4">
                                                {story.genre && <GenreBadge genre={story.genre} />}
                                            </div>

                                            <h3 className="text-2xl font-bold text-white mb-2 leading-tight drop-shadow-md group-hover:text-cyan-300 transition-colors">
                                                {story.title}
                                            </h3>

                                            <p className="text-sm text-zinc-400 line-clamp-2 mb-4 group-hover:text-zinc-200 transition-colors">
                                                {story.description}
                                            </p>

                                            <div className="flex items-center justify-between text-xs text-zinc-500 mb-4 border-t border-white/10 pt-4 group-hover:border-cyan-500/30 transition-colors">
                                                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {story.estimatedTime}</span>
                                                <span className="flex items-center gap-1.5"><BarChart className="w-3.5 h-3.5" /> Lvl {story.difficulty}</span>
                                            </div>

                                            {/* Play Button - Only Glows/Animates on Hover */}
                                            <motion.button
                                                whileTap={{ scale: 0.95 }}
                                                className="w-full py-3 bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500 text-white rounded-lg flex items-center justify-center gap-2 font-bold tracking-wider uppercase transition-all duration-300 backdrop-blur-sm group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                                            >
                                                <Play className="w-4 h-4 fill-current" /> Initialize
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                ))}
                        </>
                    )}
                </div>
            </div>

            {/* Floating Back Button */}
            <div className="fixed bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/90 to-transparent p-6 flex justify-center z-50 pointer-events-none">
                <Button
                    variant="ghost"
                    onClick={onBack}
                    className="pointer-events-auto flex items-center gap-2 text-zinc-400 hover:text-white hover:bg-white/10 backdrop-blur-md border border-white/5 rounded-full px-6 py-4"
                >
                    <ArrowLeft className="w-4 h-4" /> Return to Main Menu
                </Button>
            </div>
        </div >
    );
}
