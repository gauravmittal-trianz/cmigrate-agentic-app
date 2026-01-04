import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

type CardVariant = 'elevated' | 'flat' | 'glass' | 'interactive';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: CardVariant;
    padding?: 'none' | 'sm' | 'md' | 'lg';
    isDark?: boolean;
    hasGradientBorder?: boolean;
}

const variantStyles = {
    elevated: {
        dark: 'bg-surface-800/60 border-surface-700/50 shadow-xl shadow-black/20',
        light: 'bg-white border-slate-200 shadow-lg shadow-slate-200/50',
    },
    flat: {
        dark: 'bg-surface-800/40 border-surface-700/30',
        light: 'bg-white border-slate-200',
    },
    glass: {
        dark: 'bg-white/5 backdrop-blur-xl border-white/10',
        light: 'bg-white/70 backdrop-blur-xl border-white/40 shadow-xl',
    },
    interactive: {
        dark: 'bg-surface-800/60 border-surface-700/50 hover:border-brand-500/50 hover:shadow-glow-sm cursor-pointer',
        light: 'bg-white border-slate-200 hover:border-brand-500/50 hover:shadow-lg cursor-pointer',
    },
};

const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
    (
        {
            variant = 'elevated',
            padding = 'md',
            isDark = true,
            hasGradientBorder = false,
            className,
            children,
            ...props
        },
        ref
    ) => {
        const baseStyles = 'relative rounded-2xl border transition-all duration-300';
        const modeStyles = variantStyles[variant][isDark ? 'dark' : 'light'];

        if (variant === 'interactive') {
            return (
                <motion.div
                    ref={ref}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.995 }}
                    className={clsx(
                        baseStyles,
                        modeStyles,
                        paddingStyles[padding],
                        className
                    )}
                >
                    {hasGradientBorder && (
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
                    )}
                    {children}
                </motion.div>
            );
        }

        return (
            <div
                ref={ref}
                className={clsx(
                    baseStyles,
                    modeStyles,
                    paddingStyles[padding],
                    className
                )}
                {...props}
            >
                {hasGradientBorder && (
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
                )}
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';

// Card Header
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
    isDark?: boolean;
}

export const CardHeader = ({ title, subtitle, action, isDark = true, className, ...props }: CardHeaderProps) => (
    <div className={clsx('flex items-center justify-between mb-4', className)} {...props}>
        <div>
            <h3 className={clsx(
                'font-display font-semibold',
                isDark ? 'text-white' : 'text-slate-800'
            )}>
                {title}
            </h3>
            {subtitle && (
                <p className={clsx(
                    'text-sm mt-0.5',
                    isDark ? 'text-slate-400' : 'text-slate-500'
                )}>
                    {subtitle}
                </p>
            )}
        </div>
        {action}
    </div>
);

// Card Content
export const CardContent = ({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) => (
    <div className={clsx('', className)} {...props}>
        {children}
    </div>
);
