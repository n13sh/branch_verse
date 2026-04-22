"use client";

import React from 'react';
import { Button } from '@/components/ui/Button';
import { GameState } from '@/types/story';
import { Heart, Smile, Gift, Lock } from 'lucide-react';

interface HUDProps {
    title: string;
    returnToMenu: () => void;
    gameState: GameState;
    toggleInventory: () => void;
    showInventory: boolean;
}

export default function RomanceHUD({ title, returnToMenu, gameState, toggleInventory, showInventory }: HUDProps) {
    const love = gameState.variables.love as number ?? 0;
    const trust = gameState.variables.trust as number ?? 0;

    return (
        <div className="relative z-30 w-full flex flex-col pointer-events-none">
            {/* Top Bar - Uses Theme Gradient */}
            <div className="flex justify-between items-center p-6 bg-gradient-to-b from-[var(--theme-secondary)]/30 to-transparent pointer-events-auto backdrop-blur-sm border-b border-[var(--theme-primary)]/10">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-bold text-[var(--theme-primary)] tracking-tight drop-shadow-md">
                        {title}
                    </h2>

                    <div className="flex gap-6 mt-2 items-center">
                        {/* Love Meter */}
                        <div className="flex items-center gap-2">
                            <Heart className="w-5 h-5 text-[var(--theme-primary)] fill-[var(--theme-primary)] animate-pulse" />
                            <div className="h-2 w-32 bg-black/50 rounded-full overflow-hidden border border-[var(--theme-primary)]/30">
                                <div
                                    className="h-full bg-[var(--theme-primary)] transition-all duration-1000 ease-out box-glow"
                                    style={{ width: `${Math.max(0, Math.min(100, love))}%` }}
                                />
                            </div>
                        </div>

                        {/* Trust Level */}
                        <div className="flex items-center gap-2">
                            <Lock className="w-4 h-4 text-[var(--theme-accent)]" />
                            <div className="h-2 w-24 bg-black/50 rounded-full overflow-hidden border border-[var(--theme-accent)]/30">
                                <div
                                    className="h-full bg-[var(--theme-accent)] transition-all duration-1000 ease-out"
                                    style={{ width: `${Math.max(0, Math.min(100, trust))}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleInventory}
                        className={`text-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/10 border border-[var(--theme-primary)]/20 rounded-full px-4 ${showInventory ? 'bg-[var(--theme-primary)]/20' : ''}`}
                    >
                        {showInventory ? <Gift className="w-4 h-4" /> : 'Keepsakes'}
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={returnToMenu}
                        className="text-zinc-400 hover:text-[var(--theme-primary)]"
                    >
                        Exit
                    </Button>
                </div>
            </div>

            {/* Decorative Overlay */}
            <div className="fixed inset-0 pointer-events-none bg-gradient-to-t from-[var(--theme-primary)]/5 to-transparent z-0" />
        </div>
    );
};
