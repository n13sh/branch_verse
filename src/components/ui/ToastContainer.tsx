"use client";

import React from 'react';
import { useGame } from '@/context/GameContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Shield, Heart, Coins, Backpack } from 'lucide-react';

const getIcon = (type: string) => {
    switch (type) {
        case 'item': return <Backpack className="w-4 h-4 text-purple-400" />;
        case 'stat': return <Shield className="w-4 h-4 text-blue-400" />;
        case 'health': return <Heart className="w-4 h-4 text-red-400" />;
        case 'gold': return <Coins className="w-4 h-4 text-yellow-400" />;
        default: return <Bell className="w-4 h-4 text-white" />;
    }
};

export default function ToastContainer() {
    const { notifications } = useGame();

    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none">
            <AnimatePresence>
                {notifications.map((notif) => (
                    <motion.div
                        key={notif.id}
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                        className="bg-slate-900/90 border border-slate-700/50 backdrop-blur-md px-4 py-2 rounded-full shadow-2xl flex items-center gap-3 min-w-[200px]"
                    >
                        <div className="p-1.5 bg-slate-800 rounded-full">
                            {getIcon(notif.type)}
                        </div>
                        <span className="text-sm font-medium text-slate-200">
                            {notif.message}
                        </span>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
