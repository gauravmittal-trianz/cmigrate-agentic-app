import { create } from 'zustand';
import type { Server, MoveGroup, AgentMessage, MigrationLog } from './types';
import { MOCK_SERVERS } from '../mocks/mockData';

interface AppState {
    servers: Server[];
    moveGroups: MoveGroup[];
    messages: AgentMessage[];
    logs: MigrationLog[];
    isDiscovering: boolean;
    isAuthenticated: boolean;
    user: { name: string; email: string; role: 'Admin' | 'User' } | null;
    cloudConfigs: { id: string; provider: 'AWS' | 'Azure' | 'GCP'; name: string; status: 'Active' | 'Error' }[];

    // Actions
    login: (email: string) => void;
    logout: () => void;
    addCloudConfig: (config: any) => void;
    startDiscovery: () => Promise<void>;
    updateServer: (id: string, updates: Partial<Server>) => void;
    createMoveGroup: (group: MoveGroup) => void;
    addMessage: (msg: AgentMessage) => void;
    addLog: (log: MigrationLog) => void;
    reset: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
    servers: [], // Initially empty, discovered later
    moveGroups: [],
    messages: [{
        id: 'welcome',
        sender: 'agent',
        text: 'Welcome to Concierto Migrate. I am your Agentic Assistant. How can I help you today?',
        timestamp: new Date(),
        actions: [
            { label: 'Start Discovery', type: 'navigate', payload: '/discovery' }
        ]
    }],
    logs: [],
    isDiscovering: false,
    isAuthenticated: false,
    user: null,
    cloudConfigs: [
        { id: 'aws-prod', provider: 'AWS', name: 'Production AWS Account', status: 'Active' },
        { id: 'yz-legacy', provider: 'Azure', name: 'Legacy Azure Subscription', status: 'Error' }
    ],

    login: (email) => set({
        isAuthenticated: true,
        user: { name: 'Admin User', email, role: 'Admin' }
    }),

    logout: () => set({ isAuthenticated: false, user: null }),

    addCloudConfig: (config) => set(state => ({
        cloudConfigs: [...state.cloudConfigs, { ...config, id: Date.now().toString(), status: 'Active' }]
    })),

    startDiscovery: async () => {
        set({ isDiscovering: true });
        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 3000));
        set({
            servers: MOCK_SERVERS,
            isDiscovering: false,
            messages: [
                ...get().messages,
                {
                    id: Date.now().toString(),
                    sender: 'agent',
                    text: `Discovery Complete. I found ${MOCK_SERVERS.length} servers. I have successfully classified 5 of them as "Finance App" based on traffic patterns.`,
                    timestamp: new Date(),
                    intent: 'discovery_complete',
                    actions: [
                        { label: 'Review Findings', type: 'navigate', payload: '/discovery' }
                    ]
                }
            ]
        });
    },

    updateServer: (id, updates) => set(state => ({
        servers: state.servers.map(s => s.id === id ? { ...s, ...updates } : s)
    })),

    createMoveGroup: (group) => set(state => ({
        moveGroups: [...state.moveGroups, group]
    })),

    addMessage: (msg) => set(state => ({
        messages: [...state.messages, msg]
    })),

    addLog: (log) => set(state => ({
        logs: [log, ...state.logs]
    })),

    reset: () => set({ servers: [], moveGroups: [], logs: [] })
}));
