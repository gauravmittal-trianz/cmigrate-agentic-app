import { Outlet } from 'react-router-dom';
import clsx from 'clsx';
import { Sidebar } from '../components/layout/Sidebar';
import { AgentSidebar } from '../components/layout/AgentSidebar';
import { GlobalHeader } from '../components/layout/GlobalHeader';
import { useTheme } from '../contexts/ThemeContext';
import { AgentProvider } from '../contexts/AgentContext';

export const DashboardLayout = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <AgentProvider>
            <div className={clsx(
                'flex h-screen overflow-hidden font-sans',
                isDark
                    ? 'bg-surface-900 text-white'
                    : 'bg-slate-50 text-slate-900'
            )}>
                <Sidebar />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <GlobalHeader />
                    <main className="flex-1 flex flex-col overflow-hidden">
                        <Outlet />
                    </main>
                </div>
                <AgentSidebar />
            </div>
        </AgentProvider>
    );
};
