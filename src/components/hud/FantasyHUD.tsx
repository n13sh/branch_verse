"use client";

import React from 'react';
import { Button } from '@/components/ui/Button';
import { GameState } from '@/types/story';
import { Heart, Sparkles, Coins, Scroll } from 'lucide-react';

interface HUDProps {
    title: string;
    returnToMenu: () => void;
    gameState: GameState;
    toggleInventory: () => void;
    showInventory: boolean;
}

export default function FantasyHUD({ title, returnToMenu, gameState, toggleInventory, showInventory }: HUDProps) {
    const hp = gameState.variables.hp as number ?? 100;
    const mana = gameState.variables.mana as number ?? 100;
    const gold = gameState.variables.gold as number ?? 0;

    return (
        <div className="relative z-30 w-full flex flex-col pointer-events-none font-serif">
            {/* Top Bar - Fantasy Scroll Style */}
            <div className="flex justify-between items-start p-6 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] bg-amber-950/90 pointer-events-auto border-b-4 border-yellow-600/50 shadow-lg">
                <div className="flex flex-col gap-2">
                    <h2 className="text-3xl font-bold text-yellow-500 tracking-wide drop-shadow-md" style={{ fontFamily: 'Georgia, serif' }}>
                        {title}
                    </h2>

                    <div className="flex gap-6 mt-2 items-center">
                        {/* HP Bar */}
                        <div className="flex items-center gap-2">
                            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                            <div className="h-3 w-32 bg-black/50 rounded-full border border-yellow-700/50 relative overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-red-800 to-red-500"
                                    style={{ width: `${Math.max(0, Math.min(100, hp))}%` }}
                                />
                            </div>
                        </div>

                        {/* Mana Bar */}
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-blue-400 fill-blue-400" />
                            <div className="h-3 w-32 bg-black/50 rounded-full border border-yellow-700/50 relative overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-blue-800 to-blue-500"
                                    style={{ width: `${Math.max(0, Math.min(100, mana))}%` }}
                                />
                            </div>
                        </div>

                        {/* Gold Counter */}
                        <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-lg border border-yellow-600/30">
                            <Coins className="w-4 h-4 text-yellow-400" />
                            <span className="text-yellow-100 font-bold">{gold}</span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-3">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleInventory}
                        className={`text-yellow-200 hover:text-white hover:bg-yellow-900/50 border border-yellow-700/30 ${showInventory ? 'bg-yellow-900/50 text-white' : ''}`}
                    >
                        {showInventory ? <Scroll className="w-4 h-4" /> : 'Satchel'}
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={returnToMenu}
                        className="text-amber-200/70 hover:text-amber-100"
                    >
                        Retreat
                    </Button>
                </div>
            </div>

            {/* Corner ornamentation could go here */}
        </div>
    );
};
