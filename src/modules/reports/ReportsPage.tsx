import { useTheme } from '../../contexts/ThemeContext';

export const ReportsPage = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const reportTypes = [
        { icon: '📊', title: 'Executive Summary', description: 'Overall migration progress and KPIs' },
        { icon: '📋', title: 'Assessment Report', description: 'Detailed readiness analysis' },
        { icon: '📈', title: 'Execution Run Report', description: 'Migration execution history' },
    ];

    const recentReports = [
        { name: 'Finance_Core_Assessment_v2', type: 'Assessment', date: 'Jan 28, 2026' },
        { name: 'Wave1_Execution_Summary', type: 'Execution', date: 'Jan 27, 2026' },
        { name: 'Q1_Migration_Progress', type: 'Executive', date: 'Jan 25, 2026' },
    ];

    return (
        <div className="flex-1 overflow-y-auto">
            {/* Header */}
            <header className={`${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} border-b px-6 py-4 flex justify-between items-center`}>
                <div>
                    <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Reports</h2>
                    <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} text-sm`}>Migration and assessment reports</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    📥 Export All
                </button>
            </header>

            {/* Content */}
            <div className="p-6">
                {/* Report Types */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    {reportTypes.map((report, idx) => (
                        <div
                            key={idx}
                            className={`rounded-xl p-5 border transition-all duration-200 cursor-pointer ${isDark
                                    ? 'bg-slate-800/50 border-slate-700 hover:bg-slate-800'
                                    : 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-md'
                                }`}
                        >
                            <div className="text-3xl mb-3">{report.icon}</div>
                            <h4 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{report.title}</h4>
                            <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} text-sm mt-1`}>{report.description}</p>
                        </div>
                    ))}
                </div>

                {/* Recent Reports Table */}
                <div className={`rounded-xl p-5 border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Recent Reports</h3>
                    <table className="w-full text-sm">
                        <thead>
                            <tr className={`border-b ${isDark ? 'text-slate-400 border-slate-700' : 'text-slate-500 border-slate-200'}`}>
                                <th className="text-left py-2 font-medium">Report Name</th>
                                <th className="text-left py-2 font-medium">Type</th>
                                <th className="text-left py-2 font-medium">Generated</th>
                                <th className="text-right py-2 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentReports.map((report, idx) => (
                                <tr key={idx} className={`border-b ${isDark ? 'border-slate-700/50 hover:bg-slate-700/20' : 'border-slate-100 hover:bg-slate-50'}`}>
                                    <td className={`py-3 ${isDark ? 'text-slate-300' : 'text-slate-900 font-medium'}`}>{report.name}</td>
                                    <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{report.type}</td>
                                    <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{report.date}</td>
                                    <td className="py-3 text-right">
                                        <button className="text-blue-500 hover:text-blue-600 transition-colors font-medium">
                                            Download
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
