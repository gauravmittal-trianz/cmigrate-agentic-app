import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';

const StatCard = ({ value, label, color }: { value: string | number; label: string; color?: string }) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <div className={`rounded-xl p-4 text-center ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border border-slate-200'
            }`}>
            <p className={`text-3xl font-bold ${color || (isDark ? 'text-white' : 'text-slate-900')}`}>{value}</p>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</p>
        </div>
    );
};

// Types
interface MigrationPlan {
    id: string;
    name: string;
    wave: string;
    servers: number;
    target: string;
    status: 'Pending' | 'Approved' | 'In Progress' | 'Completed';
    schedule: string;
    createdOn: string;
    createdBy: string;
}

interface LandingZoneTemplate {
    id: string;
    lzName: string;
    targetCloud: string;
    region: string;
    applicationName: string;
    businessUnit: string;
    ownerName: string;
    status: 'Active' | 'Draft' | 'Archived';
}

interface MoveGroup {
    id: string;
    planId: string;
    moveGroups: string;
    wlzTemplateName: string;
    stagingServerType: string;
    vmTemplate: string;
    createdOn: string;
    createdBy: string;
    status: 'Pending' | 'Ready' | 'In Progress' | 'Completed';
}

// Create Migration Plan Modal
// Create Migration Plan Modal
const CreateMigrationPlanModal = ({
    isOpen,
    onClose,
    onSave
}: {
    isOpen: boolean;
    onClose: () => void;
    onSave: (plan: Partial<MigrationPlan>) => void;
}) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [formData, setFormData] = useState({
        name: '',
        wave: 'Wave 1',
        target: '',
        schedule: '',
        description: '',
    });

    if (!isOpen) return null;

    const handleSave = () => {
        onSave({
            name: formData.name,
            wave: formData.wave,
            target: formData.target,
            schedule: formData.schedule,
            servers: 0,
            status: 'Pending',
        });
        setFormData({ name: '', wave: 'Wave 1', target: '', schedule: '', description: '' });
        onClose();
    };

    const inputClass = `w-full px-3 py-2 border rounded-lg ${isDark
        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
        }`; // Reused style

    const labelClass = `block text-sm mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm p-4">
            <div className={`rounded-2xl w-full max-w-2xl border shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}>
                <div className={`px-6 py-4 border-b flex justify-between items-center ${isDark ? 'border-slate-800' : 'border-slate-100'
                    }`}>
                    <div>
                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Cloud Ignite / Mobilize</p>
                        <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Create Migration Plan</h3>
                    </div>
                    <button onClick={onClose} className={`text-2xl ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-600'}`}>
                        ✕
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>
                                Plan Name<span className="text-red-400">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="e.g., Finance Core Migration"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>
                                Wave<span className="text-red-400">*</span>
                            </label>
                            <select
                                value={formData.wave}
                                onChange={(e) => setFormData({ ...formData, wave: e.target.value })}
                                className={inputClass}
                            >
                                <option value="Wave 1">Wave 1</option>
                                <option value="Wave 2">Wave 2</option>
                                <option value="Wave 3">Wave 3</option>
                                <option value="Wave 4">Wave 4</option>
                                <option value="Wave 5">Wave 5</option>
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>
                                Target Environment<span className="text-red-400">*</span>
                            </label>
                            <select
                                value={formData.target}
                                onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                                className={inputClass}
                            >
                                <option value="">Select target...</option>
                                <option value="AWS us-east-1">AWS us-east-1</option>
                                <option value="AWS us-west-2">AWS us-west-2</option>
                                <option value="AWS eu-west-1">AWS eu-west-1</option>
                                <option value="Azure East US">Azure East US</option>
                                <option value="Azure West Europe">Azure West Europe</option>
                                <option value="GCP us-central1">GCP us-central1</option>
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>
                                Schedule
                            </label>
                            <input
                                type="text"
                                value={formData.schedule}
                                onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                                placeholder="e.g., Feb 15-20, 2026"
                                className={inputClass}
                            />
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Enter migration plan description..."
                            rows={3}
                            className={`${inputClass} resize-none`}
                        />
                    </div>
                </div>

                <div className={`px-6 py-4 border-t flex justify-end gap-3 ${isDark ? 'border-slate-800' : 'border-slate-100'
                    }`}>
                    <button
                        onClick={onClose}
                        className={`px-4 py-2 rounded-lg transition-colors ${isDark ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
                            }`}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!formData.name || !formData.target}
                        className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-orange-500/20"
                    >
                        Create Plan
                    </button>
                </div>
            </div>
        </div>
    );
};

