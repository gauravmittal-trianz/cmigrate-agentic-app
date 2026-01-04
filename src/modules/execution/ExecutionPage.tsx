import { useTheme } from '../../contexts/ThemeContext';

export const ExecutionPage = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const steps = [
        { title: 'Replication Init', status: 'done', time: '10:00 AM' },
        { title: 'Data Sync (Initial)', status: 'done', time: '10:15 AM' },
        { title: 'Delta Sync (Continuous)', status: 'active', time: 'Now', detail: 'RPO: 15s • Lag: 0s' },
        { title: 'Test Migration', status: 'pending', action: 'Launch Test' },
        { title: 'Cutover', status: 'pending', action: 'Initiate' },
    ];

    const logs = [
        { time: '10:00:01', level: 'INFO', message: 'Initializing Replication Agent v4.2' },
        { time: '10:00:05', level: 'INFO', message: 'Connected to Target AWS Region us-east-1' },
        { time: '10:15:22', level: 'SUCCESS', message: 'Snapshot snap-0x8291 created' },
        { time: '10:22:01', level: 'INFO', message: 'Bandwidth optimized. Current: 450MB/s' },
        { time: '10:22:45', level: 'WARN', message: 'Higher latency detected on srv-fin-02 (120ms)' },
        { time: '10:23:12', level: 'INFO', message: 'Delta sync active. RPO target achieved.' },
    ];

    const getLogColor = (level: string) => {
        switch (level) {
            case 'SUCCESS': return isDark ? 'text-green-400' : 'text-green-600';
            case 'WARN': return isDark ? 'text-yellow-400' : 'text-amber-600';
            default: return isDark ? 'text-slate-500' : 'text-slate-500';
        }
    };

    return (
        <div className="flex-1 overflow-y-auto">
            {/* Header */}
            <header className={`${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} border-b px-6 py-4 flex justify-between items-center`}>
                <div>
                    <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Execution Commander</h2>
                    <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} text-sm`}>Live migration orchestration and telemetry</p>
                </div>
                <div className="flex space-x-2">
                    <button className="px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition-colors">
                        Abort All
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        ▶ Execute Wave 1
                    </button>
                </div>
            </header>

            {/* Content */}
            <div className="p-6">
                <div className="grid grid-cols-2 gap-6">
                    {/* Left: Move Group Progress */}
                    <div className={`${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border border-slate-200'} rounded-xl p-5`}>
                        <div className="flex justify-between items-center mb-4">
                            <div>
                                <h4 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Move Group: Finance Core</h4>
                                <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} text-sm`}>MG-FIN-01 • AWS us-east-1</p>
                            </div>
                            <div className="text-right">
                                <span className="text-blue-500 font-bold">MIGRATING</span>
                                <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>45%</p>
                            </div>
                        </div>

                        {/* Steps */}
                        <div className="space-y-4">
                            {steps.map((step, idx) => (
                                <div key={idx} className="flex items-center">
                                    <span className={`w-3 h-3 rounded-full mr-3 ${step.status === 'done' ? 'bg-green-500' :
                                            step.status === 'active' ? 'bg-blue-500 pulse' :
                                                isDark ? 'bg-slate-600' : 'bg-slate-300'
                                        }`}></span>
                                    <div className="flex-1">
                                        <p className={`text-sm ${step.status === 'pending'
                                                ? (isDark ? 'text-slate-400' : 'text-slate-400')
                                                : (isDark ? 'text-white' : 'text-slate-900 font-medium')
                                            }`}>
                                            {step.title}
                                        </p>
                                        {step.detail && (
                                            <p className={`${isDark ? 'text-green-400' : 'text-green-600'} text-xs`}>{step.detail}</p>
                                        )}
                                        {step.time && step.status !== 'pending' && (
                                            <p className={`${isDark ? 'text-slate-500' : 'text-slate-400'} text-xs`}>{step.time}</p>
                                        )}
                                    </div>
                                    {step.status === 'done' && (
                                        <span className="text-green-500">✓</span>
                                    )}
                                    {step.status === 'active' && (
                                        <span className="text-blue-500">●</span>
                                    )}
                                    {step.action && step.status === 'pending' && idx === 3 && (
                                        <button className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors">
                                            {step.action}
                                        </button>
                                    )}
                                    {step.action && step.status === 'pending' && idx === 4 && (
                                        <button disabled className={`px-3 py-1 rounded text-xs cursor-not-allowed ${isDark ? 'bg-slate-700 text-slate-500' : 'bg-slate-100 text-slate-400'
                                            }`}>
                                            {step.action}
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Terminal Log */}
                    <div className={`${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-slate-900 border border-slate-800'} rounded-xl p-4 font-mono text-xs shadow-2xl`}>
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-slate-400">mgn-agent-log</span>
                            <div className="flex space-x-1">
                                <span className="w-3 h-3 bg-red-500/80 rounded-full"></span>
                                <span className="w-3 h-3 bg-yellow-500/80 rounded-full"></span>
                                <span className="w-3 h-3 bg-green-500/80 rounded-full"></span>
                            </div>
                        </div>
                        <div className="space-y-1 text-slate-300 h-64 overflow-y-auto custom-scrollbar">
                            {logs.map((log, idx) => (
                                <p key={idx}>
                                    <span className="text-slate-500">[{log.time}]</span> <span className={getLogColor(log.level)}>{log.level}:</span> {log.message}
                                </p>
                            ))}
                            <p className="text-green-400/80 animate-pulse">&gt; Agent ready for next command...</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
