"use client";

import React from 'react';
import { Button } from '@/components/ui/Button';
import { GameState } from '@/types/story';
import { Search, EyeOff, FileText } from 'lucide-react';

interface HUDProps {
    title: string;
    returnToMenu: () => void;
    gameState: GameState;
    toggleInventory: () => void;
    showInventory: boolean;
}

export default function NoirHUD({ title, returnToMenu, gameState, toggleInventory, showInventory }: HUDProps) {
    const clues = gameState.variables.clues as number ?? 0;
    const suspicion = gameState.variables.suspicion as number ?? 0;

    return (
        <div className="relative z-30 w-full flex flex-col pointer-events-none font-mono">
            {/* Top Bar - Noir Style */}
            <div className="flex justify-between items-start p-6 bg-gradient-to-b from-zinc-900/95 to-transparent pointer-events-auto border-b border-zinc-800">
                <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-bold text-zinc-300 tracking-tighter uppercase border-l-4 border-yellow-600 pl-3">
                        {title}
                    </h2>

                    <div className="flex gap-8 mt-2 items-center">
                        {/* Clues Counter */}
                        <div className="flex items-center gap-2 text-yellow-600/80">
                            <Search className="w-4 h-4" />
                            <span className="text-xs font-bold uppercase tracking-widest">Evidence Found:</span>
                            <span className="text-sm font-bold bg-zinc-800 px-2 py-0.5 rounded text-white">{clues}</span>
                        </div>

                        {/* Suspicion Bar */}
                        <div className="flex flex-col gap-1 w-48">
                            <div className="flex justify-between text-xs text-zinc-500 font-bold tracking-wider uppercase">
                                <span className="flex items-center gap-1"><EyeOff className="w-3 h-3" /> Suspicion</span>
                                <span>{suspicion}%</span>
                            </div>
                            <div className="h-1 w-full bg-zinc-800 rounded-none overflow-hidden">
                                <div
                                    className={`h-full transition-all duration-500 ${suspicion > 50 ? 'bg-red-900' : 'bg-zinc-500'}`}
                                    style={{ width: `${Math.max(0, Math.min(100, suspicion))}%` }}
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
                        className={`text-zinc-400 hover:text-yellow-500 hover:bg-zinc-800 uppercase tracking-widest text-xs border border-zinc-800 ${showInventory ? 'bg-zinc-800 text-yellow-500' : ''}`}
                    >
                        {showInventory ? <FileText className="w-4 h-4" /> : 'Case Files'}
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={returnToMenu}
                        className="text-zinc-600 hover:text-zinc-300 uppercase tracking-widest text-xs"
                    >
                        Archive
                    </Button>
                </div>
            </div>

            {/* Film Grain / Rain Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] z-0 mix-blend-overlay" />
            <div className="fixed inset-0 pointer-events-none bg-gradient-to-tr from-black/40 via-transparent to-black/20 z-0" />
        </div>
    );
};
