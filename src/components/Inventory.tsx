"use client";

import React from 'react';
import { useGame } from '@/context/GameContext';
import { Card } from '@/components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Key, FileText, Database, Shield, Sword, FlaskConical } from 'lucide-react';

// Map item names to icons
const getIcon = (item: string) => {
    const lower = item.toLowerCase();
    if (lower.includes('key')) return <Key className="w-5 h-5 text-yellow-400" />;
    if (lower.includes('data') || lower.includes('file') || lower.includes('log')) return <FileText className="w-5 h-5 text-blue-400" />;
    if (lower.includes('chip') || lower.includes('core')) return <Database className="w-5 h-5 text-purple-400" />;
    if (lower.includes('sword') || lower.includes('blade') || lower.includes('weapon')) return <Sword className="w-5 h-5 text-red-400" />;
    if (lower.includes('shield') || lower.includes('armor')) return <Shield className="w-5 h-5 text-slate-300" />;
    if (lower.includes('potion') || lower.includes('elixir')) return <FlaskConical className="w-5 h-5 text-pink-400" />;
    return <ShoppingBag className="w-5 h-5 text-zinc-400" />;
};

export default function Inventory() {
    const { gameState } = useGame();
    const { inventory } = gameState;

    return (
        <Card className="absolute top-24 right-4 w-72 max-h-[60vh] overflow-y-auto !p-0 z-20 pointer-events-auto shadow-2xl border-zinc-800" noPadding>
            <div className="p-4 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-neon-blue" />
                    <span className="text-sm font-bold tracking-widest text-zinc-100 uppercase">Inventory</span>
                </div>
                <span className="text-xs text-zinc-500 font-mono">{inventory.length} ITEMS</span>
            </div>

            <div className="p-3 space-y-2 bg-black/80 min-h-[100px]">
                <AnimatePresence mode="popLayout">
                    {inventory.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-xs text-zinc-600 text-center py-8 italic flex flex-col items-center gap-2"
                        >
                            <ShoppingBag className="w-8 h-8 opacity-20" />
                            <span>Empty</span>
                        </motion.div>
                    ) : (
                        inventory.map((item, idx) => (
                            <motion.div
                                key={`${item}-${idx}`}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="group flex items-center gap-3 p-3 rounded-lg bg-zinc-800/30 hover:bg-zinc-800/80 transition-all border border-transparent hover:border-zinc-700 cursor-default"
                            >
                                <div className="p-2 rounded-md bg-black/50 group-hover:bg-black/80 transition-colors shadow-inner">
                                    {getIcon(item)}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm text-zinc-200 font-medium group-hover:text-white transition-colors">{item}</span>
                                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider">Common Item</span>
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </Card>
    );
}
