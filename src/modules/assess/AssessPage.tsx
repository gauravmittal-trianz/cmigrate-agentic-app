import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';

const StatCard = ({ value, label, color }: { value: string | number; label: string; color?: string }) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <div className={`rounded-xl p-4 text-center ${isDark ? 'bg-slate-800/50' : 'bg-white shadow-sm border border-slate-200'}`}>
            <p className={`text-3xl font-bold ${color || (isDark ? 'text-white' : 'text-slate-900')}`}>{value}</p>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</p>
        </div>
    );
};

const ProgressBar = ({ value, color }: { value: number; color: string }) => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <div className="flex items-center">
            <div className={`w-16 h-2 rounded mr-2 ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`}>
                <div className={`h-2 ${color} rounded`} style={{ width: `${value}%` }}></div>
            </div>
            <span className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{value}%</span>
        </div>
    );
};

// Tab definitions for the wizard
const ASSESSMENT_TABS = [
    { id: 'create', label: 'Create Assessment' },
    { id: 'executive-summary', label: 'Executive Summary' },
    { id: 'detailed', label: 'Detailed Assessment' },
    { id: 'consumption', label: 'Consumption Based Analysis' },
    { id: 'questionnaire', label: 'Assessment Questionnaire' },
    { id: 'exec-questionnaire', label: 'Executive Questionnaire' },
    { id: 'recommendations', label: 'Recommendation & Selections' },
    { id: 'target-cost', label: 'Target Infra Cost' },
    { id: 'steady-state', label: 'Steady State Financials' },
    { id: 'appendix', label: 'Appendix' },
    { id: 'approval', label: 'Assessment Summary & Approval' },
];

