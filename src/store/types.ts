import React from 'react';

export interface Server {
    id: string;
    hostname: string;
    ip: string;
    os: 'Windows' | 'Linux';
    osVersion: string;
    cpu: number;
    ram: number;
    disk: number;
    application: string;
    environment: 'Production' | 'Staging' | 'Dev';
    tags: string[];
    discoveryStatus: 'New' | 'Classified' | 'AssessmentPending' | 'Ready';
    migrationReadiness: number; // 0-100
    azureReadiness: 'Ready' | 'Ready with Conditions' | 'Not Ready';
    readinessIssues?: string[];
    latency?: Record<string, number>; // Latency to other servers
}

export interface MoveGroup {
    id: string;
    name: string;
    serverIds: string[];
    targetCloud: 'AWS' | 'Azure' | 'GCP';
    landingZoneId: string;
    monthlyComputeCost?: number;
    monthlyStorageCost?: number;
    status: 'Draft' | 'Ready' | 'Migrating' | 'Completed';
    progress: number;
}

export interface AgentMessage {
    id: string;
    sender: 'user' | 'agent';
    text: string;
    timestamp: Date;
    intent?: 'discovery_complete' | 'propose_group' | 'alert_execution';
    actions?: AgentAction[];
    component?: React.ReactNode;
}

export interface AgentAction {
    label: string;
    type: 'approve_classification' | 'approve_group' | 'fix_issue' | 'navigate';
    payload?: any;
}

export interface MigrationLog {
    id: string;
    moveGroupId: string;
    timestamp: Date;
    level: 'info' | 'warning' | 'error' | 'success';
    message: string;
    step: string;
}
