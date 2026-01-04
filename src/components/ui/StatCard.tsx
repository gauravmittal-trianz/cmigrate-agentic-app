import { motion } from 'framer-motion';
import clsx from 'clsx';

type StatVariant = 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'brand';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    variant?: StatVariant;
    isDark?: boolean;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    subtitle?: string;
}

const variantStyles: Record<StatVariant, { iconBg: string; iconColor: string; glowColor: string }> = {
    blue: {
        iconBg: 'bg-blue-500/20',
        iconColor: 'text-blue-400',
        glowColor: 'rgba(59, 130, 246, 0.15)',
    },
    green: {
        iconBg: 'bg-emerald-500/20',
        iconColor: 'text-emerald-400',
        glowColor: 'rgba(16, 185, 129, 0.15)',
    },
    yellow: {
        iconBg: 'bg-amber-500/20',
        iconColor: 'text-amber-400',
        glowColor: 'rgba(245, 158, 11, 0.15)',
    },
    red: {
        iconBg: 'bg-red-500/20',
        iconColor: 'text-red-400',
        glowColor: 'rgba(239, 68, 68, 0.15)',
    },
    purple: {
        iconBg: 'bg-purple-500/20',
        iconColor: 'text-purple-400',
        glowColor: 'rgba(168, 85, 247, 0.15)',
    },
    brand: {
        iconBg: 'bg-brand-500/20',
        iconColor: 'text-brand-400',
        glowColor: 'rgba(6, 182, 212, 0.15)',
    },
};

export const StatCard = ({
    title,
    value,
    icon,
    variant = 'brand',
    isDark = true,
    trend,
    subtitle,
}: StatCardProps) => {
    const styles = variantStyles[variant];

    return (
        <motion.div
            whileHover={{
                y: -2,
                boxShadow: `0 20px 40px -15px rgba(0,0,0,0.3), 0 0 20px ${styles.glowColor}`
            }}
            transition={{ duration: 0.2 }}
            className={clsx(
                'relative overflow-hidden rounded-2xl border transition-all duration-300',
                isDark
                    ? 'bg-surface-800/60 border-surface-700/50'
                    : 'bg-white border-slate-200 shadow-sm'
            )}
        >
            {/* Gradient accent line at top */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

            <div className="p-5">
                <div className="flex items-center justify-between">
                    <div className="flex-1">
                        <p className={clsx(
                            'text-sm font-medium',
                            isDark ? 'text-slate-400' : 'text-slate-600'
                        )}>
                            {title}
                        </p>
                        <div className="flex items-baseline gap-2 mt-2">
                            <p className={clsx(
                                'text-3xl font-display font-bold tracking-tight',
                                isDark ? 'text-white' : 'text-slate-800'
                            )}>
                                {value}
                            </p>
                            {trend && (
                                <span className={clsx(
                                    'text-xs font-medium px-1.5 py-0.5 rounded',
                                    trend.isPositive
                                        ? 'bg-emerald-500/20 text-emerald-400'
                                        : 'bg-red-500/20 text-red-400'
                                )}>
                                    {trend.isPositive ? '+' : ''}{trend.value}%
                                </span>
                            )}
                        </div>
                        {subtitle && (
                            <p className={clsx(
                                'text-xs mt-1',
                                isDark ? 'text-slate-500' : 'text-slate-400'
                            )}>
                                {subtitle}
                            </p>
                        )}
                    </div>
                    <div className={clsx(
                        'w-12 h-12 rounded-xl flex items-center justify-center',
                        styles.iconBg
                    )}>
                        <span className={styles.iconColor}>
                            {icon}
                        </span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
