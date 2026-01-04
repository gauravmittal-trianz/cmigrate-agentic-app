import React from 'react';
import { useTheme } from '../../../contexts/ThemeContext';

interface PlanSummaryCardProps {
    planName: string;
    serverCount: number;
    costEstimate: string;
    onApprove: () => void;
    onEdit: () => void;
}

export const PlanSummaryCard: React.FC<PlanSummaryCardProps> = ({
    planName,
    serverCount,
    costEstimate,
    onApprove,
    onEdit
}) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <div className={`mt-2 mb-2 p-4 rounded-lg border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'
            }`}>
            <h4 className={`text-sm font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                📄 Draft Plan Created
            </h4>

            <div className="space-y-2 mb-4">
                <div className="flex justify-between text-xs">
                    <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Wave Name:</span>
                    <span className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{planName}</span>
                </div>
                <div className="flex justify-between text-xs">
                    <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Servers:</span>
                    <span className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{serverCount}</span>
                </div>
                <div className="flex justify-between text-xs">
                    <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Est. Cost:</span>
                    <span className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{costEstimate}</span>
                </div>
            </div>

            <div className="flex gap-2">
                <button
                    onClick={onApprove}
                    className="flex-1 py-1.5 px-3 rounded text-xs font-medium text-white bg-green-600 hover:bg-green-700 transition-colors"
                >
                    Approve
                </button>
                <button
                    onClick={onEdit}
                    className={`flex-1 py-1.5 px-3 rounded text-xs font-medium border transition-colors ${isDark
                        ? 'border-slate-600 text-slate-300 hover:bg-slate-700'
                        : 'border-slate-300 text-slate-600 hover:bg-slate-50'
                        }`}
                >
                    Edit
                </button>
            </div>
        </div>
    );
};
