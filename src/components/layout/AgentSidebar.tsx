import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { Sparkles, Search, BarChart3, Play, Send } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useTheme } from '../../contexts/ThemeContext';
import { useAgent } from '../../contexts/AgentContext';

export const AgentSidebar = () => {
    const { messages, addMessage } = useAppStore();
    const { isProcessing } = useAgent();
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const navigate = useNavigate();
    const bottomRef = useRef<HTMLDivElement>(null);
    const [input, setInput] = React.useState('');

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isProcessing]);

    const handleQuickAction = (action: 'discovery' | 'assess' | 'execute') => {
        const actionMessages: Record<string, string> = {
            discovery: "Starting agent-driven discovery. I'll scan your network and identify all servers, OS types, and applications.",
            assess: "Opening assessments. You have 1 assessment pending approval and 1 with issues that need attention.",
            execute: "Checking migration status. Wave 1 (Finance Core) is currently migrating at 45% completion."
        };

        addMessage({
            id: Date.now().toString(),
            sender: 'agent',
            text: actionMessages[action],
            timestamp: new Date()
        });

        setTimeout(() => {
            navigate(`/${action === 'execute' ? 'execution' : action}`);
        }, 1000);
    };

    const handleSend = () => {
        if (!input.trim()) return;

        addMessage({
            id: Date.now().toString(),
            sender: 'user',
            text: input,
            timestamp: new Date()
        });

        const lowerMsg = input.toLowerCase();
        setInput('');

        setTimeout(() => {
            let response = "I can help you with: discovering infrastructure, assessing migration readiness, planning migration waves, executing migrations, or generating reports. What would you like to do?";
            let navigateTo: string | null = null;

            if (lowerMsg.includes('discover')) {
                response = "Starting discovery scan... I'll analyze your infrastructure and identify all servers, applications, and dependencies. Navigate to Discovery to see real-time progress.";
                navigateTo = '/discovery';
            } else if (lowerMsg.includes('assess') || lowerMsg.includes('readiness')) {
                response = "I'll prepare the migration readiness assessment. Based on your discovered inventory, I can evaluate compatibility, dependencies, and recommend the best migration strategy.";
                navigateTo = '/assess';
            } else if (lowerMsg.includes('plan') || lowerMsg.includes('mobilize') || lowerMsg.includes('wave')) {
                response = "Let me help you create a migration plan. I'll organize servers into waves based on dependencies and business criticality. You have 1 plan awaiting approval.";
                navigateTo = '/mobilize';
            } else if (lowerMsg.includes('execute') || lowerMsg.includes('migrate') || lowerMsg.includes('start')) {
                response = "Migration execution is in progress. Wave 1 (Finance Core) is currently at 45% - delta sync is active with RPO of 15 seconds.";
                navigateTo = '/execution';
            } else if (lowerMsg.includes('report')) {
                response = "I can generate reports for you. We have Executive Summary, Assessment Reports, and Execution Run Reports available.";
                navigateTo = '/reports';
            } else if (lowerMsg.includes('config') || lowerMsg.includes('connect') || lowerMsg.includes('credential')) {
                response = "Let me check your configurations. Note: Your Azure Legacy connector has an authentication error that needs attention.";
                navigateTo = '/config';
            }

            addMessage({
                id: (Date.now() + 1).toString(),
                sender: 'agent',
                text: response,
                timestamp: new Date()
            });

            if (navigateTo) {
                setTimeout(() => navigate(navigateTo!), 1500);
            }
        }, 500);
    };

    return (
        <aside className={clsx(
            'w-96 border-l flex flex-col h-screen backdrop-blur-xl transition-all duration-300',
            isDark
                ? 'bg-surface-850/90 border-surface-700/50'
                : 'bg-white/80 border-slate-200 shadow-[-10px_0_30px_-15px_rgba(0,0,0,0.1)]'
        )}>
            {/* Header */}
            <div className={clsx(
                'p-4 border-b flex items-center transition-colors duration-300',
                isDark ? 'border-surface-700/50 bg-surface-850/50' : 'border-slate-100 bg-white/50'
            )}>
                <div className="relative">
                    <motion.div
                        animate={isProcessing ? { scale: [1, 1.05, 1] } : {}}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className={clsx(
                            'w-11 h-11 rounded-xl flex items-center justify-center mr-3 transition-all duration-500',
                            isProcessing
                                ? 'bg-gradient-to-br from-brand-400 to-brand-600 shadow-lg shadow-brand-500/30'
                                : isDark
                                    ? 'bg-surface-700'
                                    : 'bg-brand-50'
                        )}
                    >
                        <Sparkles className={clsx(
                            'w-5 h-5',
                            isProcessing ? 'text-white' : 'text-brand-400'
                        )} strokeWidth={1.5} />
                    </motion.div>
                    {isProcessing && (
                        <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 blur-lg opacity-30 animate-pulse" />
                    )}
                </div>
                <div>
                    <h3 className={clsx(
                        'font-display font-semibold',
                        isDark ? 'text-white' : 'text-slate-900'
                    )}>
                        Agent Companion
                    </h3>
                    <p className={clsx(
                        'text-xs flex items-center gap-1.5',
                        isProcessing ? 'text-brand-400 font-medium' : 'text-emerald-500'
                    )}>
                        <span className={clsx(
                            'inline-block w-2 h-2 rounded-full',
                            isProcessing ? 'bg-brand-400 animate-pulse' : 'bg-emerald-500'
                        )} />
                        {isProcessing ? 'Thinking...' : 'Ready'}
                    </p>
                </div>
            </div>

            {/* Messages */}
            <div id="chat-messages" className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Welcome Message with Quick Actions */}
                {messages.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={clsx(
                            'rounded-2xl p-4 border',
                            isDark
                                ? 'bg-surface-800/50 border-surface-700/50'
                                : 'bg-white border-slate-200 shadow-sm'
                        )}
                    >
                        <p className={clsx(
                            'text-sm mb-4',
                            isDark ? 'text-slate-300' : 'text-slate-600'
                        )}>
                            Welcome to Concierto Migrate. I am your Agentic Assistant. How can I help you today?
                        </p>
                        <div className="space-y-2">
                            <button
                                onClick={() => handleQuickAction('discovery')}
                                className={clsx(
                                    'w-full flex items-center gap-3 text-sm px-4 py-3 rounded-xl transition-all border',
                                    isDark
                                        ? 'bg-brand-500/10 text-brand-400 border-brand-500/30 hover:bg-brand-500/20'
                                        : 'bg-brand-50 text-brand-700 border-brand-100 hover:bg-brand-100'
                                )}
                            >
                                <Search className="w-4 h-4" strokeWidth={1.5} />
                                Start Discovery
                            </button>
                            <button
                                onClick={() => handleQuickAction('assess')}
                                className={clsx(
                                    'w-full flex items-center gap-3 text-sm px-4 py-3 rounded-xl transition-all border',
                                    isDark
                                        ? 'bg-surface-700/50 text-slate-300 border-surface-600 hover:bg-surface-700'
                                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                                )}
                            >
                                <BarChart3 className="w-4 h-4" strokeWidth={1.5} />
                                Review Assessments
                            </button>
                            <button
                                onClick={() => handleQuickAction('execute')}
                                className={clsx(
                                    'w-full flex items-center gap-3 text-sm px-4 py-3 rounded-xl transition-all border',
                                    isDark
                                        ? 'bg-surface-700/50 text-slate-300 border-surface-600 hover:bg-surface-700'
                                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                                )}
                            >
                                <Play className="w-4 h-4" strokeWidth={1.5} />
                                Check Migrations
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Chat Messages */}
                {messages.map((msg, index) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className={clsx(
                            'rounded-2xl p-4 max-w-[90%] shadow-sm transition-all duration-300',
                            msg.sender === 'user'
                                ? 'bg-gradient-to-br from-brand-500 to-brand-600 text-white ml-auto rounded-tr-sm'
                                : isDark
                                    ? 'bg-surface-800 text-slate-200 border border-surface-700/50 rounded-tl-sm'
                                    : 'bg-white text-slate-800 border border-slate-200 shadow-sm rounded-tl-sm'
                        )}
                    >
                        <p className="text-sm leading-relaxed">{msg.text}</p>

                        {/* Render Rich Component if present */}
                        {msg.component && (
                            <div className="mt-3">
                                {msg.component}
                            </div>
                        )}

                        <span className={clsx(
                            'text-[10px] mt-2 block',
                            msg.sender === 'user'
                                ? 'text-brand-200'
                                : isDark ? 'text-slate-500' : 'text-slate-400'
                        )}>
                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </motion.div>
                ))}

                {/* Typing Indicator */}
                {isProcessing && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={clsx(
                            'rounded-2xl p-4 w-20 border shadow-sm',
                            isDark
                                ? 'bg-surface-800 border-surface-700/50'
                                : 'bg-white border-slate-200'
                        )}
                    >
                        <div className="flex space-x-1.5 justify-center">
                            <motion.div
                                animate={{ y: [0, -4, 0] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                                className="w-2 h-2 bg-brand-400 rounded-full"
                            />
                            <motion.div
                                animate={{ y: [0, -4, 0] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                                className="w-2 h-2 bg-brand-400 rounded-full"
                            />
                            <motion.div
                                animate={{ y: [0, -4, 0] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                                className="w-2 h-2 bg-brand-400 rounded-full"
                            />
                        </div>
                    </motion.div>
                )}

                <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className={clsx(
                'p-4 border-t',
                isDark ? 'border-surface-700/50 bg-surface-850/50' : 'border-slate-200 bg-white/50'
            )}>
                <div className="flex gap-2">
                    <input
                        type="text"
                        id="chat-input"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type a command..."
                        className={clsx(
                            'flex-1 px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-brand-500/30 transition-all',
                            isDark
                                ? 'bg-surface-700 text-white border-surface-600 placeholder-slate-500 focus:border-brand-500'
                                : 'bg-white text-slate-900 border-slate-300 placeholder-slate-400 focus:border-brand-500 shadow-sm'
                        )}
                    />
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSend}
                        className={clsx(
                            'w-11 h-11 flex items-center justify-center rounded-xl transition-colors shrink-0',
                            'bg-gradient-to-br from-brand-500 to-brand-600 text-white',
                            'shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40'
                        )}
                    >
                        <Send className="w-4 h-4" strokeWidth={2} />
                    </motion.button>
                </div>
            </div>
        </aside>
    );
};
