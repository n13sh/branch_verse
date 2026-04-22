"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useGame } from '@/context/GameContext'; // Changed to useGame
import { Users, Shield, Coins, Map, Activity, Zap, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HUDProps {
    title: string;
    returnToMenu: () => void;
    toggleInventory: () => void;
    showInventory: boolean;
}

// Map icons to attribute IDs or labels casually
const getAttributeIcon = (id: string, label: string) => {
    const lower = (id + label).toLowerCase();
    if (lower.includes('health') || lower.includes('hp') || lower.includes('heart')) return <Heart className="w-3 h-3" />;
    if (lower.includes('strength') || lower.includes('might') || lower.includes('war')) return <Shield className="w-3 h-3" />;
    if (lower.includes('gold') || lower.includes('money') || lower.includes('coin') || lower.includes('treasury')) return <Coins className="w-4 h-4" />;
    if (lower.includes('energy') || lower.includes('mana') || lower.includes('power')) return <Zap className="w-3 h-3" />;
    if (lower.includes('pop') || lower.includes('support') || lower.includes('clan')) return <Users className="w-3 h-3" />;
    return <Activity className="w-3 h-3" />;
};

const getColor = (id: string, defaultColor?: string) => {
    if (defaultColor) return defaultColor;
    const lower = id.toLowerCase();
    if (lower.includes('health') || lower.includes('hp')) return 'bg-red-500';
    if (lower.includes('magic') || lower.includes('mana')) return 'bg-blue-500';
    if (lower.includes('gold')) return 'text-yellow-400';
    return 'bg-green-500';
};

export default function StrategyHUD({ title, returnToMenu, toggleInventory, showInventory }: HUDProps) {
    const { gameState, currentStory } = useGame();

    // Safety check
    if (!currentStory || !currentStory.attributesConfig) return null;

    return (
        <div className="relative z-30 w-full flex flex-col pointer-events-none font-sans">
            {/* Top Bar - Tactical/War Room Style */}
            <div className="flex justify-between items-start p-4 bg-slate-900/95 pointer-events-auto border-b-2 border-blue-900 shadow-xl">
                <div className="flex flex-col gap-1">
                    <h2 className="text-xl font-black text-blue-200 tracking-tight uppercase" style={{ fontFamily: 'Roboto, sans-serif' }}>
                        {title}
                    </h2>

                    <div className="flex gap-4 md:gap-6 mt-1 items-center bg-slate-800/50 p-2 rounded-md border border-slate-700 overflow-x-auto max-w-[70vw] md:max-w-none no-scrollbar">
                        {currentStory.attributesConfig.map((attr) => {
                            const value = gameState.variables[attr.id];
                            const numValue = typeof value === 'number' ? value : 0;
                            const isBar = attr.type === 'bar';

                            // Skip hidden attributes if any (though type definition doesn't have hidden yet, good to have logic)
                            if (attr.hidden) return null;

                            if (isBar) {
                                return (
                                    <div key={attr.id} className="flex flex-col gap-0.5 w-24">
                                        <div className="flex justify-between text-[10px] text-zinc-400 font-bold uppercase">
                                            <span className="flex items-center gap-1">
                                                {getAttributeIcon(attr.id, attr.label)}
                                                {attr.label}
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-950 rounded-sm overflow-hidden relative">
                                            <motion.div
                                                className={`h-full ${attr.color || getColor(attr.id)}`}
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.max(0, Math.min(attr.max || 100, numValue))}%` }}
                                                transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
                                            />
                                        </div>
                                    </div>
                                );
                            } else {
                                return (
                                    <div key={attr.id} className="flex items-center gap-1.5 border-l border-slate-600 pl-3 first:border-l-0 first:pl-0">
                                        <span className={getColor(attr.id).replace('bg-', 'text-')}>
                                            {getAttributeIcon(attr.id, attr.label)}
                                        </span>
                                        <span className="text-zinc-200 font-mono font-bold text-sm">
                                            {value}
                                        </span>
                                    </div>
                                );
                            }
                        })}
                    </div>
                </div>

                <div className="flex gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleInventory}
                        className={`text-blue-300 hover:bg-blue-900/30 ${showInventory ? 'bg-blue-900/50' : ''}`}
                    >
                        {showInventory ? <Map className="w-4 h-4" /> : 'Logistics'}
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={returnToMenu}
                        className="text-slate-400 hover:text-white"
                    >
                        Resign
                    </Button>
                </div>
            </div>

            {/* Grid Overlay */}
            <div className="fixed inset-0 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] opacity-10 z-0" />
        </div>
    );
};