// Create Landing Zone Template Modal
// Create Landing Zone Template Modal
const CreateLandingZoneModal = ({
    isOpen,
    onClose,
    onSave
}: {
    isOpen: boolean;
    onClose: () => void;
    onSave: (lz: Partial<LandingZoneTemplate>) => void;
}) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [formData, setFormData] = useState({
        lzName: '',
        targetCloud: '',
        region: '',
        applicationName: '',
        businessUnit: '',
        ownerName: '',
    });

    if (!isOpen) return null;

    const handleSave = () => {
        onSave({
            ...formData,
            status: 'Draft',
        });
        setFormData({ lzName: '', targetCloud: '', region: '', applicationName: '', businessUnit: '', ownerName: '' });
        onClose();
    };

    const inputClass = `w-full px-3 py-2 border rounded-lg ${isDark
        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
        }`; // Reused style

    const labelClass = `block text-sm mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm p-4">
            <div className={`rounded-2xl w-full max-w-2xl border shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}>
                <div className={`px-6 py-4 border-b flex justify-between items-center ${isDark ? 'border-slate-800' : 'border-slate-100'
                    }`}>
                    <div>
                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Cloud Ignite / Mobilize</p>
                        <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Create Landing Zone Template</h3>
                    </div>
                    <button onClick={onClose} className={`text-2xl ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-600'}`}>
                        ✕
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>
                                LZ Name<span className="text-red-400">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.lzName}
                                onChange={(e) => setFormData({ ...formData, lzName: e.target.value })}
                                placeholder="Enter landing zone name"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>
                                Target Cloud<span className="text-red-400">*</span>
                            </label>
                            <select
                                value={formData.targetCloud}
                                onChange={(e) => setFormData({ ...formData, targetCloud: e.target.value })}
                                className={inputClass}
                            >
                                <option value="">Select cloud...</option>
                                <option value="AWS">AWS</option>
                                <option value="Azure">Azure</option>
                                <option value="GCP">GCP</option>
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>
                                Region<span className="text-red-400">*</span>
                            </label>
                            <select
                                value={formData.region}
                                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                                className={inputClass}
                            >
                                <option value="">Select region...</option>
                                <option value="us-east-1">us-east-1</option>
                                <option value="us-west-2">us-west-2</option>
                                <option value="eu-west-1">eu-west-1</option>
                                <option value="ap-south-1">ap-south-1</option>
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>Application Name</label>
                            <input
                                type="text"
                                value={formData.applicationName}
                                onChange={(e) => setFormData({ ...formData, applicationName: e.target.value })}
                                placeholder="Enter application name"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Business Unit</label>
                            <input
                                type="text"
                                value={formData.businessUnit}
                                onChange={(e) => setFormData({ ...formData, businessUnit: e.target.value })}
                                placeholder="Enter business unit"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>Owner Name</label>
                            <input
                                type="text"
                                value={formData.ownerName}
                                onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                                placeholder="Enter owner name"
                                className={inputClass}
                            />
                        </div>
                    </div>
                </div>

                <div className={`px-6 py-4 border-t flex justify-end gap-3 ${isDark ? 'border-slate-800' : 'border-slate-100'
                    }`}>
                    <button
                        onClick={onClose}
                        className={`px-4 py-2 rounded-lg transition-colors ${isDark ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
                            }`}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!formData.lzName || !formData.targetCloud || !formData.region}
                        className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-orange-500/20"
                    >
                        Create Template
                    </button>
                </div>
            </div>
        </div>
    );
};

