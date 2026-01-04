import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useTheme } from '../../contexts/ThemeContext';

const StatCard = ({ value, label, icon, color }: { value: string | number; label: string; icon?: string; color?: string }) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <div className={`rounded-xl p-4 flex items-center justify-between ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border border-slate-200'
            }`}>
            <div>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</p>
                <p className={`text-3xl font-bold ${color || (isDark ? 'text-white' : 'text-slate-900')}`}>{value}</p>
            </div>
            {icon && <span className="text-3xl opacity-50 text-slate-400">{icon}</span>}
        </div>
    );
};

// Scope data for lookup
const AVAILABLE_SCOPES = [
    { name: 'gsfs', sourceEnv: 'ON PREM', description: '', method: 'ipaddress' },
    { name: 'Host_validation_1window', sourceEnv: 'ON PREM', description: '', method: 'ipaddress' },
    { name: 'SujataAmp', sourceEnv: 'AWS', description: '', method: 'ipaddress' },
    { name: 'Host_validation_file', sourceEnv: 'ON PREM', description: 'file based', method: 'file' },
    { name: 'File_scope', sourceEnv: 'ON PREM', description: '', method: 'file' },
    { name: 'Sushtest', sourceEnv: 'AWS', description: 'dsferyh', method: 'file' },
    { name: 'test_file', sourceEnv: 'ON PREM', description: '', method: 'file' },
    { name: 'Test_123', sourceEnv: 'ON PREM', description: '', method: 'ipaddress' },
    { name: 'Finance_DC', sourceEnv: 'ON PREM', description: 'Finance datacenter scope', method: 'ipaddress' },
    { name: 'AWS_Production', sourceEnv: 'AWS', description: 'Production AWS environment', method: 'cloud' },
];

