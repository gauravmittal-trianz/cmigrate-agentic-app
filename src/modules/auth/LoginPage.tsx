import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import { useTheme } from '../../contexts/ThemeContext';

const VALID_USERNAME = 'migrate-agentic-UI@trianz.com';
const VALID_PASSWORD = 'DEMO123!';

export const LoginPage = () => {
    const navigate = useNavigate();
    const login = useAppStore(state => state.login);
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        setTimeout(() => {
            if (email === VALID_USERNAME && password === VALID_PASSWORD) {
                login(email);
                setLoading(false);
                navigate('/');
            } else {
                setError('Invalid username or password');
                setLoading(false);
            }
        }, 1000);
    };

    return (
        <div className={`min-h-screen flex transition-colors duration-500 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
            {/* Left Side - Gradient Background with Cloud Image */}
            <div className={`hidden lg:flex lg:w-1/2 relative overflow-hidden transition-all duration-500 ${isDark ? 'border-r border-slate-800' : ''
                }`}>
                {/* Gradient Background */}
                <div className={`absolute inset-0 transition-opacity duration-500 ${isDark ? 'bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900' : 'bg-gradient-to-br from-blue-100 via-orange-50 to-blue-200'
                    }`}>
                    {/* Animated Light Streaks */}
                    <div className="absolute top-0 right-0 w-full h-full">
                        <svg className="w-full h-full" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice">
                            <defs>
                                <linearGradient id="streak1" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                                    <stop offset="50%" stopColor={isDark ? "rgba(59,130,246,0.2)" : "rgba(255,200,150,0.4)"} />
                                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                                </linearGradient>
                                <linearGradient id="streak2" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                                    <stop offset="50%" stopColor={isDark ? "rgba(147,197,253,0.1)" : "rgba(200,220,255,0.5)"} />
                                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                                </linearGradient>
                            </defs>
                            {/* Light streaks */}
                            <motion.path
                                animate={{ d: ["M0,400 Q200,300 400,350 T800,200", "M0,450 Q200,350 400,400 T800,250", "M0,400 Q200,300 400,350 T800,200"] }}
                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                d="M0,400 Q200,300 400,350 T800,200"
                                stroke="url(#streak1)"
                                strokeWidth="80"
                                fill="none"
                                opacity={isDark ? "0.3" : "0.6"}
                            />
                            <motion.path
                                animate={{ d: ["M0,500 Q300,400 500,450 T800,300", "M0,550 Q300,450 500,500 T800,350", "M0,500 Q300,400 500,450 T800,300"] }}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                d="M0,500 Q300,400 500,450 T800,300"
                                stroke="url(#streak2)"
                                strokeWidth="60"
                                fill="none"
                                opacity={isDark ? "0.2" : "0.5"}
                            />
                        </svg>
                    </div>
                </div>

                {/* Cloud Server Illustration */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="relative"
                    >
                        {/* Simple Cloud Server Icon */}
                        <svg className={`w-80 h-80 transition-colors duration-500 ${isDark ? 'text-blue-400' : 'text-blue-500'}`} viewBox="0 0 200 200">
                            {/* Server Stack */}
                            <rect x="50" y="80" width="100" height="90" rx="8" fill="currentColor" opacity={isDark ? "0.4" : "0.9"} />
                            <rect x="55" y="85" width="90" height="20" rx="4" fill={isDark ? "#1e293b" : "#0284c7"} />
                            <rect x="55" y="110" width="90" height="20" rx="4" fill={isDark ? "#1e293b" : "#0284c7"} />
                            <rect x="55" y="135" width="90" height="20" rx="4" fill={isDark ? "#1e293b" : "#0284c7"} />
                            {/* Server lights */}
                            <circle cx="70" cy="95" r="3" fill="#22c55e" />
                            <circle cx="80" cy="95" r="3" fill="#22c55e" />
                            <circle cx="70" cy="120" r="3" fill="#22c55e" />
                            <circle cx="80" cy="120" r="3" fill="#22c55e" />
                            <circle cx="70" cy="145" r="3" fill="#22c55e" />
                            <circle cx="80" cy="145" r="3" fill="#f97316" />
                            {/* Cloud */}
                            <path d="M60,75 Q60,50 85,50 Q95,35 115,45 Q145,40 145,65 Q160,65 160,80 L40,80 Q40,65 60,65 Q60,75 60,75" fill="currentColor" opacity={isDark ? "0.3" : "0.8"} />
                            {/* Upload arrow */}
                            <path d="M100,55 L100,75 M90,65 L100,55 L110,65" stroke={isDark ? "#60a5fa" : "white"} strokeWidth="3" fill="none" strokeLinecap="round" />
                        </svg>
                    </motion.div>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className={`w-full lg:w-1/2 flex items-center justify-center p-8 transition-colors duration-500 ${isDark ? 'bg-slate-900' : 'bg-gradient-to-br from-slate-50 to-blue-50'
                }`}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl p-10 w-full max-w-md border transition-all duration-500 ${isDark ? 'bg-slate-800/50 border-slate-700 shadow-2xl backdrop-blur-md' : 'bg-white border-blue-100 shadow-xl'
                        }`}
                    style={!isDark ? {
                        boxShadow: '0 4px 40px rgba(59, 130, 246, 0.1), inset 0 0 0 1px rgba(59, 130, 246, 0.1)'
                    } : {}}
                >
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className={`text-3xl font-bold mb-2 transition-colors ${isDark ? 'text-white' : 'text-slate-800'}`}>Concierto</h1>
                        <p className={`text-xs tracking-[0.15em] font-medium transition-colors ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            MIGRATE | MODERNIZE | MANAGE | MAXIMIZE | INSIGHTS & AGENTIC AI
                        </p>
                    </div>

                    {/* Welcome Text */}
                    <div className="text-center mb-8">
                        <h2 className={`text-2xl font-bold transition-colors ${isDark ? 'text-white' : 'text-slate-800'}`}>Welcome to Concierto Migrate</h2>
                        <p className={`text-sm mt-2 transition-colors ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Please enter your details below</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className={`mb-4 p-3 border rounded-lg text-sm text-center transition-colors ${isDark ? 'bg-red-900/20 border-red-800 text-red-400' : 'bg-red-50 border-red-200 text-red-600'
                            }`}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <label className={`block text-sm font-medium mb-2 transition-colors ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                Username <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`w-full px-4 py-3 rounded-lg outline-none transition-all ${isDark
                                        ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500'
                                        : 'bg-white border-slate-300 text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500'
                                    }`}
                                placeholder="Enter Username"
                            />
                        </div>

                        <div>
                            <label className={`block text-sm font-medium mb-2 transition-colors ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={`w-full px-4 py-3 rounded-lg outline-none transition-all pr-12 ${isDark
                                            ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500'
                                            : 'bg-white border-slate-300 text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500'
                                        }`}
                                    placeholder="Enter Password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                >
                                    {showPassword ? (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className="text-right">
                            <a href="#" className="text-sm text-blue-500 hover:text-blue-600 font-medium transition-colors">
                                Forgot Password?
                            </a>
                        </div>

                        <button
                            disabled={loading}
                            className={`w-full rounded-lg py-3.5 font-semibold transition-all disabled:opacity-70 ${isDark ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/20' : 'bg-blue-900 hover:bg-blue-800 text-white shadow-md'
                                }`}
                        >
                            {loading ? 'Authenticating...' : 'Login'}
                        </button>
                    </form>

                    {/* Footer */}
                    <div className={`flex items-center justify-between mt-8 pt-6 border-t transition-colors ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
                        <a href="#" className={`text-sm hover:text-blue-500 underline transition-colors ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                            Terms of Use
                        </a>
                        <p className={`text-xs transition-colors ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                            Copyright © 2025 Concierto, All rights reserved.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