// Create Move Group Modal
// Create Move Group Modal
const CreateMoveGroupModal = ({
    isOpen,
    onClose,
    onSave,
    plans,
    landingZones
}: {
    isOpen: boolean;
    onClose: () => void;
    onSave: (mg: Partial<MoveGroup>) => void;
    plans: MigrationPlan[];
    landingZones: LandingZoneTemplate[];
}) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [formData, setFormData] = useState({
        planId: '',
        moveGroups: '',
        wlzTemplateName: '',
        stagingServerType: '',
        vmTemplate: '',
    });

    if (!isOpen) return null;

    const handleSave = () => {
        onSave({
            ...formData,
            status: 'Pending',
        });
        setFormData({ planId: '', moveGroups: '', wlzTemplateName: '', stagingServerType: '', vmTemplate: '' });
        onClose();
    };

    const inputClass = `w-full px-3 py-2 border rounded-lg ${isDark
        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
        }`; // Reused style

    const labelClass = `block text-sm mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm p-4">
            <div className={`rounded-2xl w-full max-w-2xl border shadow-2xl ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}>
                <div className={`px-6 py-4 border-b flex justify-between items-center ${isDark ? 'border-slate-800' : 'border-slate-100'
                    }`}>
                    <div>
                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Cloud Ignite / Mobilize</p>
                        <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Create Move Group</h3>
                    </div>
                    <button onClick={onClose} className={`text-2xl ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-600'}`}>
                        ✕
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>
                                Plan ID<span className="text-red-400">*</span>
                            </label>
                            <select
                                value={formData.planId}
                                onChange={(e) => setFormData({ ...formData, planId: e.target.value })}
                                className={inputClass}
                            >
                                <option value="">Select plan...</option>
                                {plans.map(plan => (
                                    <option key={plan.id} value={plan.id}>{plan.id} - {plan.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>
                                Move Groups<span className="text-red-400">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.moveGroups}
                                onChange={(e) => setFormData({ ...formData, moveGroups: e.target.value })}
                                placeholder="e.g., MG-FIN-APP-01"
                                className={inputClass}
                            />
                        </div>
                        <div>
                            <label className={labelClass}>
                                WLZ Template Name<span className="text-red-400">*</span>
                            </label>
                            <select
                                value={formData.wlzTemplateName}
                                onChange={(e) => setFormData({ ...formData, wlzTemplateName: e.target.value })}
                                className={inputClass}
                            >
                                <option value="">Select template...</option>
                                {landingZones.map(lz => (
                                    <option key={lz.id} value={lz.lzName}>{lz.lzName}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>Staging Server Type</label>
                            <select
                                value={formData.stagingServerType}
                                onChange={(e) => setFormData({ ...formData, stagingServerType: e.target.value })}
                                className={inputClass}
                            >
                                <option value="">Select type...</option>
                                <option value="t3.medium">t3.medium</option>
                                <option value="t3.large">t3.large</option>
                                <option value="m5.large">m5.large</option>
                                <option value="m5.xlarge">m5.xlarge</option>
                            </select>
                        </div>
                        <div className="col-span-2">
                            <label className={labelClass}>VM Template</label>
                            <input
                                type="text"
                                value={formData.vmTemplate}
                                onChange={(e) => setFormData({ ...formData, vmTemplate: e.target.value })}
                                placeholder="Enter VM template name"
                                className={inputClass}
                            />
                        </div>
                    </div>
                </div>

                <div className={`px-6 py-4 border-t flex justify-end gap-3 ${isDark ? 'border-slate-800' : 'border-slate-100'
                    }`}>
                    <button
                        onClick={onClose}
                        className={`px-4 py-2 rounded-lg transition-colors ${isDark ? 'text-slate-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
                            }`}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!formData.planId || !formData.moveGroups || !formData.wlzTemplateName}
                        className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-orange-500/20"
                    >
                        Create Move Group
                    </button>
                </div>
            </div>
        </div>
    );
};

// Main Mobilize Page Component
export const MobilizePage = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [activeTab, setActiveTab] = useState('plan');
    const [showCreatePlanModal, setShowCreatePlanModal] = useState(false);
    const [showCreateLZModal, setShowCreateLZModal] = useState(false);
    const [showCreateMGModal, setShowCreateMGModal] = useState(false);

    // Migration Plans State
    const [plans, setPlans] = useState<MigrationPlan[]>([
        { id: 'MG-FIN-01', name: 'Finance Core Migration', wave: 'Wave 1', servers: 45, target: 'AWS us-east-1', status: 'Pending', schedule: 'Feb 15-20, 2026', createdOn: 'Jan 2, 2026', createdBy: 'admin' },
        { id: 'MG-HR-02', name: 'HR Systems Migration', wave: 'Wave 2', servers: 32, target: 'AWS us-west-2', status: 'Approved', schedule: 'Mar 1-5, 2026', createdOn: 'Jan 1, 2026', createdBy: 'admin' },
        { id: 'MG-MKT-03', name: 'Marketing Platform', wave: 'Wave 3', servers: 28, target: 'Azure East US', status: 'Pending', schedule: 'Mar 15-20, 2026', createdOn: 'Dec 30, 2025', createdBy: 'admin' },
    ]);

    // Landing Zones State
    const [landingZones, setLandingZones] = useState<LandingZoneTemplate[]>([
        { id: 'LZ-001', lzName: 'Finance-Prod-LZ', targetCloud: 'AWS', region: 'us-east-1', applicationName: 'Finance Core', businessUnit: 'Finance', ownerName: 'John Smith', status: 'Active' },
        { id: 'LZ-002', lzName: 'HR-Prod-LZ', targetCloud: 'AWS', region: 'us-west-2', applicationName: 'HR Portal', businessUnit: 'Human Resources', ownerName: 'Jane Doe', status: 'Active' },
    ]);

    // Move Groups State
    const [moveGroups, setMoveGroups] = useState<MoveGroup[]>([
        { id: 'MG-001', planId: 'MG-FIN-01', moveGroups: 'MG-FIN-APP-01', wlzTemplateName: 'Finance-Prod-LZ', stagingServerType: 't3.large', vmTemplate: 'finance-app-template', createdOn: 'Jan 2, 2026', createdBy: 'admin', status: 'Ready' },
        { id: 'MG-002', planId: 'MG-FIN-01', moveGroups: 'MG-FIN-DB-01', wlzTemplateName: 'Finance-Prod-LZ', stagingServerType: 'm5.large', vmTemplate: 'finance-db-template', createdOn: 'Jan 2, 2026', createdBy: 'admin', status: 'Pending' },
    ]);

    const handleSavePlan = (plan: Partial<MigrationPlan>) => {
        const newPlan: MigrationPlan = {
            id: `MG-NEW-${Date.now().toString().slice(-4)}`,
            name: plan.name || '',
            wave: plan.wave || 'Wave 1',
            servers: plan.servers || 0,
            target: plan.target || '',
            status: 'Pending',
            schedule: plan.schedule || 'TBD',
            createdOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            createdBy: 'current_user',
        };
        setPlans([newPlan, ...plans]);
    };

    const handleSaveLZ = (lz: Partial<LandingZoneTemplate>) => {
        const newLZ: LandingZoneTemplate = {
            id: `LZ-${Date.now().toString().slice(-4)}`,
            lzName: lz.lzName || '',
            targetCloud: lz.targetCloud || '',
            region: lz.region || '',
            applicationName: lz.applicationName || '',
            businessUnit: lz.businessUnit || '',
            ownerName: lz.ownerName || '',
            status: 'Draft',
        };
        setLandingZones([newLZ, ...landingZones]);
    };

    const handleSaveMG = (mg: Partial<MoveGroup>) => {
        const newMG: MoveGroup = {
            id: `MG-${Date.now().toString().slice(-4)}`,
            planId: mg.planId || '',
            moveGroups: mg.moveGroups || '',
            wlzTemplateName: mg.wlzTemplateName || '',
            stagingServerType: mg.stagingServerType || '',
            vmTemplate: mg.vmTemplate || '',
            createdOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            createdBy: 'current_user',
            status: 'Pending',
        };
        setMoveGroups([newMG, ...moveGroups]);
    };

    const getStatusBadge = (status: string) => {
        const styles: Record<string, string> = {
            Approved: 'bg-green-500/20 text-green-400',
            Pending: 'bg-yellow-500/20 text-yellow-500', // Adjusted for better visibility
            'In Progress': 'bg-blue-500/20 text-blue-400',
            Completed: 'bg-green-500/20 text-green-400',
            Active: 'bg-green-500/20 text-green-400',
            Draft: 'bg-yellow-500/20 text-yellow-500',
            Archived: 'bg-slate-500/20 text-slate-400',
            Ready: 'bg-blue-500/20 text-blue-400',
        };
        return styles[status] || 'bg-slate-500/20 text-slate-400';
    };

    const pendingApprovalPlan = plans.find(p => p.status === 'Pending');

    return (
        <div className="flex-1 overflow-y-auto">
            {/* Header */}
            <header className={`px-6 py-4 border-b ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Cloud Ignite</h2>
                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Migration planning and wave grouping</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 border border-orange-400 text-orange-400 rounded-lg hover:bg-orange-50 transition-colors flex items-center gap-2">
                            👥 Collaborate
                        </button>
                        <button className="px-4 py-2 border border-orange-400 text-orange-400 rounded-lg hover:bg-orange-50 transition-colors flex items-center gap-2">
                            📋 Audit Logs
                        </button>
                    </div>
                </div>

                {/* Quick Action Cards */}
                <div className="grid grid-cols-3 gap-4">
                    <div className={`rounded-xl p-5 border-t-4 border-blue-500 ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border-x border-b border-slate-200'}`}>
                        <h3 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Discover</h3>
                        <p className={`text-sm mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>In few clicks create and Launch discovery using the self service wizard</p>
                        <div className="w-16 h-16 mx-auto mb-2 rounded-full border-2 border-orange-400 flex items-center justify-center">
                            <span className="text-2xl">🔍</span>
                        </div>
                    </div>
                    <div className={`rounded-xl p-5 border-t-4 border-blue-500 ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border-x border-b border-slate-200'}`}>
                        <h3 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Assess</h3>
                        <p className={`text-sm mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>In few clicks create and review assessments using the self service wizard</p>
                        <div className={`w-16 h-16 mx-auto mb-2 rounded-full border-2 flex items-center justify-center ${isDark ? 'border-slate-600' : 'border-slate-300'}`}>
                            <span className="text-2xl">📋</span>
                        </div>
                    </div>
                    <div className={`rounded-xl p-5 border-t-4 border-blue-500 ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border-x border-b border-slate-200'}`}>
                        <h3 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Mobilize</h3>
                        <p className={`text-sm mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>In few clicks create and review assessments using the self service wizard</p>
                        <div className="w-16 h-16 mx-auto mb-2 rounded-full border-2 border-orange-400 flex items-center justify-center">
                            <span className="text-2xl">🚀</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Content */}
            <div className="p-6">
                {/* Tabs */}
                <div className="flex space-x-2 mb-6">
                    <button
                        onClick={() => setActiveTab('plan')}
                        className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'plan'
                            ? 'bg-blue-600 text-white'
                            : isDark ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                            }`}
                    >
                        Migration Plan
                    </button>
                    <button
                        onClick={() => setActiveTab('lz')}
                        className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'lz'
                            ? 'bg-blue-600 text-white'
                            : isDark ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                            }`}
                    >
                        Workload Landing Zone Template
                    </button>
                    <button
                        onClick={() => setActiveTab('groups')}
                        className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'groups'
                            ? 'bg-blue-600 text-white'
                            : isDark ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                            }`}
                    >
                        Move Groups
                    </button>
                </div>

                {/* Migration Plan Tab */}
                {activeTab === 'plan' && (
                    <>
                        {/* Summary Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <StatCard value={plans.length} label="Total Plans" />
                            <StatCard value={plans.filter(p => p.status === 'Approved').length} label="Approved" color="text-green-400" />
                            <StatCard value={plans.filter(p => p.status === 'Pending').length} label="Pending" color="text-yellow-500" />
                        </div>

                        {/* Pending Approval Card */}
                        {pendingApprovalPlan && (
                            <div className={`rounded-xl p-5 border-2 border-yellow-500/50 mb-4 ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm'}`}>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="bg-yellow-500/20 text-yellow-500 text-xs px-2 py-1 rounded">
                                            ⚠️ Awaiting Approval
                                        </span>
                                        <h4 className={`font-semibold mt-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{pendingApprovalPlan.wave}: {pendingApprovalPlan.name}</h4>
                                        <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                            {pendingApprovalPlan.servers} servers • Target: {pendingApprovalPlan.target} • Schedule: {pendingApprovalPlan.schedule}
                                        </p>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                                            ✓ Approve
                                        </button>
                                        <button className={`px-4 py-2 rounded-lg transition-colors ${isDark ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                                            Review
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Migration Plans Table */}
                        <div className={`rounded-xl p-5 ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border border-slate-200'}`}>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>All Migration Plans</h3>
                                <div className="flex gap-3">
                                    <div className="relative">
                                        <span className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>🔍</span>
                                        <input
                                            type="text"
                                            placeholder="Search plans..."
                                            className={`pl-10 pr-4 py-2 border rounded-lg w-64 ${isDark ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                                                }`}
                                        />
                                    </div>
                                    <button
                                        onClick={() => setShowCreatePlanModal(true)}
                                        className="px-4 py-2 border border-orange-400 text-orange-400 rounded-lg hover:bg-orange-50 transition-colors flex items-center gap-2"
                                    >
                                        + Create Migration Plan
                                    </button>
                                </div>
                            </div>
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className={`border-b ${isDark ? 'text-slate-400 border-slate-700' : 'text-slate-500 border-slate-200'}`}>
                                        <th className="text-left py-2">Plan ID</th>
                                        <th className="text-left py-2">Name</th>
                                        <th className="text-left py-2">Wave</th>
                                        <th className="text-left py-2">Servers</th>
                                        <th className="text-left py-2">Target</th>
                                        <th className="text-left py-2">Schedule</th>
                                        <th className="text-left py-2">Status</th>
                                        <th className="text-left py-2">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {plans.map((plan) => (
                                        <tr key={plan.id} className={`border-b ${isDark ? 'border-slate-700/50 hover:bg-slate-700/20' : 'border-slate-100 hover:bg-slate-50'}`}>
                                            <td className={`py-3 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{plan.id}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-300' : 'text-slate-900 font-medium'}`}>{plan.name}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{plan.wave}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{plan.servers}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{plan.target}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{plan.schedule}</td>
                                            <td className="py-3">
                                                <span className={`text-xs px-2 py-1 rounded ${getStatusBadge(plan.status)}`}>
                                                    {plan.status}
                                                </span>
                                            </td>
                                            <td className="py-3">
                                                <button className="text-blue-500 hover:text-blue-600 text-sm">
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* Workload Landing Zone Template Tab */}
                {activeTab === 'lz' && (
                    <div className={`rounded-xl p-5 ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border border-slate-200'}`}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Workload Landing Zone Template Summary</h3>
                            <div className="flex gap-3">
                                <div className="relative">
                                    <span className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>🔍</span>
                                    <input
                                        type="text"
                                        placeholder="Search templates..."
                                        className={`pl-10 pr-4 py-2 border rounded-lg w-64 ${isDark ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                                            }`}
                                    />
                                </div>
                                <button
                                    onClick={() => setShowCreateLZModal(true)}
                                    className="px-4 py-2 border border-orange-400 text-orange-400 rounded-lg hover:bg-orange-50 transition-colors flex items-center gap-2"
                                >
                                    + Add Template
                                </button>
                            </div>
                        </div>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className={`border-b ${isDark ? 'text-slate-400 border-slate-700' : 'text-slate-500 border-slate-200'}`}>
                                    <th className="text-left py-2">LZ Name</th>
                                    <th className="text-left py-2">Target Cloud</th>
                                    <th className="text-left py-2">Region</th>
                                    <th className="text-left py-2">Application Name</th>
                                    <th className="text-left py-2">Business Unit</th>
                                    <th className="text-left py-2">Owner Name</th>
                                    <th className="text-left py-2">Status</th>
                                    <th className="text-left py-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {landingZones.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className={`py-8 text-center ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                                            No data found
                                        </td>
                                    </tr>
                                ) : (
                                    landingZones.map((lz) => (
                                        <tr key={lz.id} className={`border-b ${isDark ? 'border-slate-700/50 hover:bg-slate-700/20' : 'border-slate-100 hover:bg-slate-50'}`}>
                                            <td className={`py-3 ${isDark ? 'text-slate-300' : 'text-slate-900 font-medium'}`}>{lz.lzName}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{lz.targetCloud}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{lz.region}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{lz.applicationName}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{lz.businessUnit}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{lz.ownerName}</td>
                                            <td className="py-3">
                                                <span className={`text-xs px-2 py-1 rounded ${getStatusBadge(lz.status)}`}>
                                                    {lz.status}
                                                </span>
                                            </td>
                                            <td className="py-3">
                                                <button className="text-blue-500 hover:text-blue-600 text-sm">
                                                    Edit
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Move Groups Tab */}
                {activeTab === 'groups' && (
                    <div className={`rounded-xl p-5 ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border border-slate-200'}`}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>Move Group Summary</h3>
                            <div className="flex gap-3">
                                <div className="relative">
                                    <span className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>🔍</span>
                                    <input
                                        type="text"
                                        placeholder="Search move groups..."
                                        className={`pl-10 pr-4 py-2 border rounded-lg w-64 ${isDark ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                                            }`}
                                    />
                                </div>
                                <button
                                    onClick={() => setShowCreateMGModal(true)}
                                    className="px-4 py-2 border border-orange-400 text-orange-400 rounded-lg hover:bg-orange-400/10 transition-colors flex items-center gap-2"
                                >
                                    + Add Move Group
                                </button>
                            </div>
                        </div>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className={`border-b ${isDark ? 'text-slate-400 border-slate-700' : 'text-slate-500 border-slate-200'}`}>
                                    <th className="text-left py-2">Plan ID</th>
                                    <th className="text-left py-2">Move Groups</th>
                                    <th className="text-left py-2">WLZ Template Name</th>
                                    <th className="text-left py-2">Staging Server Type</th>
                                    <th className="text-left py-2">VM Template</th>
                                    <th className="text-left py-2">Created</th>
                                    <th className="text-left py-2">Status</th>
                                    <th className="text-left py-2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {moveGroups.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className={`py-8 text-center ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                                            No data found
                                        </td>
                                    </tr>
                                ) : (
                                    moveGroups.map((mg) => (
                                        <tr key={mg.id} className={`border-b ${isDark ? 'border-slate-700/50 hover:bg-slate-700/20' : 'border-slate-100 hover:bg-slate-50'}`}>
                                            <td className={`py-3 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{mg.planId}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-300' : 'text-slate-900 font-medium'}`}>{mg.moveGroups}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{mg.wlzTemplateName}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{mg.stagingServerType}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{mg.vmTemplate}</td>
                                            <td className={`py-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{mg.createdOn}</td>
                                            <td className="py-3">
                                                <span className={`text-xs px-2 py-1 rounded ${getStatusBadge(mg.status)}`}>
                                                    {mg.status}
                                                </span>
                                            </td>
                                            <td className="py-3">
                                                <button className="text-blue-500 hover:text-blue-600 text-sm">
                                                    Edit
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modals */}
            <CreateMigrationPlanModal
                isOpen={showCreatePlanModal}
                onClose={() => setShowCreatePlanModal(false)}
                onSave={handleSavePlan}
            />
            <CreateLandingZoneModal
                isOpen={showCreateLZModal}
                onClose={() => setShowCreateLZModal(false)}
                onSave={handleSaveLZ}
            />
            <CreateMoveGroupModal
                isOpen={showCreateMGModal}
                onClose={() => setShowCreateMGModal(false)}
                onSave={handleSaveMG}
                plans={plans}
                landingZones={landingZones}
            />
        </div>
    );
};
