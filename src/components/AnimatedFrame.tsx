"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedFrameProps {
    children: React.ReactNode;
    className?: string;
}

export default function AnimatedFrame({ children, className = "" }: AnimatedFrameProps) {
    return (
        <div className={`relative p-1 ${className}`}>
            {/* Corner Top-Left */}
            <motion.div
                initial={{ opacity: 0, x: -10, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[var(--theme-primary)] rounded-tl-lg z-20"
            />
            {/* Corner Top-Right */}
            <motion.div
                initial={{ opacity: 0, x: 10, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[var(--theme-primary)] rounded-tr-lg z-20"
            />
            {/* Corner Bottom-Left */}
            <motion.div
                initial={{ opacity: 0, x: -10, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[var(--theme-primary)] rounded-bl-lg z-20"
            />
            {/* Corner Bottom-Right */}
            <motion.div
                initial={{ opacity: 0, x: 10, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[var(--theme-primary)] rounded-br-lg z-20"
            />

            {/* Scanning Line Animation */}
            <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[var(--theme-primary)] to-transparent opacity-50 overflow-hidden">
                <motion.div
                    animate={{ x: [-500, 500] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                    className="w-full h-full bg-[var(--theme-primary)] blur-[2px]"
                />
            </div>

            {/* Inner Content */}
            <div className="relative z-10 bg-black/80 backdrop-blur-xl rounded-lg border border-[var(--theme-primary)]/20 shadow-[0_0_30px_rgba(0,0,0,0.6)] overflow-hidden">

                {/* Subtle Grid Background */}
                <div className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{ backgroundImage: 'linear-gradient(var(--theme-primary) 1px, transparent 1px), linear-gradient(90deg, var(--theme-primary) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
                />

                {children}
            </div>
        </div>
    );
}
