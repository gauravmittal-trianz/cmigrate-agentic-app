import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import {
    LayoutDashboard,
    Search,
    BarChart3,
    Users,
    Play,
    FileText,
    Settings,
    Headphones,
    LogOut,
    type LucideIcon
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useTheme } from '../../contexts/ThemeContext';
import { Badge } from '../ui/Badge';

interface NavItemProps {
    to: string;
    icon: LucideIcon;
    children: React.ReactNode;
    isDark: boolean;
    badge?: {
        text: string;
        variant: 'success' | 'warning' | 'info' | 'danger';
        pulse?: boolean;
    };
}

const NavItem = ({ to, icon: Icon, children, badge, isDark }: NavItemProps) => {
    return (
        <NavLink
            to={to}
            className={({ isActive }) => clsx(
                "relative w-full flex items-center px-4 py-3 text-left transition-all duration-200 group",
                isDark
                    ? "text-slate-400 hover:text-white hover:bg-surface-700/50"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100",
                isActive && (isDark
                    ? "text-white bg-surface-700/50"
                    : "text-brand-700 bg-brand-50")
            )}
        >
            {({ isActive }) => (
                <>
                    {/* Active indicator */}
                    {isActive && (
                        <motion.div
                            layoutId="nav-indicator"
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-brand-400 to-brand-600 rounded-r-full"
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                    )}
                    <Icon className={clsx(
                        "w-5 h-5 mr-3 transition-colors",
                        isActive
                            ? (isDark ? 'text-brand-400' : 'text-brand-600')
                            : 'group-hover:text-brand-400'
                    )} strokeWidth={1.5} />
                    <span className="font-medium">{children}</span>
                    {badge && (
                        <Badge
                            variant={badge.variant}
                            size="sm"
                            dot={badge.pulse}
                            pulse={badge.pulse}
                            className="ml-auto"
                        >
                            {badge.text}
                        </Badge>
                    )}
                </>
            )}
        </NavLink>
    );
};

export const Sidebar = () => {
    const { logout } = useAppStore();
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <nav className={clsx(
            'w-64 border-r flex flex-col h-screen',
            isDark
                ? 'bg-surface-850 border-surface-700/50'
                : 'bg-white border-slate-200'
        )}>
            {/* Header */}
            <div className={clsx(
                'p-5 border-b',
                isDark ? 'border-surface-700/50' : 'border-slate-200'
            )}>
                <h1 className={clsx(
                    'text-xl font-display font-bold tracking-tight',
                    isDark ? 'text-white' : 'text-slate-800'
                )}>
                    Concierto
                </h1>
                <p className={clsx(
                    'text-xs tracking-[0.2em] font-medium mt-0.5',
                    isDark ? 'text-brand-400' : 'text-brand-600'
                )}>
                    MIGRATE
                </p>
            </div>

            {/* Navigation */}
            <div className="flex-1 py-4 overflow-y-auto">
                <NavItem to="/" icon={LayoutDashboard} isDark={isDark}>
                    Dashboard
                </NavItem>

                {/* Cloud Ignite Section */}
                <p className={clsx(
                    'px-4 py-2 mt-5 text-[10px] uppercase tracking-[0.15em] font-semibold',
                    isDark ? 'text-slate-500' : 'text-slate-400'
                )}>
                    Cloud Ignite
                </p>
                <NavItem
                    to="/discovery"
                    icon={Search}
                    isDark={isDark}
                    badge={{ text: 'Active', variant: 'success' }}
                >
                    Discovery
                </NavItem>
                <NavItem
                    to="/assess"
                    icon={BarChart3}
                    isDark={isDark}
                    badge={{ text: '1', variant: 'warning' }}
                >
                    Assess
                </NavItem>
                <NavItem to="/mobilize" icon={Users} isDark={isDark}>
                    Mobilize (Plan)
                </NavItem>

                {/* Cloud Mach Section */}
                <p className={clsx(
                    'px-4 py-2 mt-5 text-[10px] uppercase tracking-[0.15em] font-semibold',
                    isDark ? 'text-slate-500' : 'text-slate-400'
                )}>
                    Cloud Mach
                </p>
                <NavItem
                    to="/execution"
                    icon={Play}
                    isDark={isDark}
                    badge={{ text: 'Live', variant: 'info', pulse: true }}
                >
                    Execute
                </NavItem>

                {/* Platform Section */}
                <p className={clsx(
                    'px-4 py-2 mt-5 text-[10px] uppercase tracking-[0.15em] font-semibold',
                    isDark ? 'text-slate-500' : 'text-slate-400'
                )}>
                    Platform
                </p>
                <NavItem to="/reports" icon={FileText} isDark={isDark}>
                    Reports
                </NavItem>
                <NavItem to="/config" icon={Settings} isDark={isDark}>
                    Configuration Hub
                </NavItem>
            </div>

            {/* Footer */}
            <div className={clsx(
                'p-4 border-t space-y-1',
                isDark ? 'border-surface-700/50' : 'border-slate-200'
            )}>
                <button className={clsx(
                    'flex items-center gap-3 text-sm w-full px-3 py-2.5 rounded-xl transition-all duration-200',
                    isDark
                        ? 'text-slate-400 hover:text-white hover:bg-surface-700/50'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                )}>
                    <Headphones className="w-5 h-5" strokeWidth={1.5} />
                    <span>Concierto Support</span>
                </button>
                <button
                    onClick={() => logout()}
                    className={clsx(
                        'flex items-center gap-3 text-sm w-full px-3 py-2.5 rounded-xl transition-all duration-200',
                        'text-red-400 hover:text-red-300 hover:bg-red-500/10'
                    )}
                >
                    <LogOut className="w-5 h-5" strokeWidth={1.5} />
                    <span>Log Out</span>
                </button>
            </div>
        </nav>
    );
};
