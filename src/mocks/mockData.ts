import type { Server, MoveGroup, MigrationLog } from '../store/types';

export const MOCK_SERVERS: Server[] = [
    // Finance App Cluster
    { id: 'srv-001', hostname: 'fin-db-01', ip: '192.168.1.101', os: 'Linux', osVersion: 'RHEL 8', cpu: 8, ram: 32, disk: 1024, application: 'FinanceCore', environment: 'Production', tags: [], discoveryStatus: 'New', migrationReadiness: 95, azureReadiness: 'Ready', latency: { 'srv-002': 2 } },
    { id: 'srv-002', hostname: 'fin-app-01', ip: '192.168.1.102', os: 'Linux', osVersion: 'Ubuntu 20.04', cpu: 4, ram: 16, disk: 500, application: 'FinanceCore', environment: 'Production', tags: [], discoveryStatus: 'New', migrationReadiness: 90, azureReadiness: 'Ready', latency: { 'srv-001': 2, 'srv-003': 1 } },
    { id: 'srv-003', hostname: 'fin-web-01', ip: '192.168.1.103', os: 'Linux', osVersion: 'Ubuntu 20.04', cpu: 2, ram: 8, disk: 100, application: 'FinanceCore', environment: 'Production', tags: [], discoveryStatus: 'New', migrationReadiness: 95, azureReadiness: 'Ready', latency: { 'srv-002': 1 } },

    // HR App Cluster (Legacy)
    { id: 'srv-004', hostname: 'hr-legacy-db', ip: '192.168.1.201', os: 'Windows', osVersion: 'Windows Server 2008 R2', cpu: 16, ram: 64, disk: 2048, application: 'HRPortal', environment: 'Production', tags: [], discoveryStatus: 'New', migrationReadiness: 20, azureReadiness: 'Not Ready', readinessIssues: ['OS EOL', 'Disk > 4TB'], latency: { 'srv-005': 5 } },
    { id: 'srv-005', hostname: 'hr-app-01', ip: '192.168.1.202', os: 'Windows', osVersion: 'Windows Server 2016', cpu: 8, ram: 16, disk: 500, application: 'HRPortal', environment: 'Production', tags: [], discoveryStatus: 'New', migrationReadiness: 85, azureReadiness: 'Ready with Conditions', readinessIssues: ['Legacy Boot'], latency: { 'srv-004': 5 } },

    // Shared Services
    { id: 'srv-006', hostname: 'shared-ad-01', ip: '192.168.0.5', os: 'Windows', osVersion: 'Windows Server 2019', cpu: 2, ram: 8, disk: 100, application: 'Infrastructure', environment: 'Production', tags: [], discoveryStatus: 'New', migrationReadiness: 98, azureReadiness: 'Ready' },
    { id: 'srv-007', hostname: 'jenkins-build', ip: '192.168.0.50', os: 'Linux', osVersion: 'CentOS 7', cpu: 8, ram: 32, disk: 500, application: 'DevOps', environment: 'Staging', tags: [], discoveryStatus: 'New', migrationReadiness: 92, azureReadiness: 'Ready' },
];

export const MOCK_MOVE_GROUPS: MoveGroup[] = [];

export const INITIAL_LOGS: MigrationLog[] = [];
