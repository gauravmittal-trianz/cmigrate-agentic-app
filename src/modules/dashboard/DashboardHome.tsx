import { useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import {
    FileText,
    CheckCircle,
    Clock,
    XCircle,
    Play,
    AlertCircle,
    Search,
    Users
} from 'lucide-react';
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid
} from 'recharts';
import { useAppStore } from '../../store/useAppStore';
import { useTheme } from '../../contexts/ThemeContext';
import { StatCard } from '../../components/ui/StatCard';
import { Card, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { PageTransition, StaggerContainer, StaggerItem } from '../../components/ui/PageTransition';

// Chart data
const plansByDepartmentData = [
    { name: 'Finance', value: 35, color: '#06b6d4' },
    { name: 'HR', value: 25, color: '#8b5cf6' },
    { name: 'IT', value: 20, color: '#10b981' },
    { name: 'Marketing', value: 15, color: '#f59e0b' },
    { name: 'Operations', value: 5, color: '#ef4444' },
];

const plansByTenantData = [
    { name: 'US-East', plans: 12 },
    { name: 'US-West', plans: 8 },
    { name: 'EU-Central', plans: 6 },
    { name: 'APAC', plans: 4 },
];

const migrationTrendData = [
    { month: 'Jan', completed: 5, inProgress: 2 },
    { month: 'Feb', completed: 8, inProgress: 3 },
    { month: 'Mar', completed: 12, inProgress: 4 },
    { month: 'Apr', completed: 15, inProgress: 6 },
    { month: 'May', completed: 20, inProgress: 5 },
    { month: 'Jun', completed: 28, inProgress: 8 },
];

const migrationsBySourceData = [
    { name: 'VMware', value: 45, color: '#06b6d4' },
    { name: 'Hyper-V', value: 30, color: '#8b5cf6' },
    { name: 'Physical', value: 25, color: '#10b981' },
];

// Approval item interface
interface ApprovalItem {
    planId: string;
    description: string;
    requestedDate: string;
    requestedBy: string;
    status: 'Pending' | 'Approved' | 'Rejected';
}

// Custom tooltip for charts
const CustomTooltip = ({ active, payload, label, isDark }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className={clsx(
                'px-3 py-2 rounded-lg shadow-lg border',
                isDark
                    ? 'bg-surface-800 border-surface-600 text-white'
                    : 'bg-white border-slate-200 text-slate-800'
            )}>
                <p className="text-sm font-medium">{label}</p>
                {payload.map((entry: any, index: number) => (
                    <p key={index} className="text-xs" style={{ color: entry.color }}>
                        {entry.name}: {entry.value}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export const DashboardHome = () => {
    const { user } = useAppStore();
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [activeTab, setActiveTab] = useState('plan');

    const displayName = user?.name || 'User';

    const planStats = {
        totalPlans: 3,
        approvedPlans: 1,
        pendingApproval: 2,
        rejectedPlans: 0
    };

    const executeStats = {
        approvedMigrations: 1,
        completedMigrations: 0,
        inProgressMigrations: 0,
        failedMigrations: 0
    };

    const approvals: ApprovalItem[] = [];

    const summaryStats = {
        completedMigrations: 0,
        inProgressMigrations: 0,
        pendingApproval: 2
    };

    return (
        <PageTransition className={clsx(
            'flex-1 overflow-y-auto',
            isDark ? 'bg-surface-900' : 'bg-slate-50'
        )}>
            {/* Background gradient mesh */}
            {isDark && (
                <div className="fixed inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
                </div>
            )}

            {/* Welcome Header */}
            <header className={clsx(
                'relative border-b px-6 py-6',
                isDark
                    ? 'bg-surface-850/80 backdrop-blur-sm border-surface-700/50'
                    : 'bg-white border-slate-200'
            )}>
                <div className="flex justify-between items-start">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className={clsx(
                                'text-2xl font-display font-bold flex items-center gap-3',
                                isDark ? 'text-white' : 'text-slate-800'
                            )}
                        >
                            Welcome back, {displayName}
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 }}
                            className={clsx('mt-1', isDark ? 'text-slate-400' : 'text-slate-500')}
                        >
                            Since your last login, there were
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-wrap gap-4 mt-4"
                        >
                            <div className="flex items-center gap-2">
                                <span className={clsx(
                                    'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold',
                                    isDark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
                                )}>
                                    {summaryStats.completedMigrations}
                                </span>
                                <span className={clsx(
                                    'text-sm font-medium',
                                    isDark ? 'text-emerald-400' : 'text-emerald-700'
                                )}>
                                    Completed Migrations
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className={clsx(
                                    'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold',
                                    isDark ? 'bg-brand-500/20 text-brand-400' : 'bg-brand-100 text-brand-700'
                                )}>
                                    {summaryStats.inProgressMigrations}
                                </span>
                                <span className={clsx(
                                    'text-sm font-medium',
                                    isDark ? 'text-brand-400' : 'text-brand-700'
                                )}>
                                    In-Progress Migrations
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className={clsx(
                                    'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold',
                                    isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-100 text-amber-700'
                                )}>
                                    {summaryStats.pendingApproval}
                                </span>
                                <span className={clsx(
                                    'text-sm font-medium',
                                    isDark ? 'text-amber-400' : 'text-amber-700'
                                )}>
                                    Plans Pending Approval
                                </span>
                            </div>
                        </motion.div>
                    </div>
                    <Button
                        variant="secondary"
                        leftIcon={<Users className="w-4 h-4" />}
                        className="border-accent-500/50 text-accent-400 hover:bg-accent-500/10"
                    >
                        Collaborate
                    </Button>
                </div>
            </header>

            {/* Content */}
            <div className="relative p-6">
                {/* Tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className={clsx(
                        'inline-flex rounded-2xl p-1.5 shadow-lg border mb-6',
                        isDark
                            ? 'bg-surface-800/80 border-surface-700/50 backdrop-blur-sm'
                            : 'bg-white border-slate-200'
                    )}
                >
                    {[
                        { id: 'plan', label: 'Plan Migrations' },
                        { id: 'execute', label: 'Execute Migrations' },
                        { id: 'approvals', label: 'My Approvals' }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                'relative px-6 py-2.5 rounded-xl transition-all font-medium text-sm',
                                activeTab === tab.id
                                    ? 'text-white'
                                    : isDark
                                        ? 'text-slate-400 hover:text-white hover:bg-surface-700/50'
                                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                            )}
                        >
                            {activeTab === tab.id && (
                                <motion.div
                                    layoutId="tab-indicator"
                                    className="absolute inset-0 bg-gradient-to-r from-brand-500 to-brand-600 rounded-xl"
                                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                        </button>
                    ))}
                </motion.div>

                {/* Plan Migrations Tab */}
                {activeTab === 'plan' && (
                    <>
                        <h3 className={clsx(
                            'text-lg font-display font-semibold mb-4',
                            isDark ? 'text-white' : 'text-slate-800'
                        )}>
                            Summary View
                        </h3>
                        <StaggerContainer className="grid grid-cols-4 gap-4 mb-6">
                            <StaggerItem>
                                <StatCard
                                    title="Total Plans"
                                    value={planStats.totalPlans}
                                    isDark={isDark}
                                    variant="brand"
                                    icon={<FileText className="w-6 h-6" strokeWidth={1.5} />}
                                />
                            </StaggerItem>
                            <StaggerItem>
                                <StatCard
                                    title="Approved Plans"
                                    value={planStats.approvedPlans}
                                    isDark={isDark}
                                    variant="green"
                                    icon={<CheckCircle className="w-6 h-6" strokeWidth={1.5} />}
                                />
                            </StaggerItem>
                            <StaggerItem>
                                <StatCard
                                    title="Pending Approval"
                                    value={planStats.pendingApproval}
                                    isDark={isDark}
                                    variant="yellow"
                                    icon={<Clock className="w-6 h-6" strokeWidth={1.5} />}
                                />
                            </StaggerItem>
                            <StaggerItem>
                                <StatCard
                                    title="Rejected Plans"
                                    value={planStats.rejectedPlans}
                                    isDark={isDark}
                                    variant="red"
                                    icon={<XCircle className="w-6 h-6" strokeWidth={1.5} />}
                                />
                            </StaggerItem>
                        </StaggerContainer>

                        {/* Charts Row */}
                        <div className="grid grid-cols-2 gap-4">
                            <Card isDark={isDark} hasGradientBorder>
                                <CardHeader title="Plans By Department" isDark={isDark} />
                                <div className="h-64">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={plansByDepartmentData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={90}
                                                paddingAngle={4}
                                                dataKey="value"
                                            >
                                                {plansByDepartmentData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip content={<CustomTooltip isDark={isDark} />} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="flex flex-wrap gap-3 mt-2">
                                    {plansByDepartmentData.map((item) => (
                                        <div key={item.name} className="flex items-center gap-2">
                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{ backgroundColor: item.color }}
                                            />
                                            <span className={clsx(
                                                'text-xs',
                                                isDark ? 'text-slate-400' : 'text-slate-600'
                                            )}>
                                                {item.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                            <Card isDark={isDark} hasGradientBorder>
                                <CardHeader title="Plans By Tenant" isDark={isDark} />
                                <div className="h-64">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={plansByTenantData} layout="vertical">
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                stroke={isDark ? '#1c1c27' : '#e2e8f0'}
                                                horizontal={true}
                                                vertical={false}
                                            />
                                            <XAxis
                                                type="number"
                                                tick={{ fill: isDark ? '#64748b' : '#64748b', fontSize: 12 }}
                                                axisLine={false}
                                                tickLine={false}
                                            />
                                            <YAxis
                                                type="category"
                                                dataKey="name"
                                                tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 12 }}
                                                axisLine={false}
                                                tickLine={false}
                                                width={80}
                                            />
                                            <Tooltip content={<CustomTooltip isDark={isDark} />} />
                                            <Bar
                                                dataKey="plans"
                                                fill="url(#barGradient)"
                                                radius={[0, 6, 6, 0]}
                                                barSize={24}
                                            />
                                            <defs>
                                                <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                                                    <stop offset="0%" stopColor="#0891b2" />
                                                    <stop offset="100%" stopColor="#06b6d4" />
                                                </linearGradient>
                                            </defs>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </Card>
                        </div>
                    </>
                )}

                {/* Execute Migrations Tab */}
                {activeTab === 'execute' && (
                    <>
                        <h3 className={clsx(
                            'text-lg font-display font-semibold mb-4',
                            isDark ? 'text-white' : 'text-slate-800'
                        )}>
                            Summary View
                        </h3>
                        <StaggerContainer className="grid grid-cols-4 gap-4 mb-6">
                            <StaggerItem>
                                <StatCard
                                    title="Approved Migrations"
                                    value={executeStats.approvedMigrations}
                                    isDark={isDark}
                                    variant="blue"
                                    icon={<CheckCircle className="w-6 h-6" strokeWidth={1.5} />}
                                />
                            </StaggerItem>
                            <StaggerItem>
                                <StatCard
                                    title="Completed Migrations"
                                    value={executeStats.completedMigrations}
                                    isDark={isDark}
                                    variant="green"
                                    icon={<FileText className="w-6 h-6" strokeWidth={1.5} />}
                                />
                            </StaggerItem>
                            <StaggerItem>
                                <StatCard
                                    title="In-Progress Migrations"
                                    value={executeStats.inProgressMigrations}
                                    isDark={isDark}
                                    variant="purple"
                                    icon={<Play className="w-6 h-6" strokeWidth={1.5} />}
                                />
                            </StaggerItem>
                            <StaggerItem>
                                <StatCard
                                    title="Failed Migrations"
                                    value={executeStats.failedMigrations}
                                    isDark={isDark}
                                    variant="red"
                                    icon={<AlertCircle className="w-6 h-6" strokeWidth={1.5} />}
                                />
                            </StaggerItem>
                        </StaggerContainer>

                        {/* Charts Row */}
                        <div className="grid grid-cols-3 gap-4">
                            <Card isDark={isDark} hasGradientBorder>
                                <CardHeader title="Migration Trend" isDark={isDark} />
                                <div className="h-56">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={migrationTrendData}>
                                            <defs>
                                                <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                                                </linearGradient>
                                                <linearGradient id="colorInProgress" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                stroke={isDark ? '#1c1c27' : '#e2e8f0'}
                                                vertical={false}
                                            />
                                            <XAxis
                                                dataKey="month"
                                                tick={{ fill: isDark ? '#64748b' : '#64748b', fontSize: 11 }}
                                                axisLine={false}
                                                tickLine={false}
                                            />
                                            <YAxis
                                                tick={{ fill: isDark ? '#64748b' : '#64748b', fontSize: 11 }}
                                                axisLine={false}
                                                tickLine={false}
                                            />
                                            <Tooltip content={<CustomTooltip isDark={isDark} />} />
                                            <Area
                                                type="monotone"
                                                dataKey="completed"
                                                stroke="#06b6d4"
                                                strokeWidth={2}
                                                fillOpacity={1}
                                                fill="url(#colorCompleted)"
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="inProgress"
                                                stroke="#8b5cf6"
                                                strokeWidth={2}
                                                fillOpacity={1}
                                                fill="url(#colorInProgress)"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </Card>
                            <Card isDark={isDark} hasGradientBorder>
                                <CardHeader title="Migrations By Source" isDark={isDark} />
                                <div className="h-56">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={migrationsBySourceData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={50}
                                                outerRadius={75}
                                                paddingAngle={4}
                                                dataKey="value"
                                            >
                                                {migrationsBySourceData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip content={<CustomTooltip isDark={isDark} />} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="flex justify-center gap-4">
                                    {migrationsBySourceData.map((item) => (
                                        <div key={item.name} className="flex items-center gap-2">
                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{ backgroundColor: item.color }}
                                            />
                                            <span className={clsx(
                                                'text-xs',
                                                isDark ? 'text-slate-400' : 'text-slate-600'
                                            )}>
                                                {item.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                            <Card isDark={isDark} hasGradientBorder>
                                <CardHeader title="Success Rate" isDark={isDark} />
                                <div className="h-56 flex flex-col items-center justify-center">
                                    <div className="relative">
                                        <svg className="w-32 h-32 transform -rotate-90">
                                            <circle
                                                cx="64"
                                                cy="64"
                                                r="56"
                                                fill="none"
                                                stroke={isDark ? '#1c1c27' : '#e2e8f0'}
                                                strokeWidth="12"
                                            />
                                            <circle
                                                cx="64"
                                                cy="64"
                                                r="56"
                                                fill="none"
                                                stroke="url(#successGradient)"
                                                strokeWidth="12"
                                                strokeLinecap="round"
                                                strokeDasharray={`${0.95 * 2 * Math.PI * 56} ${2 * Math.PI * 56}`}
                                            />
                                            <defs>
                                                <linearGradient id="successGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                    <stop offset="0%" stopColor="#10b981" />
                                                    <stop offset="100%" stopColor="#06b6d4" />
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className={clsx(
                                                'text-3xl font-display font-bold',
                                                isDark ? 'text-white' : 'text-slate-800'
                                            )}>
                                                95%
                                            </span>
                                        </div>
                                    </div>
                                    <p className={clsx(
                                        'mt-4 text-sm',
                                        isDark ? 'text-slate-400' : 'text-slate-600'
                                    )}>
                                        Overall Success Rate
                                    </p>
                                </div>
                            </Card>
                        </div>
                    </>
                )}

                {/* My Approvals Tab */}
                {activeTab === 'approvals' && (
                    <Card isDark={isDark} padding="none" hasGradientBorder>
                        <div className={clsx(
                            'p-5 border-b flex justify-between items-center',
                            isDark ? 'border-surface-700/50' : 'border-slate-200'
                        )}>
                            <h3 className={clsx(
                                'font-display font-semibold',
                                isDark ? 'text-white' : 'text-slate-800'
                            )}>
                                My Approvals
                            </h3>
                            <div className="relative">
                                <Search className={clsx(
                                    'absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4',
                                    isDark ? 'text-slate-500' : 'text-slate-400'
                                )} />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className={clsx(
                                        'pl-10 pr-4 py-2 rounded-xl outline-none border transition-all',
                                        isDark
                                            ? 'bg-surface-700 border-surface-600 text-white placeholder-slate-500 focus:border-brand-500'
                                            : 'bg-white border-slate-200 text-slate-700 placeholder-slate-400 focus:border-brand-500',
                                        'focus:ring-2 focus:ring-brand-500/20'
                                    )}
                                />
                            </div>
                        </div>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className={clsx(
                                    'border-b',
                                    isDark ? 'text-slate-400 border-surface-700/50' : 'text-slate-500 border-slate-200'
                                )}>
                                    <th className="text-left py-4 px-5 font-medium">Plan ID</th>
                                    <th className="text-left py-4 px-5 font-medium">Description</th>
                                    <th className="text-left py-4 px-5 font-medium">Requested Date</th>
                                    <th className="text-left py-4 px-5 font-medium">Requested By</th>
                                    <th className="text-left py-4 px-5 font-medium">Status</th>
                                    <th className="text-left py-4 px-5 font-medium">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {approvals.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className={clsx(
                                            'py-16 text-center',
                                            isDark ? 'text-slate-500' : 'text-slate-400'
                                        )}>
                                            <div className="flex flex-col items-center gap-3">
                                                <div className={clsx(
                                                    'w-16 h-16 rounded-2xl flex items-center justify-center',
                                                    isDark ? 'bg-surface-700' : 'bg-slate-100'
                                                )}>
                                                    <FileText className="w-8 h-8 text-slate-400" strokeWidth={1.5} />
                                                </div>
                                                <p>No pending approvals</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    approvals.map((approval, idx) => (
                                        <tr key={idx} className={clsx(
                                            'border-b transition-colors',
                                            isDark
                                                ? 'border-surface-700/50 hover:bg-surface-700/30'
                                                : 'border-slate-100 hover:bg-slate-50'
                                        )}>
                                            <td className={clsx(
                                                'py-4 px-5 font-mono',
                                                isDark ? 'text-slate-300' : 'text-slate-700'
                                            )}>
                                                {approval.planId}
                                            </td>
                                            <td className={clsx(
                                                'py-4 px-5',
                                                isDark ? 'text-slate-400' : 'text-slate-600'
                                            )}>
                                                {approval.description}
                                            </td>
                                            <td className={clsx(
                                                'py-4 px-5',
                                                isDark ? 'text-slate-400' : 'text-slate-600'
                                            )}>
                                                {approval.requestedDate}
                                            </td>
                                            <td className={clsx(
                                                'py-4 px-5',
                                                isDark ? 'text-slate-400' : 'text-slate-600'
                                            )}>
                                                {approval.requestedBy}
                                            </td>
                                            <td className="py-4 px-5">
                                                <Badge
                                                    variant={
                                                        approval.status === 'Approved' ? 'success' :
                                                            approval.status === 'Pending' ? 'warning' : 'danger'
                                                    }
                                                >
                                                    {approval.status}
                                                </Badge>
                                            </td>
                                            <td className="py-4 px-5">
                                                <Button variant="ghost" size="sm">
                                                    Review
                                                </Button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </Card>
                )}
            </div>
        </PageTransition>
    );
};
