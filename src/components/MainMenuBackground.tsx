"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Particle {
    id: number;
    initialX: string;
    initialY: string;
    duration: number;
    delay: number;
    targetY: number;
}

export default function MainMenuBackground() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        // Generate particles only on client-side to prevent hydration mismatch
        const newParticles = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            initialX: `${Math.random() * 100}%`,
            initialY: `${Math.random() * 100}%`,
            duration: Math.random() * 10 + 5,
            delay: Math.random() * 5,
            targetY: Math.random() * -100
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className="fixed inset-0 z-0 overflow-hidden bg-black">
            {/* Deep Space / Nebula Base */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black" />

            {/* Moving Grid Floor (Tron-style) */}
            <motion.div
                initial={{ perspective: 1000, rotateX: 60, y: 100 }}
                animate={{
                    backgroundPosition: ["0px 0px", "0px 100px"]
                }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 5
                }}
                className="absolute bottom-0 left-[-50%] w-[200%] h-[50%] opacity-20"
                style={{
                    backgroundImage: 'linear-gradient(to right, rgba(0, 243, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 243, 255, 0.1) 1px, transparent 1px)',
                    backgroundSize: '50px 50px',
                    transform: 'perspective(500px) rotateX(60deg)'
                }}
            />

            {/* Floating Particles */}
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute w-1 h-1 bg-neon-blue rounded-full"
                    initial={{
                        x: p.initialX,
                        y: p.initialY,
                        opacity: 0,
                        scale: 0
                    }}
                    animate={{
                        y: [null, p.targetY],
                        opacity: [0, 1, 0],
                        scale: [0, 1.5, 0]
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: p.delay
                    }}
                />
            ))}

            {/* Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)]" />
        </div>
    );
}
