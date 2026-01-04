import { useState } from 'react';
import clsx from 'clsx';
import { Sun, Moon, ChevronDown, Globe, Building2 } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAppStore } from '../../store/useAppStore';

export const GlobalHeader = () => {
    const { theme, toggleTheme } = useTheme();
    const { user } = useAppStore();
    const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
    const [showTenantDropdown, setShowTenantDropdown] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState('English');
    const [selectedTenant, setSelectedTenant] = useState('trianz');

    const languages = ['English', 'Spanish', 'French', 'German'];
    const tenants = ['trianz', 'demo-corp', 'acme-inc'];

    // Get user initials
    const userInitials = user?.name
        ?.split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2) || 'GM';

    const isDark = theme === 'dark';

    return (
        <header className={clsx(
            'h-16 flex items-center justify-between px-6 border-b',
            isDark
                ? 'bg-surface-850/80 backdrop-blur-sm border-surface-700/50'
                : 'bg-white border-slate-200'
        )}>
            {/* Left spacer */}
            <div className="flex-1" />

            {/* Right Side Controls */}
            <div className="flex-1 flex items-center justify-end gap-3">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className={clsx(
                        'p-2.5 rounded-xl transition-all duration-200',
                        isDark
                            ? 'hover:bg-surface-700 text-slate-400 hover:text-brand-400'
                            : 'hover:bg-slate-100 text-slate-600 hover:text-brand-600'
                    )}
                    title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                >
                    {isDark ? (
                        <Sun className="w-5 h-5" strokeWidth={1.5} />
                    ) : (
                        <Moon className="w-5 h-5" strokeWidth={1.5} />
                    )}
                </button>

                {/* Language Selector */}
                <div className="relative">
                    <button
                        onClick={() => {
                            setShowLanguageDropdown(!showLanguageDropdown);
                            setShowTenantDropdown(false);
                        }}
                        className={clsx(
                            'flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-200',
                            isDark
                                ? 'border-surface-600 hover:bg-surface-700 hover:border-surface-500 text-slate-300'
                                : 'border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700'
                        )}
                    >
                        <Globe className="w-4 h-4 text-brand-400" strokeWidth={1.5} />
                        <span className="text-sm font-medium">{selectedLanguage}</span>
                        <ChevronDown className={clsx(
                            'w-4 h-4 transition-transform',
                            showLanguageDropdown && 'rotate-180'
                        )} strokeWidth={1.5} />
                    </button>
                    {showLanguageDropdown && (
                        <div className={clsx(
                            'absolute right-0 top-full mt-2 w-44 rounded-xl shadow-lg border z-50 py-1 animate-scale-in',
                            isDark
                                ? 'bg-surface-800 border-surface-600'
                                : 'bg-white border-slate-200'
                        )}>
                            {languages.map(lang => (
                                <button
                                    key={lang}
                                    onClick={() => {
                                        setSelectedLanguage(lang);
                                        setShowLanguageDropdown(false);
                                    }}
                                    className={clsx(
                                        'w-full text-left px-4 py-2.5 text-sm transition-colors',
                                        isDark
                                            ? 'hover:bg-surface-700 text-slate-300'
                                            : 'hover:bg-slate-50 text-slate-700',
                                        selectedLanguage === lang && (isDark
                                            ? 'bg-brand-500/10 text-brand-400'
                                            : 'bg-brand-50 text-brand-700')
                                    )}
                                >
                                    {lang}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Tenant Selector */}
                <div className="relative">
                    <button
                        onClick={() => {
                            setShowTenantDropdown(!showTenantDropdown);
                            setShowLanguageDropdown(false);
                        }}
                        className={clsx(
                            'flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-200',
                            isDark
                                ? 'border-surface-600 hover:bg-surface-700 hover:border-surface-500 text-slate-300'
                                : 'border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-700'
                        )}
                    >
                        <Building2 className="w-4 h-4 text-brand-400" strokeWidth={1.5} />
                        <span className="text-sm font-medium">{selectedTenant}</span>
                        <ChevronDown className={clsx(
                            'w-4 h-4 transition-transform',
                            showTenantDropdown && 'rotate-180'
                        )} strokeWidth={1.5} />
                    </button>
                    {showTenantDropdown && (
                        <div className={clsx(
                            'absolute right-0 top-full mt-2 w-44 rounded-xl shadow-lg border z-50 py-1 animate-scale-in',
                            isDark
                                ? 'bg-surface-800 border-surface-600'
                                : 'bg-white border-slate-200'
                        )}>
                            {tenants.map(tenant => (
                                <button
                                    key={tenant}
                                    onClick={() => {
                                        setSelectedTenant(tenant);
                                        setShowTenantDropdown(false);
                                    }}
                                    className={clsx(
                                        'w-full text-left px-4 py-2.5 text-sm transition-colors',
                                        isDark
                                            ? 'hover:bg-surface-700 text-slate-300'
                                            : 'hover:bg-slate-50 text-slate-700',
                                        selectedTenant === tenant && (isDark
                                            ? 'bg-brand-500/10 text-brand-400'
                                            : 'bg-brand-50 text-brand-700')
                                    )}
                                >
                                    {tenant}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* User Avatar */}
                <div className={clsx(
                    'w-10 h-10 rounded-xl flex items-center justify-center font-semibold text-sm',
                    'bg-gradient-to-br from-brand-500 to-brand-700 text-white',
                    'ring-2 ring-brand-500/20'
                )}>
                    {userInitials}
                </div>
            </div>
        </header>
    );
};
