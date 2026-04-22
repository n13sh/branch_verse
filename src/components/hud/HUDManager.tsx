"use client";

import React from 'react';
import { useGame } from '@/context/GameContext';
import { Menu, X, Battery, Activity } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import HorrorHUD from '@/components/hud/HorrorHUD';
import NoirHUD from '@/components/hud/NoirHUD';
import FantasyHUD from '@/components/hud/FantasyHUD';
import StrategyHUD from '@/components/hud/StrategyHUD';
import RomanceHUD from '@/components/hud/RomanceHUD';

const DefaultHUD = ({ title, returnToMenu, toggleInventory, showInventory }: any) => (
    <div className="relative z-30 p-4 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-neon-blue tracking-wider">{title}</h2>
        </div>

        <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={toggleInventory} className={showInventory ? 'bg-white/10' : ''}>
                {showInventory ? <X className="w-4 h-4" /> : 'Inventory'}
            </Button>
            <Button variant="ghost" size="sm" onClick={returnToMenu}>
                Exit
            </Button>
        </div>
    </div>
);

const SciFiHUD = ({ title, returnToMenu, gameState, toggleInventory, showInventory }: any) => {
    // Example Sci-Fi specific attributes like HP or Energy
    const hp = gameState.variables.hp as number ?? 100;
    const trust = gameState.variables.trust as number ?? 50;

    return (
        <div className="relative z-30 w-full flex flex-col pointer-events-none">
            {/* Top Bar */}
            <div className="flex justify-between items-start p-4 bg-gradient-to-b from-black/90 to-transparent pointer-events-auto">
                <div className="flex flex-col gap-1">
                    <h2 className="text-2xl font-black text-neon-blue tracking-tighter uppercase glitch-text" data-text={title}>{title}</h2>
                    <div className="flex gap-4 mt-1">
                        {/* HP Bar */}
                        <div className="flex items-center gap-2">
                            <Activity className="w-4 h-4 text-red-500 animate-pulse" />
                            <div className="w-32 h-2 bg-zinc-800 rounded-full overflow-hidden border border-zinc-700">
                                <div className="h-full bg-red-500 transition-all duration-500" style={{ width: `${Math.max(0, Math.min(100, hp))}%` }} />
                            </div>
                            <span className="text-xs text-red-400 font-mono">{hp}%</span>
                        </div>
                        {/* Trust Bar */}
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full border border-blue-500 flex items-center justify-center text-[10px] text-blue-500 font-bold">T</div>
                            <div className="w-32 h-2 bg-zinc-800 rounded-full overflow-hidden border border-zinc-700">
                                <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${Math.max(0, Math.min(100, trust))}%` }} />
                            </div>
                            <span className="text-xs text-blue-400 font-mono">{trust}%</span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={toggleInventory} className={`border border-neon-blue/20 ${showInventory ? 'bg-neon-blue/10' : ''}`}>
                        {showInventory ? <X className="w-4 h-4 text-neon-blue" /> : 'INV'}
                    </Button>
                    <Button variant="ghost" size="sm" onClick={returnToMenu} className="border border-red-500/20 hover:bg-red-500/10 text-red-400">
                        ABORT
                    </Button>
                </div>
            </div>

            {/* Decoratiive sci-fi lines */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-blue to-transparent opacity-50" />
        </div>
    );
};

export default function HUDManager(props: any) {
    const { currentStory } = useGame();

    if (!currentStory) return null;

    switch (currentStory.genre) {
        case 'scifi':
            return <SciFiHUD {...props} />;
        case 'horror':
            return <HorrorHUD {...props} />;
        case 'noir':
            return <NoirHUD {...props} />;
        case 'fantasy':
            return <FantasyHUD {...props} />;
        case 'strategy':
            return <StrategyHUD {...props} />;
        case 'romance':
            return <RomanceHUD {...props} />;
        default:
            return <DefaultHUD {...props} />;
    }
}
