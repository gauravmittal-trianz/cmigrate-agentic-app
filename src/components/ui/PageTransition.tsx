import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import type { Variants } from 'framer-motion';

interface PageTransitionProps {
    children: ReactNode;
    className?: string;
}

const pageVariants: Variants = {
    initial: {
        opacity: 0,
        y: 8,
    },
    enter: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.3,
            ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
            when: 'beforeChildren',
            staggerChildren: 0.05,
        },
    },
    exit: {
        opacity: 0,
        y: -8,
        transition: {
            duration: 0.2,
            ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
        },
    },
};

export const PageTransition = ({ children, className }: PageTransitionProps) => {
    return (
        <motion.div
            initial="initial"
            animate="enter"
            exit="exit"
            variants={pageVariants}
            className={className}
        >
            {children}
        </motion.div>
    );
};

// Stagger container for lists/grids
interface StaggerContainerProps {
    children: ReactNode;
    className?: string;
    staggerDelay?: number;
}

export const StaggerContainer = ({ children, className, staggerDelay = 0.08 }: StaggerContainerProps) => {
    return (
        <motion.div
            initial="initial"
            animate="enter"
            variants={{
                initial: {},
                enter: {
                    transition: {
                        staggerChildren: staggerDelay,
                        delayChildren: 0.1,
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

// Stagger item for use inside StaggerContainer
interface StaggerItemProps {
    children: ReactNode;
    className?: string;
}

const itemVariants: Variants = {
    initial: {
        opacity: 0,
        y: 20,
        scale: 0.95,
    },
    enter: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.4,
            ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
        },
    },
};

export const StaggerItem = ({ children, className }: StaggerItemProps) => {
    return (
        <motion.div variants={itemVariants} className={className}>
            {children}
        </motion.div>
    );
};

// Fade in component
interface FadeInProps {
    children: ReactNode;
    delay?: number;
    duration?: number;
    className?: string;
}

export const FadeIn = ({ children, delay = 0, duration = 0.4, className }: FadeInProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

// Scale in component
interface ScaleInProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

export const ScaleIn = ({ children, delay = 0, className }: ScaleInProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay, duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] }}
            className={className}
        >
            {children}
        </motion.div>
    );
};
