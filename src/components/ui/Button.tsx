import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

export function Button({
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    ...props
}: ButtonProps) {

    const baseStyles = "relative font-semibold tracking-wider uppercase transition-all duration-200 outline-none flex items-center justify-center";

    const variants = {
        primary: "bg-neon-blue/10 border border-neon-blue text-neon-blue hover:bg-neon-blue/20 hover:shadow-[0_0_15px_rgba(0,243,255,0.3)]",
        secondary: "bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white",
        ghost: "bg-transparent text-zinc-400 hover:text-white",
        danger: "bg-red-500/10 border border-red-500 text-red-500 hover:bg-red-500/20 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]"
    };

    const sizes = {
        sm: "px-4 py-1 text-xs",
        md: "px-6 py-2 text-sm",
        lg: "px-8 py-3 text-base"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {variant === 'primary' && (
                <span className="absolute inset-0 bg-neon-blue/5 blur-md -z-10" />
            )}
            {children}
        </motion.button>
    );
}
