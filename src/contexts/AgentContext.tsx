import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { ActionCard } from '../components/agent/widgets/ActionCard';
import { PlanSummaryCard } from '../components/agent/widgets/PlanSummaryCard';

interface AgentContextType {
    isProcessing: boolean;
    broadcast: (event: string, data?: any) => void;
}

const AgentContext = createContext<AgentContextType>({
    isProcessing: false,
    broadcast: () => { },
});

export const useAgent = () => useContext(AgentContext);

export const AgentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { addMessage, servers, moveGroups } = useAppStore();
    const [isProcessing, setIsProcessing] = useState(false);
    const [lastPath, setLastPath] = useState(location.pathname);

    // Helper to send agent messages with a delay (typing effect simulation)
    const speak = (text: string, component?: React.ReactNode, delay = 1000) => {
        setIsProcessing(true);
        setTimeout(() => {
            addMessage({
                id: Date.now().toString(),
                sender: 'agent',
                text,
                timestamp: new Date(),
                component
            });
            setIsProcessing(false);
        }, delay);
    };

    // Location Awareness Effect
    useEffect(() => {
        // Prevent duplicate triggers if just query params change or same path
        if (location.pathname === lastPath && lastPath !== '/') return;
        setLastPath(location.pathname);

        const handleNavigation = async () => {
            switch (location.pathname) {
                case '/discovery':
                    if (servers.length === 0) {
                        speak(
                            "I noticed you haven't discovered any infrastructure yet. Shall I start a smart scan of your connected environments?",
                            <ActionCard
                                title="Start Smart Scan"
                                description="Scan AWS and Azure environments for servers and dependencies."
                                actionLabel="Run Discovery"
                                onAction={() => broadcast('start_discovery')}
                                icon="🔍"
                            />
                        );
                    } else {
                        speak(`I see ${servers.length} servers in the inventory. I can help you analyze them for migration risks.`);
                    }
                    break;
                case '/assess':
                    const readyServers = servers.filter(s => s.migrationReadiness > 70).length || 0;
                    if (readyServers > 0) {
                        speak(`Great news! ${readyServers} servers look ready for assessment. I can generate a readiness report for you.`);
                    }
                    break;
                case '/mobilize':
                    if (servers.length > 0 && moveGroups.length === 0) {
                        speak(
                            "You have discovered servers but no migration waves efficiently planned. I can analyze traffic patterns and auto-group your servers into waves.",
                            <ActionCard
                                title="Auto-Plan Waves"
                                description="Analyze dependencies and group servers into efficient migration waves."
                                actionLabel="Generate Plan"
                                onAction={() => broadcast('auto_plan')}
                                icon="📅"
                            />
                        );
                    }
                    break;
                case '/execution':
                    speak("Entering Mission Control. I am monitoring all active migration threads.");
                    break;
            }
        };

        handleNavigation();

    }, [location.pathname, servers.length, moveGroups.length]);

    // External Event Handler
    const broadcast = (event: string, data?: any) => {
        console.log(`[Agent] Received event: ${event}`, data);

        if (event === 'start_discovery') {
            speak("Initiating Smart Scan... I'm querying AWS and Azure endpoints.");
            // Trigger the actual store action
            useAppStore.getState().startDiscovery();
        }
        else if (event === 'auto_plan') {
            speak("Analyzing dependencies... I've detected 3 distinct application clusters.");
            // Simulate planning logic
            setTimeout(() => {
                speak(
                    "I've drafted a migration plan based on traffic analysis.",
                    <PlanSummaryCard
                        planName="Finance Core Wave 1"
                        serverCount={45}
                        costEstimate="$1,240/mo"
                        onApprove={() => speak("Plan approved! Moving to Execution phase setup.")}
                        onEdit={() => navigate('/mobilize')}
                    />
                );
            }, 2500);
        }
    };

    return (
        <AgentContext.Provider value={{ isProcessing, broadcast }}>
            {children}
        </AgentContext.Provider>
    );
};