// Create Assessment Tab Component
const CreateAssessmentTab = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [assessmentItems, setAssessmentItems] = useState<Array<{
        name: string;
        type: string;
        approval: string;
        source: string;
        createdOn: string;
        createdBy: string;
    }>>([]);

    const handleAddAssessment = () => {
        const newItem = {
            name: `Assessment_${Date.now()}`,
            type: 'Application',
            approval: 'Pending',
            source: 'Discovery',
            createdOn: new Date().toLocaleDateString(),
            createdBy: 'Current User',
        };
        setAssessmentItems([...assessmentItems, newItem]);
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <input
                    type="text"
                    placeholder="Search assessments..."
                    className={`px-4 py-2 border rounded-lg w-64 ${isDark
                        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        }`}
                />
                <button
                    onClick={handleAddAssessment}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors shadow-sm"
                >
                    + Add Assessment
                </button>
            </div>
            <div className={`rounded-lg overflow-hidden border ${isDark ? 'bg-slate-800/30 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
                <table className="w-full text-sm">
                    <thead>
                        <tr className={`border-b ${isDark ? 'text-slate-400 border-slate-700' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                            <th className="text-left py-3 px-4 font-semibold">Assessment Name</th>
                            <th className="text-left py-3 px-4 font-semibold">Assessment Type</th>
                            <th className="text-left py-3 px-4 font-semibold">Approval</th>
                            <th className="text-left py-3 px-4 font-semibold">Source</th>
                            <th className="text-left py-3 px-4 font-semibold">Created On</th>
                            <th className="text-left py-3 px-4 font-semibold">Created By</th>
                        </tr>
                    </thead>
                    <tbody>
                        {assessmentItems.length === 0 ? (
                            <tr>
                                <td colSpan={6} className={`py-8 text-center ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                                    No data found
                                </td>
                            </tr>
                        ) : (
                            assessmentItems.map((item, idx) => (
                                <tr key={idx} className={`border-b ${isDark ? 'border-slate-700/50 hover:bg-slate-700/30' : 'border-slate-100 hover:bg-slate-50'}`}>
                                    <td className={`py-3 px-4 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{item.name}</td>
                                    <td className={`py-3 px-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{item.type}</td>
                                    <td className="py-3 px-4">
                                        <span className="bg-yellow-500/20 text-yellow-500 font-medium text-xs px-2 py-1 rounded">
                                            {item.approval}
                                        </span>
                                    </td>
                                    <td className={`py-3 px-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{item.source}</td>
                                    <td className={`py-3 px-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{item.createdOn}</td>
                                    <td className={`py-3 px-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{item.createdBy}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Executive Summary Tab Component
// Executive Summary Tab Component
const ExecutiveSummaryTab = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const discoveredEstate = [
        { label: 'Total Applications', value: 156, color: 'text-blue-500' },
        { label: 'Total VMs', value: 1247, color: 'text-green-500' },
        { label: 'Total Storage (TB)', value: 845, color: 'text-purple-500' },
        { label: 'Datacenters', value: 4, color: 'text-orange-500' },
    ];

    const assessmentSummary = [
        { label: 'Migration Ready', value: '78%', color: 'text-green-500' },
        { label: 'Requires Refactoring', value: '15%', color: 'text-yellow-500' },
        { label: 'Not Suitable', value: '7%', color: 'text-red-500' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex gap-4 mb-4">
                <select className={`px-4 py-2 border rounded-lg ${isDark
                    ? 'bg-slate-800 border-slate-700 text-white'
                    : 'bg-white border-slate-200 text-slate-900 shadow-sm'
                    }`}>
                    <option>Search or select assessment...</option>
                </select>
            </div>

            <div className="grid grid-cols-2 gap-6">
                {/* Discovered Real Estate */}
                <div className={`rounded-xl p-5 border ${isDark ? 'bg-slate-800/30 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <h4 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Discovered Real Estate</h4>
                    <div className="grid grid-cols-2 gap-4">
                        {discoveredEstate.map((item, idx) => (
                            <div key={idx} className={`rounded-lg p-3 text-center border ${isDark ? 'bg-slate-700/30 border-transparent' : 'bg-slate-50 border-slate-100'
                                }`}>
                                <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
                                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Assessment Summary */}
                <div className={`rounded-xl p-5 border ${isDark ? 'bg-slate-800/30 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <h4 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Assessment Summary</h4>
                    <div className="space-y-4">
                        {assessmentSummary.map((item, idx) => (
                            <div key={idx} className={`flex items-center justify-between p-3 rounded-lg ${isDark ? 'bg-slate-700/20' : 'bg-slate-50'
                                }`}>
                                <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>{item.label}</span>
                                <span className={`text-xl font-bold ${item.color}`}>{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Detailed Assessment Tab Component
const DetailedAssessmentTab = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [activeSubTab, setActiveSubTab] = useState('application');
    const [viewMode, setViewMode] = useState('byApplication');

    const subTabs = [
        { id: 'application', label: 'Application Summary' },
        { id: 'dependencies', label: 'Major Dependencies' },
        { id: 'vm', label: 'VM Summary' },
    ];

    return (
        <div className="space-y-4">
            <div className="flex gap-4 mb-4">
                <select className={`px-4 py-2 border rounded-lg flex-1 ${isDark
                    ? 'bg-slate-800 border-slate-700 text-white'
                    : 'bg-white border-slate-200 text-slate-900 shadow-sm'
                    }`}>
                    <option>Search or select assessment...</option>
                </select>
                <div className="flex items-center gap-4">
                    <label className={`flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        <input
                            type="radio"
                            name="viewMode"
                            checked={viewMode === 'byApplication'}
                            onChange={() => setViewMode('byApplication')}
                            className="text-blue-500"
                        />
                        By Application
                    </label>
                    <label className={`flex items-center gap-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        <input
                            type="radio"
                            name="viewMode"
                            checked={viewMode === 'byInfra'}
                            onChange={() => setViewMode('byInfra')}
                            className="text-blue-500"
                        />
                        By Infrastructure
                    </label>
                </div>
            </div>

            {/* Sub-tabs */}
            <div className="flex gap-2 mb-4">
                {subTabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveSubTab(tab.id)}
                        className={`px-4 py-2 rounded-lg transition-colors border ${activeSubTab === tab.id
                            ? 'bg-blue-600 text-white border-blue-600'
                            : (isDark
                                ? 'bg-slate-700 text-slate-300 border-transparent hover:bg-slate-600'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50')
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content based on sub-tab */}
            <div className={`rounded-xl p-5 border ${isDark ? 'bg-slate-800/30 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
                <h4 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Discovered Applications Summary</h4>
                <p className={`text-sm mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    The following table presents a comprehensive summary report of discovered applications
                </p>
                <table className="w-full text-sm">
                    <thead>
                        <tr className={`border-b ${isDark ? 'text-slate-400 border-slate-700' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                            <th className="text-left py-2 px-2">Application Name</th>
                            <th className="text-left py-2 px-2">Application Group</th>
                            <th className="text-left py-2 px-2">Application Criticality</th>
                            <th className="text-left py-2 px-2">Environment</th>
                            <th className="text-left py-2 px-2">Location</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colSpan={5} className={`py-8 text-center ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                                Select an assessment to view details
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Consumption Based Analysis Tab Component
const ConsumptionBasedAnalysisTab = () => {
    const [uploadedFile, setUploadedFile] = useState<string | null>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setUploadedFile(file.name);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-slate-800/30 rounded-xl p-6">
                <h4 className="font-semibold text-white mb-4">Upload Consumption Data</h4>
                <p className="text-slate-400 text-sm mb-4">
                    Upload a CSV or Excel file containing your consumption-based analysis data
                </p>

                <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center">
                    <div className="text-4xl mb-3">📁</div>
                    <p className="text-slate-300 mb-2">
                        {uploadedFile || 'Drag and drop your file here, or click to browse'}
                    </p>
                    <p className="text-slate-500 text-sm mb-4">Supported formats: CSV, XLSX</p>
                    <input
                        type="file"
                        accept=".csv,.xlsx,.xls"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="consumption-upload"
                    />
                    <label
                        htmlFor="consumption-upload"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer inline-block"
                    >
                        Choose File
                    </label>
                </div>

                {uploadedFile && (
                    <div className="mt-4 p-3 bg-green-500/20 rounded-lg flex items-center gap-2">
                        <span className="text-green-400">✓</span>
                        <span className="text-green-300">{uploadedFile} uploaded successfully</span>
                    </div>
                )}
            </div>

            <div className="bg-slate-800/30 rounded-xl p-5">
                <h4 className="font-semibold text-white mb-4">Analysis Results</h4>
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-slate-400 border-b border-slate-700">
                            <th className="text-left py-2">Resource</th>
                            <th className="text-left py-2">Current Usage</th>
                            <th className="text-left py-2">Peak Usage</th>
                            <th className="text-left py-2">Recommended Size</th>
                            <th className="text-left py-2">Savings</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colSpan={5} className="py-8 text-center text-slate-500">
                                Upload consumption data to see analysis results
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Assessment Questionnaire Tab Component
const AssessmentQuestionnaireTab = () => {
    const [expandedSections, setExpandedSections] = useState<string[]>([]);

    const sections = [
        { id: 'general', title: 'General application information - Business Oriented', questions: 5 },
        { id: 'code', title: 'Code Quality & Maintainability', questions: 8 },
        { id: 'performance', title: 'Performance & Scalability', questions: 6 },
        { id: 'security', title: 'Security & Compliance', questions: 7 },
    ];

    const toggleSection = (id: string) => {
        setExpandedSections(prev =>
            prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
        );
    };

    return (
        <div className="space-y-4">
            <div className="flex gap-4 mb-4">
                <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white flex-1">
                    <option>Search or select assessment...</option>
                </select>
                <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white">
                    <option>Select application...</option>
                </select>
            </div>

            <div className="space-y-3">
                {sections.map((section) => (
                    <div key={section.id} className="bg-slate-800/30 rounded-xl overflow-hidden">
                        <button
                            onClick={() => toggleSection(section.id)}
                            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-700/30 transition-colors"
                        >
                            <span className="text-white font-medium">{section.title}</span>
                            <span className="text-slate-400">
                                {expandedSections.includes(section.id) ? '▼' : '▶'} More details
                            </span>
                        </button>
                        {expandedSections.includes(section.id) && (
                            <div className="px-5 pb-4 space-y-3">
                                {Array.from({ length: section.questions }).map((_, idx) => (
                                    <div key={idx} className="bg-slate-700/30 rounded-lg p-3">
                                        <p className="text-slate-300 text-sm mb-2">
                                            Question {idx + 1}: Sample question text here?
                                        </p>
                                        <input
                                            type="text"
                                            placeholder="Enter your answer..."
                                            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-white text-sm placeholder-slate-500"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

// Executive Questionnaire Tab Component
const ExecutiveQuestionnaireTab = () => {
    const questions = [
        { id: 'timeline', question: 'What is your target migration timeline?', type: 'select', options: ['3 months', '6 months', '12 months', '18+ months'] },
        { id: 'licenses', question: 'Do you have existing cloud licenses to leverage?', type: 'radio', options: ['Yes', 'No', 'Partially'] },
        { id: 'budget', question: 'What is your estimated migration budget?', type: 'select', options: ['< $100K', '$100K - $500K', '$500K - $1M', '> $1M'] },
        { id: 'priority', question: 'What is the primary driver for migration?', type: 'select', options: ['Cost Reduction', 'Scalability', 'Security', 'Compliance', 'Innovation'] },
        { id: 'downtime', question: 'What is the acceptable downtime window?', type: 'select', options: ['Zero downtime', '< 1 hour', '< 4 hours', '< 24 hours', 'Weekend maintenance'] },
    ];

    return (
        <div className="space-y-4">
            <div className="flex gap-4 mb-4">
                <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white flex-1">
                    <option>Search or select assessment...</option>
                </select>
            </div>

            <div className="bg-slate-800/30 rounded-xl p-5 space-y-6">
                {questions.map((q) => (
                    <div key={q.id} className="space-y-2">
                        <label className="block text-white font-medium">{q.question}</label>
                        {q.type === 'select' && (
                            <select className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white">
                                <option value="">Select an option...</option>
                                {q.options.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        )}
                        {q.type === 'radio' && (
                            <div className="flex gap-4">
                                {q.options.map((opt) => (
                                    <label key={opt} className="flex items-center gap-2 text-slate-300">
                                        <input type="radio" name={q.id} className="text-blue-500" />
                                        {opt}
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

// Recommendation & Selections Tab Component
const RecommendationsTab = () => {
    const recommendations = [
        { app: 'Finance Core', current: 'VMware', recommended: 'Rehost', target: 'AWS EC2', confidence: 95 },
        { app: 'HR Portal', current: 'Bare Metal', recommended: 'Replatform', target: 'AWS ECS', confidence: 87 },
        { app: 'Legacy CRM', current: 'VMware', recommended: 'Refactor', target: 'AWS Lambda', confidence: 72 },
        { app: 'Email Gateway', current: 'Physical', recommended: 'Retire', target: 'SaaS', confidence: 98 },
    ];

    return (
        <div className="space-y-4">
            <div className="flex gap-4 mb-4">
                <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white flex-1">
                    <option>Search or select assessment...</option>
                </select>
            </div>

            <div className="bg-slate-800/30 rounded-xl p-5">
                <h4 className="font-semibold text-white mb-4">Migration Decisions</h4>
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-slate-400 border-b border-slate-700">
                            <th className="text-left py-3">Application</th>
                            <th className="text-left py-3">Current Platform</th>
                            <th className="text-left py-3">Recommended Strategy</th>
                            <th className="text-left py-3">Target Platform</th>
                            <th className="text-left py-3">Confidence</th>
                            <th className="text-left py-3">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recommendations.map((rec, idx) => (
                            <tr key={idx} className="border-b border-slate-700/50">
                                <td className="py-3 text-slate-300">{rec.app}</td>
                                <td className="py-3 text-slate-400">{rec.current}</td>
                                <td className="py-3">
                                    <span className={`text-xs px-2 py-1 rounded ${rec.recommended === 'Rehost' ? 'bg-green-500/20 text-green-400' :
                                        rec.recommended === 'Replatform' ? 'bg-blue-500/20 text-blue-400' :
                                            rec.recommended === 'Refactor' ? 'bg-yellow-500/20 text-yellow-400' :
                                                'bg-red-500/20 text-red-400'
                                        }`}>
                                        {rec.recommended}
                                    </span>
                                </td>
                                <td className="py-3 text-slate-400">{rec.target}</td>
                                <td className="py-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 h-2 bg-slate-700 rounded">
                                            <div
                                                className={`h-2 rounded ${rec.confidence >= 90 ? 'bg-green-500' : rec.confidence >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                                style={{ width: `${rec.confidence}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-slate-300 text-xs">{rec.confidence}%</span>
                                    </div>
                                </td>
                                <td className="py-3">
                                    <button className="text-blue-400 hover:text-blue-300 text-sm">
                                        Override
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Target Infra Cost Tab Component
const TargetInfraCostTab = () => {
    const costs = [
        { category: 'Compute (EC2)', onDemand: '$45,000', reserved: '$32,000', savings: '29%' },
        { category: 'Storage (S3/EBS)', onDemand: '$12,000', reserved: '$9,500', savings: '21%' },
        { category: 'Database (RDS)', onDemand: '$28,000', reserved: '$19,000', savings: '32%' },
        { category: 'Networking', onDemand: '$8,000', reserved: '$6,500', savings: '19%' },
        { category: 'Migration Services', onDemand: '$15,000', reserved: 'N/A', savings: '-' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex gap-4 mb-4">
                <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white flex-1">
                    <option>Search or select assessment...</option>
                </select>
            </div>

            <div className="bg-slate-800/30 rounded-xl p-5">
                <h4 className="font-semibold text-white mb-4">Application and Infrastructure Migration Costs</h4>
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-slate-400 border-b border-slate-700">
                            <th className="text-left py-3">Cost Category</th>
                            <th className="text-right py-3">On-Demand (Monthly)</th>
                            <th className="text-right py-3">Reserved (Monthly)</th>
                            <th className="text-right py-3">Potential Savings</th>
                        </tr>
                    </thead>
                    <tbody>
                        {costs.map((cost, idx) => (
                            <tr key={idx} className="border-b border-slate-700/50">
                                <td className="py-3 text-slate-300">{cost.category}</td>
                                <td className="py-3 text-right text-slate-400">{cost.onDemand}</td>
                                <td className="py-3 text-right text-slate-400">{cost.reserved}</td>
                                <td className="py-3 text-right">
                                    <span className={cost.savings !== '-' ? 'text-green-400' : 'text-slate-500'}>
                                        {cost.savings}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        <tr className="bg-slate-700/30 font-semibold">
                            <td className="py-3 text-white">Total</td>
                            <td className="py-3 text-right text-white">$108,000</td>
                            <td className="py-3 text-right text-white">$67,000</td>
                            <td className="py-3 text-right text-green-400">38%</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-800/30 rounded-xl p-4 text-center">
                    <p className="text-slate-400 text-sm">One-time Migration Cost</p>
                    <p className="text-2xl font-bold text-white">$215,000</p>
                </div>
                <div className="bg-slate-800/30 rounded-xl p-4 text-center">
                    <p className="text-slate-400 text-sm">Annual Run Cost (Cloud)</p>
                    <p className="text-2xl font-bold text-blue-400">$804,000</p>
                </div>
                <div className="bg-slate-800/30 rounded-xl p-4 text-center">
                    <p className="text-slate-400 text-sm">3-Year TCO Savings</p>
                    <p className="text-2xl font-bold text-green-400">$1.2M</p>
                </div>
            </div>
        </div>
    );
};

// Steady State Financials Tab Component
const SteadyStateFinancialsTab = () => {
    const operatingCosts = [
        { category: 'Infrastructure', current: '$125,000', projected: '$85,000', variance: '-32%' },
        { category: 'Licensing', current: '$45,000', projected: '$38,000', variance: '-16%' },
        { category: 'Operations & Support', current: '$65,000', projected: '$42,000', variance: '-35%' },
        { category: 'Security & Compliance', current: '$22,000', projected: '$18,000', variance: '-18%' },
        { category: 'DR & Backup', current: '$18,000', projected: '$12,000', variance: '-33%' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex gap-4 mb-4">
                <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white flex-1">
                    <option>Search or select assessment...</option>
                </select>
            </div>

            <div className="bg-slate-800/30 rounded-xl p-5">
                <h4 className="font-semibold text-white mb-4">Estimated Operating Costs (Monthly)</h4>
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-slate-400 border-b border-slate-700">
                            <th className="text-left py-3">Category</th>
                            <th className="text-right py-3">Current State</th>
                            <th className="text-right py-3">Projected (Cloud)</th>
                            <th className="text-right py-3">Variance</th>
                        </tr>
                    </thead>
                    <tbody>
                        {operatingCosts.map((cost, idx) => (
                            <tr key={idx} className="border-b border-slate-700/50">
                                <td className="py-3 text-slate-300">{cost.category}</td>
                                <td className="py-3 text-right text-slate-400">{cost.current}</td>
                                <td className="py-3 text-right text-slate-400">{cost.projected}</td>
                                <td className="py-3 text-right text-green-400">{cost.variance}</td>
                            </tr>
                        ))}
                        <tr className="bg-slate-700/30 font-semibold">
                            <td className="py-3 text-white">Total Monthly</td>
                            <td className="py-3 text-right text-white">$275,000</td>
                            <td className="py-3 text-right text-white">$195,000</td>
                            <td className="py-3 text-right text-green-400">-29%</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/30 rounded-xl p-5">
                    <h4 className="font-semibold text-white mb-3">Annual Savings Projection</h4>
                    <div className="text-3xl font-bold text-green-400">$960,000</div>
                    <p className="text-slate-400 text-sm mt-1">Estimated yearly savings post-migration</p>
                </div>
                <div className="bg-slate-800/30 rounded-xl p-5">
                    <h4 className="font-semibold text-white mb-3">Break-even Point</h4>
                    <div className="text-3xl font-bold text-blue-400">8 months</div>
                    <p className="text-slate-400 text-sm mt-1">Time to recover migration investment</p>
                </div>
            </div>
        </div>
    );
};

// Appendix Tab Component
const AppendixTab = () => {
    const [files, setFiles] = useState<string[]>([]);
    const [notes, setNotes] = useState('');

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFiles([...files, file.name]);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex gap-4 mb-4">
                <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white flex-1">
                    <option>Search or select assessment...</option>
                </select>
            </div>

            {/* File Upload Section */}
            <div className="bg-slate-800/30 rounded-xl p-5">
                <h4 className="font-semibold text-white mb-4">Supporting Documents</h4>
                <div className="border-2 border-dashed border-slate-600 rounded-xl p-6 text-center mb-4">
                    <div className="text-3xl mb-2">📎</div>
                    <p className="text-slate-300 mb-2">Upload supporting documents</p>
                    <p className="text-slate-500 text-sm mb-3">PDF, DOC, XLS, PPT (Max 10MB each)</p>
                    <input
                        type="file"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="appendix-upload"
                    />
                    <label
                        htmlFor="appendix-upload"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer inline-block"
                    >
                        Choose Files
                    </label>
                </div>
                {files.length > 0 && (
                    <div className="space-y-2">
                        {files.map((file, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                                <div className="flex items-center gap-2">
                                    <span className="text-slate-400">📄</span>
                                    <span className="text-slate-300">{file}</span>
                                </div>
                                <button
                                    onClick={() => setFiles(files.filter((_, i) => i !== idx))}
                                    className="text-red-400 hover:text-red-300"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Notes Section */}
            <div className="bg-slate-800/30 rounded-xl p-5">
                <h4 className="font-semibold text-white mb-4">Additional Notes</h4>
                <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Enter any additional notes, observations, or context for this assessment..."
                    className="w-full h-40 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 resize-none"
                />
            </div>
        </div>
    );
};

// Assessment Summary & Approval Tab Component
const ApprovalTab = () => {
    const [approvers, setApprovers] = useState([{ name: '', email: '' }]);
    const [exportFormat, setExportFormat] = useState('pdf');

    const addApprover = () => {
        setApprovers([...approvers, { name: '', email: '' }]);
    };

    return (
        <div className="space-y-6">
            <div className="flex gap-4 mb-4">
                <select className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white flex-1">
                    <option>Search or select assessment...</option>
                </select>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-4 gap-4">
                <div className="bg-slate-800/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-white">156</p>
                    <p className="text-slate-400 text-sm">Applications</p>
                </div>
                <div className="bg-slate-800/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-green-400">78%</p>
                    <p className="text-slate-400 text-sm">Migration Ready</p>
                </div>
                <div className="bg-slate-800/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-blue-400">$1.2M</p>
                    <p className="text-slate-400 text-sm">Projected Savings</p>
                </div>
                <div className="bg-slate-800/30 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-purple-400">8 mo</p>
                    <p className="text-slate-400 text-sm">Break-even</p>
                </div>
            </div>

            {/* Approvers Section */}
            <div className="bg-slate-800/30 rounded-xl p-5">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="font-semibold text-white">Approvers</h4>
                    <button
                        onClick={addApprover}
                        className="text-blue-400 hover:text-blue-300 text-sm"
                    >
                        + Add Approver
                    </button>
                </div>
                <div className="space-y-3">
                    {approvers.map((approver, idx) => (
                        <div key={idx} className="grid grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Approver name"
                                value={approver.name}
                                onChange={(e) => {
                                    const newApprovers = [...approvers];
                                    newApprovers[idx].name = e.target.value;
                                    setApprovers(newApprovers);
                                }}
                                className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500"
                            />
                            <input
                                type="email"
                                placeholder="Approver email"
                                value={approver.email}
                                onChange={(e) => {
                                    const newApprovers = [...approvers];
                                    newApprovers[idx].email = e.target.value;
                                    setApprovers(newApprovers);
                                }}
                                className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Export Options */}
            <div className="bg-slate-800/30 rounded-xl p-5">
                <h4 className="font-semibold text-white mb-4">Export Options</h4>
                <div className="flex gap-4 mb-4">
                    <label className="flex items-center gap-2 text-slate-300">
                        <input
                            type="radio"
                            name="export"
                            value="pdf"
                            checked={exportFormat === 'pdf'}
                            onChange={(e) => setExportFormat(e.target.value)}
                        />
                        PDF Report
                    </label>
                    <label className="flex items-center gap-2 text-slate-300">
                        <input
                            type="radio"
                            name="export"
                            value="excel"
                            checked={exportFormat === 'excel'}
                            onChange={(e) => setExportFormat(e.target.value)}
                        />
                        Excel Workbook
                    </label>
                    <label className="flex items-center gap-2 text-slate-300">
                        <input
                            type="radio"
                            name="export"
                            value="ppt"
                            checked={exportFormat === 'ppt'}
                            onChange={(e) => setExportFormat(e.target.value)}
                        />
                        PowerPoint
                    </label>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        📥 Export Assessment
                    </button>
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                        ✉️ Email to Approvers
                    </button>
                </div>
            </div>
        </div>
    );
};

// Main Assessment Wizard Modal Component
const AssessmentWizardModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    const [activeTab, setActiveTab] = useState('create');
    const [visibleTabStart, setVisibleTabStart] = useState(0);
    const visibleTabCount = 4;

    if (!isOpen) return null;

    const currentTabIndex = ASSESSMENT_TABS.findIndex(t => t.id === activeTab);

    const handleNext = () => {
        if (currentTabIndex < ASSESSMENT_TABS.length - 1) {
            const nextTab = ASSESSMENT_TABS[currentTabIndex + 1].id;
            setActiveTab(nextTab);
            // Adjust visible tabs if needed
            if (currentTabIndex + 1 >= visibleTabStart + visibleTabCount) {
                setVisibleTabStart(Math.min(visibleTabStart + 1, ASSESSMENT_TABS.length - visibleTabCount));
            }
        }
    };

    const handlePrev = () => {
        if (currentTabIndex > 0) {
            const prevTab = ASSESSMENT_TABS[currentTabIndex - 1].id;
            setActiveTab(prevTab);
            // Adjust visible tabs if needed
            if (currentTabIndex - 1 < visibleTabStart) {
                setVisibleTabStart(Math.max(visibleTabStart - 1, 0));
            }
        }
    };

    const scrollTabsLeft = () => {
        setVisibleTabStart(Math.max(visibleTabStart - 1, 0));
    };

    const scrollTabsRight = () => {
        setVisibleTabStart(Math.min(visibleTabStart + 1, ASSESSMENT_TABS.length - visibleTabCount));
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'create': return <CreateAssessmentTab />;
            case 'executive-summary': return <ExecutiveSummaryTab />;
            case 'detailed': return <DetailedAssessmentTab />;
            case 'consumption': return <ConsumptionBasedAnalysisTab />;
            case 'questionnaire': return <AssessmentQuestionnaireTab />;
            case 'exec-questionnaire': return <ExecutiveQuestionnaireTab />;
            case 'recommendations': return <RecommendationsTab />;
            case 'target-cost': return <TargetInfraCostTab />;
            case 'steady-state': return <SteadyStateFinancialsTab />;
            case 'appendix': return <AppendixTab />;
            case 'approval': return <ApprovalTab />;
            default: return null;
        }
    };

    const visibleTabs = ASSESSMENT_TABS.slice(visibleTabStart, visibleTabStart + visibleTabCount);

    return (
        <div className="fixed inset-0 bg-slate-950/90 flex items-center justify-center z-50 backdrop-blur-sm p-4">
            <div className="bg-slate-900 rounded-2xl w-full max-w-6xl max-h-[90vh] flex flex-col border border-slate-800">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-bold text-white">Assessment</h3>
                        <p className="text-slate-400 text-sm">Cloud Ignite / Assessment</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white text-2xl"
                    >
                        ✕
                    </button>
                </div>

                {/* Tab Navigation */}
                <div className="px-6 py-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={scrollTabsLeft}
                            disabled={visibleTabStart === 0}
                            className={`p-2 rounded ${visibleTabStart === 0 ? 'text-slate-600' : 'text-slate-400 hover:text-white'}`}
                        >
                            ‹
                        </button>
                        <div className="flex gap-2 flex-1 overflow-hidden">
                            {visibleTabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${activeTab === tab.id
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={scrollTabsRight}
                            disabled={visibleTabStart >= ASSESSMENT_TABS.length - visibleTabCount}
                            className={`p-2 rounded ${visibleTabStart >= ASSESSMENT_TABS.length - visibleTabCount ? 'text-slate-600' : 'text-slate-400 hover:text-white'}`}
                        >
                            ›
                        </button>
                    </div>
                    <div className="mt-2 text-xs text-slate-500 text-center">
                        Step {currentTabIndex + 1} of {ASSESSMENT_TABS.length}
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {renderTabContent()}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-slate-800 flex justify-between">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-slate-400 hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2"
                    >
                        ↩ Exit
                    </button>
                    <div className="flex gap-3">
                        {currentTabIndex > 0 && (
                            <button
                                onClick={handlePrev}
                                className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
                            >
                                ← Previous
                            </button>
                        )}
                        {currentTabIndex < ASSESSMENT_TABS.length - 1 ? (
                            <button
                                onClick={handleNext}
                                className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                            >
                                Save & Next →
                            </button>
                        ) : (
                            <button
                                onClick={onClose}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                            >
                                Submit for Approval ✓
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Main AssessPage Component
export const AssessPage = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [isWizardOpen, setIsWizardOpen] = useState(false);

    const assessments = [
        { name: 'ASSMNT_Finance', type: 'Application', readiness: 85, status: 'Done' },
        { name: 'ASSMNT_HR', type: 'Infra', readiness: 62, status: 'Pending' },
        { name: 'ASSMNT_Legacy', type: 'Application', readiness: 35, status: 'Failed' },
    ];

    const getProgressColor = (value: number) => {
        if (value >= 70) return 'bg-green-500';
        if (value >= 40) return 'bg-yellow-500';
        return 'bg-red-500';
    };

    const getStatusBadge = (status: string) => {
        const styles: Record<string, string> = {
            Done: 'bg-green-500/20 text-green-500',
            Pending: 'bg-yellow-500/20 text-yellow-500',
            Failed: 'bg-red-500/20 text-red-500',
        };
        return styles[status] || 'bg-slate-500/20 text-slate-400';
    };

    return (
        <div className={`flex-1 overflow-y-auto ${isDark ? '' : 'bg-slate-50'}`}>
            {/* Header */}
            <header className={`px-6 py-4 flex justify-between items-center border-b ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
                }`}>
                <div>
                    <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Assess</h2>
                    <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Migration readiness assessment</p>
                </div>
                <button
                    onClick={() => setIsWizardOpen(true)}
                    className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors text-white shadow-md shadow-blue-500/30"
                >
                    + Create Assessment
                </button>
            </header>

            {/* Content */}
            <div className="p-6">
                {/* Summary Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <StatCard value="5" label="All" />
                    <StatCard value="3" label="Completed" color="text-green-500" />
                    <StatCard value="1" label="Pending" color="text-yellow-500" />
                    <StatCard value="1" label="Failed" color="text-red-500" />
                </div>

                {/* Assessment Details Table */}
                <div className={`rounded-xl p-5 border ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Assessment Details</h3>
                    <table className="w-full text-sm">
                        <thead>
                            <tr className={`border-b ${isDark ? 'text-slate-400 border-slate-700' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                                <th className="text-left py-3 px-2">Name</th>
                                <th className="text-left py-3 px-2">Type</th>
                                <th className="text-left py-3 px-2">Readiness</th>
                                <th className="text-left py-3 px-2">Status</th>
                                <th className="text-left py-3 px-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {assessments.map((assessment, idx) => (
                                <tr key={idx} className={`border-b ${isDark ? 'border-slate-700/50 hover:bg-slate-700/30' : 'border-slate-100 hover:bg-slate-50'}`}>
                                    <td className={`py-3 px-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{assessment.name}</td>
                                    <td className={`py-3 px-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{assessment.type}</td>
                                    <td className="py-3 px-2">
                                        <ProgressBar
                                            value={assessment.readiness}
                                            color={getProgressColor(assessment.readiness)}
                                        />
                                    </td>
                                    <td className="py-3 px-2">
                                        <span className={`text-xs px-2 py-1.5 font-medium rounded ${getStatusBadge(assessment.status)}`}>
                                            {assessment.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-2">
                                        <button
                                            onClick={() => setIsWizardOpen(true)}
                                            className="text-blue-500 hover:text-blue-600 font-medium text-sm"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Assessment Wizard Modal */}
            <AssessmentWizardModal
                isOpen={isWizardOpen}
                onClose={() => setIsWizardOpen(false)}
            />
        </div>
    );
};
