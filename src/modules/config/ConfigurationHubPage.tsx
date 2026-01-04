import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useTheme } from '../../contexts/ThemeContext';

export const ConfigurationHubPage = () => {
    const { cloudConfigs, addCloudConfig } = useAppStore();
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newConfig, setNewConfig] = useState({ name: '', provider: 'AWS' });

    const handleAdd = () => {
        addCloudConfig(newConfig);
        setIsModalOpen(false);
        setNewConfig({ name: '', provider: 'AWS' });
    };

    const connectors = [
        { id: 'aws-prod', name: 'Production AWS Account', icon: '🟠', status: 'Connected' },
        { id: 'az-legacy', name: 'Legacy Azure Subscription', icon: '🔵', status: 'Error' },
    ];

    const credentials = [
        { name: 'Windows Domain Admin', detail: 'SVC_MIG_* • Last used: 2 mins ago' },
        { name: 'Linux Root Key (SSH)', detail: 'id_rsa_mig* • Last used: 5 hours ago' },
    ];

    const inputClass = `w-full px-3 py-2 border rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${isDark
            ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
            : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
        }`;

    const labelClass = `block text-sm font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`;

    return (
        <div className="flex-1 overflow-y-auto">
            {/* Header */}
            <header className={`${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} border-b px-6 py-4 flex justify-between items-center`}>
                <div>
                    <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Configuration Hub</h2>
                    <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} text-sm`}>Manage cloud credentials, scopes, and integrations</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    + Add Configuration
                </button>
            </header>

            {/* Content */}
            <div className="p-6">
                <div className="grid grid-cols-2 gap-6">
                    {/* Cloud Connectors */}
                    <div className={`${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border border-slate-200'} rounded-xl p-5`}>
                        <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>☁️ Cloud Connectors</h3>
                        <div className="space-y-3">
                            {connectors.map((connector) => (
                                <div
                                    key={connector.id}
                                    className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${isDark ? 'bg-slate-700/30 border-transparent' : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
                                        } ${connector.status === 'Error' ? 'border-red-500/50' : ''
                                        }`}
                                >
                                    <div className="flex items-center">
                                        <span className="text-2xl mr-3">{connector.icon}</span>
                                        <div>
                                            <p className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>{connector.name}</p>
                                            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>ID: {connector.id}</p>
                                        </div>
                                    </div>
                                    <span className={`text-sm font-medium ${connector.status === 'Connected'
                                            ? (isDark ? 'text-green-400' : 'text-green-600')
                                            : (isDark ? 'text-red-400' : 'text-red-600')
                                        }`}>
                                        {connector.status === 'Connected' ? '✓ Connected' : '✗ Error'}
                                    </span>
                                </div>
                            ))}
                            {cloudConfigs.map((config) => (
                                <div
                                    key={config.id}
                                    className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${isDark ? 'bg-slate-700/30 border-transparent' : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
                                        }`}
                                >
                                    <div className="flex items-center">
                                        <span className="text-2xl mr-3">☁️</span>
                                        <div>
                                            <p className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>{config.name}</p>
                                            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{config.provider} • {config.id}</p>
                                        </div>
                                    </div>
                                    <span className={`text-sm font-medium ${config.status === 'Active'
                                            ? (isDark ? 'text-green-400' : 'text-green-600')
                                            : (isDark ? 'text-red-400' : 'text-red-600')
                                        }`}>
                                        {config.status === 'Active' ? '✓ Connected' : '✗ Error'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Discovery Credentials */}
                    <div className={`${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border border-slate-200'} rounded-xl p-5`}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>🔐 Discovery Credentials</h3>
                            <button className="text-blue-500 text-sm hover:text-blue-600 transition-colors font-medium">
                                Manage Vault
                            </button>
                        </div>
                        <div className="space-y-3">
                            {credentials.map((cred, idx) => (
                                <div key={idx} className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${isDark ? 'bg-slate-700/30 border-transparent' : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
                                    }`}>
                                    <div>
                                        <p className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>{cred.name}</p>
                                        <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{cred.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm p-4">
                    <div className={`rounded-2xl p-6 w-full max-w-md border shadow-2xl transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                        }`}>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Add Cloud Account</h3>
                            <button onClick={() => setIsModalOpen(false)} className={`text-2xl ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-600'}`}>
                                ✕
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className={labelClass}>Provider</label>
                                <select
                                    className={inputClass}
                                    value={newConfig.provider}
                                    onChange={e => setNewConfig({ ...newConfig, provider: e.target.value })}
                                >
                                    <option value="AWS">AWS</option>
                                    <option value="Azure">Azure</option>
                                    <option value="GCP">GCP</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Account Name</label>
                                <input
                                    className={inputClass}
                                    placeholder="e.g. Staging Environment"
                                    value={newConfig.name}
                                    onChange={e => setNewConfig({ ...newConfig, name: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 mt-8">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${isDark ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-500 hover:bg-slate-100'
                                    }`}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAdd}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md shadow-blue-500/20"
                            >
                                Connect Account
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
