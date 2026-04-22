"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import { useAudio } from '@/context/AudioContext';

interface TypewriterTextProps {
    text: string;
    speed?: number;
    delay?: number;
    className?: string;
    onComplete?: () => void;
}

export default function TypewriterText({ text, speed = 20, delay = 0, className = "", onComplete }: TypewriterTextProps) {
    const [displayedText, setDisplayedText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);
    const { playSFX } = useAudio();

    useEffect(() => {
        setDisplayedText("");
        setCurrentIndex(0);
    }, [text]);

    useEffect(() => {
        if (currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setDisplayedText(prev => prev + text[currentIndex]);
                setCurrentIndex(prev => prev + 1);
                // Play typing sound every few characters to avoid overlay spam
                if (currentIndex % 3 === 0) playSFX('type');
            }, speed);
            return () => clearTimeout(timeout);
        } else {
            if (onComplete) onComplete();
        }
    }, [currentIndex, text, speed, onComplete, playSFX]);

    return (
        <span className={className}>
            {displayedText}
            {currentIndex < text.length && (
                <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block ml-1 w-2 h-5 bg-[var(--theme-primary)] align-middle"
                />
            )}
        </span>
    );
}
