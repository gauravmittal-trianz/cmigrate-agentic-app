import React from 'react';
import { useTheme } from '../../../contexts/ThemeContext';

interface ActionCardProps {
    title: string;
    description: string;
    actionLabel: string;
    onAction: () => void;
    icon?: string;
    type?: 'primary' | 'warning' | 'success';
}

export const ActionCard: React.FC<ActionCardProps> = ({
    title,
    description,
    actionLabel,
    onAction,
    icon = '⚡',
    type = 'primary'
}) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const colors = {
        primary: {
            bg: isDark ? 'bg-blue-900/20' : 'bg-blue-50',
            border: isDark ? 'border-blue-800' : 'border-blue-200',
            btn: 'bg-blue-600 hover:bg-blue-700',
        },
        warning: {
            bg: isDark ? 'bg-amber-900/20' : 'bg-amber-50',
            border: isDark ? 'border-amber-800' : 'border-amber-200',
            btn: 'bg-amber-600 hover:bg-amber-700',
        },
        success: {
            bg: isDark ? 'bg-emerald-900/20' : 'bg-emerald-50',
            border: isDark ? 'border-emerald-800' : 'border-emerald-200',
            btn: 'bg-emerald-600 hover:bg-emerald-700',
        }
    };

    const style = colors[type];

    return (
        <div className={`mt-2 mb-2 p-3 rounded-lg border ${style.bg} ${style.border}`}>
            <div className="flex items-start gap-3">
                <div className="text-xl mt-1">{icon}</div>
                <div className="flex-1">
                    <h4 className={`text-sm font-semibold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h4>
                    <p className={`text-xs mb-3 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{description}</p>
                    <button
                        onClick={onAction}
                        className={`w-full py-1.5 px-3 rounded text-xs font-medium text-white transition-colors ${style.btn}`}
                    >
                        {actionLabel}
                    </button>
                </div>
            </div>
        </div>
    );
};
