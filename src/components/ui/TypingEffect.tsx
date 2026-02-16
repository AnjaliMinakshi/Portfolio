'use client';

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";

export interface TypingEffectProps {
    words: string[];
}

export default function TypingEffect({ words }: TypingEffectProps) {
    const [index, setIndex] = useState(0);
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const displayText = useTransform(rounded, (latest) => words[index].slice(0, latest));
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const controls = animate(count, isDeleting ? 0 : words[index].length, {
            type: "tween",
            duration: isDeleting ? 0.8 : 1.5,
            ease: "easeInOut",
            onComplete: () => {
                if (!isDeleting) {
                    setTimeout(() => setIsDeleting(true), 1500); // Wait before deleting
                } else {
                    setIsDeleting(false);
                    setIndex((prev) => (prev + 1) % words.length); // Next word
                }
            },
        });
        return controls.stop;
    }, [index, isDeleting, words, count]);

    return (
        <span className="inline-flex items-center text-primary font-bold">
            <motion.span>{displayText}</motion.span>
            <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                className="ml-1 w-1 h-8 bg-primary block"
            />
        </span>
    );
}
