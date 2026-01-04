import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    isDark?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    (
        {
            label,
            error,
            helperText,
            leftIcon,
            rightIcon,
            isDark = true,
            className,
            ...props
        },
        ref
    ) => {
        return (
            <div className="w-full">
                {label && (
                    <label className={clsx(
                        'block text-sm font-medium mb-2',
                        isDark ? 'text-slate-300' : 'text-slate-700'
                    )}>
                        {label}
                        {props.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}
                <div className="relative">
                    {leftIcon && (
                        <span className={clsx(
                            'absolute left-3 top-1/2 -translate-y-1/2',
                            isDark ? 'text-slate-500' : 'text-slate-400'
                        )}>
                            {leftIcon}
                        </span>
                    )}
                    <input
                        ref={ref}
                        className={clsx(
                            'w-full rounded-xl border transition-all duration-200',
                            'focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500',
                            leftIcon ? 'pl-10' : 'pl-4',
                            rightIcon ? 'pr-10' : 'pr-4',
                            'py-2.5',
                            isDark
                                ? 'bg-surface-800 border-surface-600 text-white placeholder-slate-500'
                                : 'bg-white border-slate-300 text-slate-800 placeholder-slate-400',
                            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/30',
                            props.disabled && 'opacity-50 cursor-not-allowed',
                            className
                        )}
                        {...props}
                    />
                    {rightIcon && (
                        <span className={clsx(
                            'absolute right-3 top-1/2 -translate-y-1/2',
                            isDark ? 'text-slate-500' : 'text-slate-400'
                        )}>
                            {rightIcon}
                        </span>
                    )}
                </div>
                {(error || helperText) && (
                    <p className={clsx(
                        'mt-1.5 text-sm',
                        error ? 'text-red-400' : (isDark ? 'text-slate-500' : 'text-slate-400')
                    )}>
                        {error || helperText}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
