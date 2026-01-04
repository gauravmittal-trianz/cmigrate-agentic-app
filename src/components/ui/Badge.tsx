import type { HTMLAttributes } from 'react';
import clsx from 'clsx';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'brand';
type BadgeSize = 'sm' | 'md';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
    size?: BadgeSize;
    pulse?: boolean;
    dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
    default: 'bg-surface-600 text-slate-300',
    success: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    danger: 'bg-red-500/20 text-red-400 border-red-500/30',
    info: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    brand: 'bg-brand-500/20 text-brand-400 border-brand-500/30',
};

const sizeStyles: Record<BadgeSize, string> = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
};

const dotColors: Record<BadgeVariant, string> = {
    default: 'bg-slate-400',
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    danger: 'bg-red-400',
    info: 'bg-blue-400',
    brand: 'bg-brand-400',
};

export const Badge = ({
    variant = 'default',
    size = 'sm',
    pulse = false,
    dot = false,
    className,
    children,
    ...props
}: BadgeProps) => {
    return (
        <span
            className={clsx(
                'inline-flex items-center font-medium rounded-full border',
                variantStyles[variant],
                sizeStyles[size],
                className
            )}
            {...props}
        >
            {dot && (
                <span className="relative mr-1.5">
                    <span className={clsx(
                        'block w-1.5 h-1.5 rounded-full',
                        dotColors[variant]
                    )} />
                    {pulse && (
                        <span className={clsx(
                            'absolute inset-0 w-1.5 h-1.5 rounded-full animate-ping opacity-75',
                            dotColors[variant]
                        )} />
                    )}
                </span>
            )}
            {children}
        </span>
    );
};
