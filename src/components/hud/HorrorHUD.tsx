"use client";

import React from 'react';
import { Button } from '@/components/ui/Button';
import { Ghost, HeartPulse, Brain, Eye } from 'lucide-react';
import { GameState } from '@/types/story';

interface HUDProps {
    title: string;
    returnToMenu: () => void;
    gameState: GameState;
    toggleInventory: () => void;
    showInventory: boolean;
}

export default function HorrorHUD({ title, returnToMenu, gameState, toggleInventory, showInventory }: HUDProps) {
    const sanity = gameState.variables.sanity as number ?? 100;
    const fear = gameState.variables.fear as number ?? 0;

    return (
        <div className="relative z-30 w-full flex flex-col pointer-events-none font-serif">
            {/* Top Bar with Blood/Grimy Effect */}
            <div className="flex justify-between items-start p-6 bg-gradient-to-b from-red-950/90 to-transparent pointer-events-auto border-b border-red-900/30">
                <div className="flex flex-col gap-2">
                    <h2 className="text-3xl font-bold text-red-600 tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" style={{ fontFamily: 'Times New Roman' }}>
                        {title}
                    </h2>

                    <div className="flex gap-6 mt-2">
                        {/* Sanity Meter */}
                        <div className="flex flex-col gap-1 w-40">
                            <div className="flex justify-between text-xs text-zinc-400 font-bold tracking-wider uppercase">
                                <span className="flex items-center gap-1"><Brain className="w-3 h-3" /> Sanity</span>
                                <span>{sanity}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-zinc-900/80 rounded-full overflow-hidden border border-zinc-700/50">
                                <div
                                    className={`h-full transition-all duration-700 ${sanity < 30 ? 'bg-red-700 animate-pulse' : 'bg-purple-700'}`}
                                    style={{ width: `${Math.max(0, Math.min(100, sanity))}%` }}
                                />
                            </div>
                        </div>

                        {/* Fear Meter */}
                        <div className="flex flex-col gap-1 w-40">
                            <div className="flex justify-between text-xs text-zinc-400 font-bold tracking-wider uppercase">
                                <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> Fear</span>
                                <span>{fear}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-zinc-900/80 rounded-full overflow-hidden border border-zinc-700/50">
                                <div
                                    className="h-full bg-red-900 transition-all duration-300"
                                    style={{ width: `${Math.max(0, Math.min(100, fear))}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex gap-3">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleInventory}
                        className={`text-zinc-400 hover:text-red-400 hover:bg-red-950/50 border border-transparent hover:border-red-900/50 transition-colors uppercase tracking-widest text-xs ${showInventory ? 'bg-red-950/30 text-red-500' : ''}`}
                    >
                        {showInventory ? 'Close' : 'Items'}
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={returnToMenu}
                        className="text-zinc-500 hover:text-zinc-300 uppercase tracking-widest text-xs"
                    >
                        Escape
                    </Button>
                </div>
            </div>

            {/* Vignette Overlay for Horror Atmosphere */}
            <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)] z-0" />

            {/* Heartbeat Effect if fear is high */}
            {fear > 70 && (
                <div className="fixed inset-0 pointer-events-none bg-red-500/5 mix-blend-overlay animate-pulse z-0" />
            )}
        </div>
    );
};