// Scope Lookup Modal Component
const ScopeLookupModal = ({
    isOpen,
    onClose,
    onSelect
}: {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (scope: typeof AVAILABLE_SCOPES[0]) => void;
}) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedScope, setSelectedScope] = useState<string | null>(null);

    if (!isOpen) return null;

    const filteredScopes = AVAILABLE_SCOPES.filter(scope =>
        scope.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scope.sourceEnv.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelect = () => {
        const scope = AVAILABLE_SCOPES.find(s => s.name === selectedScope);
        if (scope) {
            onSelect(scope);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm p-4">
            <div className={`rounded-2xl w-full max-w-3xl flex flex-col max-h-[90vh] shadow-2xl ${isDark ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'
                }`}>
                <div className={`px-6 py-4 flex justify-between items-center border-b ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
                    <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Scope Lookup</h3>
                    <button onClick={onClose} className={`text-2xl ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-600'}`}>
                        ✕
                    </button>
                </div>

                <div className="p-6">
                    <div className="mb-4">
                        <div className="relative">
                            <span className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>🔍</span>
                            <input
                                type="text"
                                placeholder="Search"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className={`w-64 pl-10 pr-4 py-2 border rounded-lg ${isDark
                                    ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                                    }`}
                            />
                        </div>
                    </div>

                    <div className={`rounded-lg overflow-hidden max-h-96 overflow-y-auto border ${isDark ? 'bg-slate-800/30 border-transparent' : 'bg-white border-slate-200'}`}>
                        <table className="w-full text-sm">
                            <thead className={`sticky top-0 ${isDark ? 'bg-slate-800' : 'bg-slate-50'}`}>
                                <tr className={`border-b ${isDark ? 'text-slate-400 border-slate-700' : 'text-slate-600 border-slate-200'}`}>
                                    <th className="text-left py-3 px-4 w-8"></th>
                                    <th className="text-left py-3 px-4 font-semibold">Scope Name</th>
                                    <th className="text-left py-3 px-4 font-semibold">Source Environment</th>
                                    <th className="text-left py-3 px-4 font-semibold">Description</th>
                                    <th className="text-left py-3 px-4 font-semibold">Discovery Method</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredScopes.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className={`py-8 text-center ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                                            No scopes found
                                        </td>
                                    </tr>
                                ) : (
                                    filteredScopes.map((scope) => (
                                        <tr
                                            key={scope.name}
                                            onClick={() => setSelectedScope(scope.name)}
                                            className={`border-b cursor-pointer transition-colors ${isDark
                                                ? `border-slate-700/50 hover:bg-slate-700/30 ${selectedScope === scope.name ? 'bg-blue-600/20' : ''}`
                                                : `border-slate-100 hover:bg-slate-50 ${selectedScope === scope.name ? 'bg-blue-50' : ''}`
                                                }`}
                                        >
                                            <td className="py-3 px-4">
                                                <input
                                                    type="radio"
                                                    name="scope"
                                                    checked={selectedScope === scope.name}
                                                    onChange={() => setSelectedScope(scope.name)}
                                                    className="text-blue-500"
                                                />
                                            </td>
                                            <td className={`py-3 px-4 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{scope.name}</td>
                                            <td className={`py-3 px-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{scope.sourceEnv}</td>
                                            <td className={`py-3 px-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{scope.description || '-'}</td>
                                            <td className={`py-3 px-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{scope.method}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className={`px-6 py-4 flex justify-end gap-3 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
                    <button
                        onClick={onClose}
                        className={`px-4 py-2 rounded-lg transition-colors ${isDark ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'}`}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSelect}
                        disabled={!selectedScope}
                        className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-orange-500/20"
                    >
                        Select Scope
                    </button>
                </div>
            </div>
        </div>
    );
};

// Create Discovery Modal Component
// Create Discovery Modal Component
const CreateDiscoveryModal = ({
    isOpen,
    onClose,
    onSave
}: {
    isOpen: boolean;
    onClose: () => void;
    onSave: (discovery: DiscoveryFormData) => void;
}) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [showScopeLookup, setShowScopeLookup] = useState(false);
    const [formData, setFormData] = useState<DiscoveryFormData>({
        discoveryName: '',
        scopeName: '',
        location: '',
        dataCenter: '',
        sourceEnvironment: '',
        targetEnvironment: '',
        tenantScope: 'Migrate',
        discoveryMethod: '',
        deploymentModel: 'Local',
        skipL1Scan: 'No',
        wmiEnabled: false,
        // Additional Details
        executionEngineType: '',
        discoveryRawLogsVerboseLevel: '',
        discoveryLogLevel: '',
        numberOfDiscoveryThreads: 4,
        // Profile Details
        selectComponents: {
            ipAddresses: true,
        },
        hostDeepDiscovery: {
            operatingSystem: true,
            databases: [],
            appServers: [],
            webServers: [],
        },
    });

    if (!isOpen) return null;

    const handleScopeSelect = (scope: typeof AVAILABLE_SCOPES[0]) => {
        setFormData({
            ...formData,
            scopeName: scope.name,
            sourceEnvironment: scope.sourceEnv,
            discoveryMethod: scope.method === 'ipaddress' ? 'IP Addresses' : scope.method === 'file' ? 'File Based' : 'Cloud Discovery',
            discoveryName: `DIS_${scope.name}_${new Date().toLocaleDateString().replace(/\//g, '_')}`,
        });
    };

    const handleInputChange = (field: string, value: string | boolean | number) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleDatabaseToggle = (db: string) => {
        const databases = formData.hostDeepDiscovery.databases.includes(db)
            ? formData.hostDeepDiscovery.databases.filter(d => d !== db)
            : [...formData.hostDeepDiscovery.databases, db];
        setFormData({
            ...formData,
            hostDeepDiscovery: { ...formData.hostDeepDiscovery, databases },
        });
    };

    const handleAppServerToggle = (server: string) => {
        const appServers = formData.hostDeepDiscovery.appServers.includes(server)
            ? formData.hostDeepDiscovery.appServers.filter(s => s !== server)
            : [...formData.hostDeepDiscovery.appServers, server];
        setFormData({
            ...formData,
            hostDeepDiscovery: { ...formData.hostDeepDiscovery, appServers },
        });
    };

    const handleWebServerToggle = (server: string) => {
        const webServers = formData.hostDeepDiscovery.webServers.includes(server)
            ? formData.hostDeepDiscovery.webServers.filter(s => s !== server)
            : [...formData.hostDeepDiscovery.webServers, server];
        setFormData({
            ...formData,
            hostDeepDiscovery: { ...formData.hostDeepDiscovery, webServers },
        });
    };

    const handleSave = () => {
        onSave(formData);
        onClose();
    };

    const inputClass = `w-full px-3 py-2 border rounded-lg ${isDark
        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
        }`;

    const readOnlyInputClass = `w-full px-3 py-2 border rounded-lg ${isDark
        ? 'bg-slate-800/50 border-slate-700 text-slate-300'
        : 'bg-slate-50 border-slate-200 text-slate-600'
        }`;

    const labelClass = `block text-sm mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`;

    return (
        <>
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-40 backdrop-blur-sm p-4">
                <div className={`rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col border shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                    }`}>
                    {/* Header */}
                    <div className={`px-6 py-4 flex justify-between items-center border-b ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
                        <div>
                            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Cloud Ignite / Create Discovery</p>
                            <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Create Discovery</h3>
                        </div>
                        <button onClick={onClose} className={`text-2xl ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-600'}`}>
                            ✕
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {/* Scope Details Section */}
                        <div className={`rounded-xl overflow-hidden border ${isDark ? 'bg-slate-800/30 border-transparent' : 'bg-white border-slate-200'}`}>
                            <div className={`px-5 py-3 flex items-center gap-2 border-b ${isDark ? 'bg-slate-700/50 border-transparent' : 'bg-slate-50 border-slate-200'
                                }`}>
                                <span className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-xs text-white">⚙</span>
                                <h4 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Scope Details</h4>
                            </div>
                            <div className="p-5">
                                <button
                                    onClick={() => setShowScopeLookup(true)}
                                    className={`px-4 py-2 rounded-lg transition-colors mb-4 flex items-center gap-2 ${isDark
                                        ? 'bg-slate-700 text-white hover:bg-slate-600'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                        }`}
                                >
                                    🔍 Search Scope
                                </button>

                                <div className="grid grid-cols-4 gap-4">
                                    <div>
                                        <label className={labelClass}>
                                            Discovery Name<span className="text-red-400">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.discoveryName}
                                            onChange={(e) => handleInputChange('discoveryName', e.target.value)}
                                            placeholder="Please Enter.."
                                            className={inputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Scope Name</label>
                                        <input
                                            type="text"
                                            value={formData.scopeName}
                                            readOnly
                                            placeholder="Please Select Scope"
                                            className={readOnlyInputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Location</label>
                                        <input
                                            type="text"
                                            value={formData.location}
                                            onChange={(e) => handleInputChange('location', e.target.value)}
                                            placeholder="Please Enter.."
                                            className={inputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Data Center</label>
                                        <input
                                            type="text"
                                            value={formData.dataCenter}
                                            onChange={(e) => handleInputChange('dataCenter', e.target.value)}
                                            placeholder="Please Enter.."
                                            className={inputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Source Environment</label>
                                        <input
                                            type="text"
                                            value={formData.sourceEnvironment}
                                            readOnly
                                            placeholder="Please Enter.."
                                            className={readOnlyInputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Target Environment</label>
                                        <select
                                            value={formData.targetEnvironment}
                                            onChange={(e) => handleInputChange('targetEnvironment', e.target.value)}
                                            className={inputClass}
                                        >
                                            <option value="">Please Select..</option>
                                            <option value="AWS">AWS</option>
                                            <option value="Azure">Azure</option>
                                            <option value="GCP">GCP</option>
                                            <option value="ON PREM">On-Premises</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Tenant Scope</label>
                                        <input
                                            type="text"
                                            value={formData.tenantScope}
                                            readOnly
                                            className={readOnlyInputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Discovery Method</label>
                                        <input
                                            type="text"
                                            value={formData.discoveryMethod}
                                            readOnly
                                            placeholder="Please Enter.."
                                            className={readOnlyInputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Deployment Model</label>
                                        <select
                                            value={formData.deploymentModel}
                                            onChange={(e) => handleInputChange('deploymentModel', e.target.value)}
                                            className={inputClass}
                                        >
                                            <option value="Local">Local</option>
                                            <option value="Remote">Remote</option>
                                            <option value="Hybrid">Hybrid</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>
                                            Skip L1 Scan<span className="text-red-400">*</span>
                                        </label>
                                        <select
                                            value={formData.skipL1Scan}
                                            onChange={(e) => handleInputChange('skipL1Scan', e.target.value)}
                                            className={inputClass}
                                        >
                                            <option value="No">No</option>
                                            <option value="Yes">Yes</option>
                                        </select>
                                    </div>
                                    <div className="flex items-end pb-2">
                                        <label className={`flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                            <input
                                                type="checkbox"
                                                checked={formData.wmiEnabled}
                                                onChange={(e) => handleInputChange('wmiEnabled', e.target.checked)}
                                                className="rounded border-slate-600"
                                            />
                                            WMI Enabled
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Additional Details Section */}
                        <div className={`rounded-xl overflow-hidden border ${isDark ? 'bg-slate-800/30 border-transparent' : 'bg-white border-slate-200'}`}>
                            <div className={`px-5 py-3 border-b ${isDark ? 'bg-slate-700/50 border-transparent' : 'bg-slate-50 border-slate-200'
                                }`}>
                                <h4 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Additional Details</h4>
                            </div>
                            <div className="p-5">
                                <div className="grid grid-cols-4 gap-4">
                                    <div>
                                        <label className={labelClass}>
                                            Execution Engine Type<span className="text-red-400">*</span>
                                        </label>
                                        <select
                                            value={formData.executionEngineType}
                                            onChange={(e) => handleInputChange('executionEngineType', e.target.value)}
                                            className={inputClass}
                                        >
                                            <option value="">Select..</option>
                                            <option value="Local">Local</option>
                                            <option value="Remote">Remote</option>
                                            <option value="Cloud">Cloud</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>
                                            Discovery Raw Logs Verbose Level<span className="text-red-400">*</span>
                                        </label>
                                        <select
                                            value={formData.discoveryRawLogsVerboseLevel}
                                            onChange={(e) => handleInputChange('discoveryRawLogsVerboseLevel', e.target.value)}
                                            className={inputClass}
                                        >
                                            <option value="">Select..</option>
                                            <option value="Debug">Debug</option>
                                            <option value="Info">Info</option>
                                            <option value="Warning">Warning</option>
                                            <option value="Error">Error</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>
                                            Discovery Log Level<span className="text-red-400">*</span>
                                        </label>
                                        <select
                                            value={formData.discoveryLogLevel}
                                            onChange={(e) => handleInputChange('discoveryLogLevel', e.target.value)}
                                            className={inputClass}
                                        >
                                            <option value="">Select..</option>
                                            <option value="Debug">Debug</option>
                                            <option value="Info">Info</option>
                                            <option value="Warning">Warning</option>
                                            <option value="Error">Error</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Number of Discovery Threads</label>
                                        <input
                                            type="number"
                                            min={1}
                                            max={16}
                                            value={formData.numberOfDiscoveryThreads}
                                            onChange={(e) => handleInputChange('numberOfDiscoveryThreads', parseInt(e.target.value))}
                                            className={inputClass}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Profile Details Section */}
                        <div className={`rounded-xl overflow-hidden border ${isDark ? 'bg-slate-800/30 border-transparent' : 'bg-white border-slate-200'}`}>
                            <div className={`px-5 py-3 flex items-center gap-2 border-b ${isDark ? 'bg-slate-700/50 border-transparent' : 'bg-slate-50 border-slate-200'
                                }`}>
                                <span className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-xs text-white">⚙</span>
                                <h4 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Profile Details</h4>
                            </div>
                            <div className="p-5 space-y-6">
                                {/* Select Components */}
                                <div>
                                    <p className={`${isDark ? 'text-slate-300' : 'text-slate-700'} font-medium mb-3`}>Select Components</p>
                                    <label className={`flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                                        <input
                                            type="checkbox"
                                            checked={formData.selectComponents.ipAddresses}
                                            onChange={(e) => setFormData({
                                                ...formData,
                                                selectComponents: { ...formData.selectComponents, ipAddresses: e.target.checked }
                                            })}
                                            className="rounded border-slate-600 text-blue-500"
                                        />
                                        IP Addresses
                                    </label>
                                </div>

                                {/* Host Deep Discovery */}
                                <div>
                                    <p className={`${isDark ? 'text-slate-300' : 'text-slate-700'} font-medium mb-3`}>Host Deep Discovery</p>

                                    <label className={`flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'} mb-4`}>
                                        <input
                                            type="checkbox"
                                            checked={formData.hostDeepDiscovery.operatingSystem}
                                            onChange={(e) => setFormData({
                                                ...formData,
                                                hostDeepDiscovery: { ...formData.hostDeepDiscovery, operatingSystem: e.target.checked }
                                            })}
                                            className="rounded border-slate-600 text-blue-500"
                                        />
                                        Operating System
                                    </label>

                                    {/* Database Options */}
                                    <div className="mb-4">
                                        <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} text-sm mb-2`}>Database -</p>
                                        <div className="flex flex-wrap gap-4">
                                            {['My SQL', 'MS SQL', 'Oracle', 'PostgreSQL'].map((db) => (
                                                <label key={db} className={`flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                                                    <input
                                                        type="checkbox"
                                                        checked={formData.hostDeepDiscovery.databases.includes(db)}
                                                        onChange={() => handleDatabaseToggle(db)}
                                                        className="rounded border-slate-600"
                                                    />
                                                    {db}
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* App Server Options */}
                                    <div className="mb-4">
                                        <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} text-sm mb-2`}>App Server -</p>
                                        <div className="flex flex-wrap gap-4">
                                            {['Web Sphere', 'Web Logic', 'Tomcat'].map((server) => (
                                                <label key={server} className={`flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                                                    <input
                                                        type="checkbox"
                                                        checked={formData.hostDeepDiscovery.appServers.includes(server)}
                                                        onChange={() => handleAppServerToggle(server)}
                                                        className="rounded border-slate-600"
                                                    />
                                                    {server}
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Web Server Options */}
                                    <div>
                                        <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} text-sm mb-2`}>Web Server -</p>
                                        <div className="flex flex-wrap gap-4">
                                            {['Nginx', 'Apache'].map((server) => (
                                                <label key={server} className={`flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                                                    <input
                                                        type="checkbox"
                                                        checked={formData.hostDeepDiscovery.webServers.includes(server)}
                                                        onChange={() => handleWebServerToggle(server)}
                                                        className="rounded border-slate-600"
                                                    />
                                                    {server}
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className={`px-6 py-4 flex justify-end gap-3 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-orange-400 border border-orange-400 rounded-lg hover:bg-orange-400/10 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={!formData.discoveryName || !formData.scopeName}
                            className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            💾 Save
                        </button>
                    </div>
                </div>
            </div>

            <ScopeLookupModal
                isOpen={showScopeLookup}
                onClose={() => setShowScopeLookup(false)}
                onSelect={handleScopeSelect}
            />
        </>
    );
};

// Types
interface DiscoveryFormData {
    discoveryName: string;
    scopeName: string;
    location: string;
    dataCenter: string;
    sourceEnvironment: string;
    targetEnvironment: string;
    tenantScope: string;
    discoveryMethod: string;
    deploymentModel: string;
    skipL1Scan: string;
    wmiEnabled: boolean;
    executionEngineType: string;
    discoveryRawLogsVerboseLevel: string;
    discoveryLogLevel: string;
    numberOfDiscoveryThreads: number;
    selectComponents: {
        ipAddresses: boolean;
    };
    hostDeepDiscovery: {
        operatingSystem: boolean;
        databases: string[];
        appServers: string[];
        webServers: string[];
    };
}

interface DiscoveryItem {
    id: string;
    name: string;
    method: string;
    scopeName: string;
    status: 'Active' | 'Draft' | 'Completed' | 'Failed';
    createdOn: string;
    createdBy: string;
}

// Main Discovery Page Component
export const DiscoveryPage = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const { isDiscovering, startDiscovery } = useAppStore();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [discoveries, setDiscoveries] = useState<DiscoveryItem[]>([
        { id: '1', name: 'DIS_SujataAmp_30_12_14_59', method: 'host_addresses', scopeName: 'SujataAmp', status: 'Active', createdOn: 'Jan 2, 2026', createdBy: 'anusua' },
        { id: '2', name: 'DIS_Finance_Core', method: 'host_addresses', scopeName: 'Finance_DC', status: 'Active', createdOn: 'Jan 1, 2026', createdBy: 'admin' },
        { id: '3', name: 'DIS_HR_Systems', method: 'file', scopeName: 'File_scope', status: 'Active', createdOn: 'Dec 30, 2025', createdBy: 'admin' },
        { id: '4', name: 'DIS_Marketing', method: 'cloud', scopeName: 'AWS_Production', status: 'Draft', createdOn: 'Dec 28, 2025', createdBy: 'admin' },
    ]);

    const handleSaveDiscovery = (formData: DiscoveryFormData) => {
        const newDiscovery: DiscoveryItem = {
            id: Date.now().toString(),
            name: formData.discoveryName,
            method: formData.discoveryMethod.toLowerCase().replace(' ', '_'),
            scopeName: formData.scopeName,
            status: 'Draft',
            createdOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            createdBy: 'current_user',
        };
        setDiscoveries([newDiscovery, ...discoveries]);
    };

    const activeCount = discoveries.filter(d => d.status === 'Active').length;
    const draftCount = discoveries.filter(d => d.status === 'Draft').length;

    const getStatusBadge = (status: string) => {
        const styles: Record<string, string> = {
            Active: 'bg-green-500/20 text-green-500',
            Draft: 'bg-yellow-500/20 text-yellow-500',
            Completed: 'bg-blue-500/20 text-blue-500',
            Failed: 'bg-red-500/20 text-red-500',
        };
        return styles[status] || 'bg-slate-500/20 text-slate-400';
    };

    return (
        <div className={`flex-1 overflow-y-auto ${isDark ? '' : 'bg-slate-50'}`}>
            {/* Header */}
            <header className={`px-6 py-4 border-b ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Cloud Ignite</h2>
                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Agent-driven infrastructure discovery</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors flex items-center gap-2">
                            👥 Collaborate
                        </button>
                        <button className="px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors flex items-center gap-2">
                            📋 Audit Logs
                        </button>
                    </div>
                </div>

                {/* Quick Action Cards */}
                <div className="grid grid-cols-3 gap-4">
                    <div className={`rounded-xl p-5 border-t-4 border-blue-500 ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border-x border-b border-slate-200'}`}>
                        <h3 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Discover</h3>
                        <p className={`text-sm mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>In few clicks create and Launch discovery using the self service wizard</p>
                        <div className={`w-16 h-16 mx-auto mb-2 rounded-full border-2 flex items-center justify-center ${isDark ? 'border-orange-400 text-white' : 'border-orange-500 text-slate-700'}`}>
                            <span className="text-2xl">🔍</span>
                        </div>
                    </div>
                    <div className={`rounded-xl p-5 border-t-4 border-blue-500 ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border-x border-b border-slate-200'}`}>
                        <h3 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Assess</h3>
                        <p className={`text-sm mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>In few clicks create and review assessments using the self service wizard</p>
                        <div className={`w-16 h-16 mx-auto mb-2 rounded-full border-2 flex items-center justify-center ${isDark ? 'border-slate-600 text-white' : 'border-slate-300 text-slate-700'}`}>
                            <span className="text-2xl">📋</span>
                        </div>
                    </div>
                    <div className={`rounded-xl p-5 border-t-4 border-blue-500 ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border-x border-b border-slate-200'}`}>
                        <h3 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Mobilize</h3>
                        <p className={`text-sm mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>In few clicks create and review assessments using the self service wizard</p>
                        <div className={`w-16 h-16 mx-auto mb-2 rounded-full border-2 flex items-center justify-center ${isDark ? 'border-orange-400 text-white' : 'border-orange-500 text-slate-700'}`}>
                            <span className="text-2xl">🚀</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Content */}
            <div className="p-6">
                {/* Discovery Summary */}
                <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Discovery Summary</h3>
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <StatCard value={discoveries.length} label="All" icon="⊞" color="text-blue-500" />
                    <StatCard value={activeCount} label="Active" icon="📈" color="text-green-500" />
                    <StatCard value={draftCount} label="Draft" icon="📝" color="text-yellow-500" />
                </div>

                {/* IT Estate Demographics */}
                <div className={`rounded-xl p-5 mb-6 border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>IT Estate Demographics</h3>
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <p className={`text-sm mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Datacenters</p>
                            <div className="space-y-1 text-sm">
                                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>📍 Bangalore - 210 VMs</p>
                                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>📍 New York - 580 VMs</p>
                                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>📍 London - 450 VMs</p>
                            </div>
                        </div>
                        <div>
                            <p className={`text-sm mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>OS Distribution</p>
                            <div className="space-y-1 text-sm">
                                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>🪟 Windows Server - 700</p>
                                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>🐧 RHEL 8 - 340</p>
                                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>🐧 Ubuntu - 200</p>
                            </div>
                        </div>
                        <div>
                            <p className={`text-sm mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Tech Stack</p>
                            <div className="space-y-1 text-sm">
                                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>☕ Java/JDK - 89</p>
                                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>🐱 Tomcat - 67</p>
                                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>🗄️ SQL Server - 42</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Discovery Details Table */}
                <div className={`rounded-xl p-5 border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex justify-between items-center mb-4">
                        <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Discovery Details</h3>
                        <div className="flex gap-3">
                            <div className="relative">
                                <span className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>🔍</span>
                                <input
                                    type="text"
                                    placeholder="Search discoveries..."
                                    className={`pl-10 pr-4 py-2 border rounded-lg w-64 ${isDark
                                        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                                        }`}
                                />
                            </div>
                            <button
                                onClick={() => setShowCreateModal(true)}
                                className="px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors flex items-center gap-2"
                            >
                                + Add Discovery
                            </button>
                        </div>
                    </div>
                    <table className="w-full text-sm">
                        <thead>
                            <tr className={`border-b ${isDark ? 'text-slate-400 border-slate-700' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                                <th className="text-left py-3 px-2">Discovery Name ↕</th>
                                <th className="text-left py-3 px-2">Discovery Method ↕</th>
                                <th className="text-left py-3 px-2">Scope Name ↕</th>
                                <th className="text-left py-3 px-2">Created</th>
                                <th className="text-left py-3 px-2">Created By</th>
                                <th className="text-left py-3 px-2">Status</th>
                                <th className="text-left py-3 px-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {discoveries.map((discovery) => (
                                <tr key={discovery.id} className={`border-b ${isDark ? 'border-slate-700/50 hover:bg-slate-700/20' : 'border-slate-100 hover:bg-slate-50'}`}>
                                    <td className={`py-3 px-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{discovery.name}</td>
                                    <td className={`py-3 px-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{discovery.method}</td>
                                    <td className={`py-3 px-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{discovery.scopeName}</td>
                                    <td className={`py-3 px-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{discovery.createdOn}</td>
                                    <td className={`py-3 px-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{discovery.createdBy}</td>
                                    <td className="py-3 px-2">
                                        <span className={`text-xs px-2 py-1.5 font-medium rounded ${getStatusBadge(discovery.status)}`}>
                                            {discovery.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-2">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => startDiscovery()}
                                                disabled={isDiscovering || discovery.status === 'Active'}
                                                className="text-blue-500 hover:text-blue-600 text-sm disabled:opacity-50 font-medium"
                                            >
                                                ▶ Run
                                            </button>
                                            <button className={`${isDark ? 'text-slate-400 hover:text-slate-300' : 'text-slate-500 hover:text-slate-700'} text-sm`}>
                                                ✏️ Edit
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Loading State */}
                {isDiscovering && (
                    <div className="mt-6 text-center py-8">
                        <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                        <p className="text-slate-400">Scanning network for servers...</p>
                    </div>
                )}
            </div>

            {/* Create Discovery Modal */}
            <CreateDiscoveryModal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                onSave={handleSaveDiscovery}
            />
        </div>
    );
};
