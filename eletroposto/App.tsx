import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Mail, Bell, Moon, Sun, ChevronDown, ChevronRight, ChevronLeft, Menu, Monitor, Briefcase, User, Smartphone } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { InvestmentScreen } from './components/screens/InvestmentScreen';
import { ChargingScreen } from './components/screens/ChargingScreen';
import { SavedSimulationsScreen } from './components/screens/SavedSimulationsScreen';
import { MarketOpportunitiesScreen } from './components/screens/MarketOpportunitiesScreen';
import { MapFotusScreen } from './components/screens/MapFotusScreen';
import { PumpControlScreen } from './components/screens/PumpControlScreen';
import { IntegratorPumpsScreen } from './components/screens/IntegratorPumpsScreen';
import { IntegratorProfileScreen } from './components/screens/IntegratorProfileScreen';
import { PlatformRoleScreen } from './components/screens/PlatformRoleScreen';
import { InsightsScreen } from './components/screens/InsightsScreen';
import { OcppAdmin } from './src/OcppAdmin';
import { LoginScreen } from './components/screens/LoginScreen';

import { supabase, isSupabaseConfigured } from './supabaseClient';

// Mock screens for new sites
const ClientChargeScreen = () => <div className="p-8 text-center text-slate-500 bg-white rounded-[2rem] shadow-sm min-h-[400px] flex items-center justify-center">Escanear QR Code e Pagar (Em desenvolvimento)</div>;
const ClientProfileScreen = () => <div className="p-8 text-center text-slate-500 bg-white rounded-[2rem] shadow-sm min-h-[400px] flex items-center justify-center">Perfil do Cliente - Saldo e Dicas (Em desenvolvimento)</div>;

const SITES = [
  { id: 'site1', label: 'Site Principal', icon: Monitor },
  { id: 'site2', label: 'Portal Fotus', icon: Briefcase },
  { id: 'site3', label: 'Portal do Integrador', icon: User },
  { id: 'site4', label: 'App Cliente Final', icon: Smartphone }
];

const App: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [loading, setLoading] = useState(true);

  const [activeSite, setActiveSite] = useState('site1');
  const [activeTab, setActiveTab] = useState('investment');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for existing session on mount
    const checkSession = async () => {
      try {
        if (isSupabaseConfigured) {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            setUser(session.user);
            setIsGuest(false);
            setLoading(false);
            return;
          }
        }
        // Check if it was a guest session
        const guestStatus = localStorage.getItem('fotus_is_guest');
        if (guestStatus === 'true') {
          setUser({ email: 'convidado@fotus.com.br', role: 'guest' });
          setIsGuest(true);
        }
      } catch (error) {
        console.error('Error checking session:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSession();

    if (!isSupabaseConfigured) return;

    // Listen for auth changes (only when Supabase is configured)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        setIsGuest(false);
        localStorage.removeItem('fotus_is_guest');
      } else if (!isGuest) {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [isGuest]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSiteChange = (siteId: string) => {
    setActiveSite(siteId);
    // Set default tab for each site
    if (siteId === 'site1') setActiveTab('investment');
    if (siteId === 'site2') setActiveTab('ocpp_fotus');
    if (siteId === 'site3') setActiveTab('integrator_pumps');
    if (siteId === 'site4') setActiveTab('client_charge');
  };

  const renderScreen = () => {
    switch (activeTab) {
      // Site 1
      case 'investment': return <InvestmentScreen user={user} isGuest={isGuest} onNavigate={setActiveTab} />;
      case 'platform_role': return <PlatformRoleScreen />;
      case 'insights': return <InsightsScreen />;
      case 'charging': return <ChargingScreen />;
      case 'market_opportunities': return <MarketOpportunitiesScreen />;
      case 'saved': return <SavedSimulationsScreen user={user} isGuest={isGuest} />;

      // Site 2
      case 'ocpp_fotus': return <OcppAdmin />;
      case 'map_fotus': return <MapFotusScreen />;
      case 'pump_control': return <PumpControlScreen />;

      // Site 3
      case 'integrator_pumps': return <IntegratorPumpsScreen />;
      case 'integrator_profile': return <IntegratorProfileScreen />;
      case 'ocpp_integrator': return <OcppAdmin />; // Reusing OCPP Admin for now

      // Site 4
      case 'client_charge': return <ClientChargeScreen />;
      case 'client_profile': return <ClientProfileScreen />;

      default: return <InvestmentScreen user={user} isGuest={isGuest} onNavigate={setActiveTab} />;
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setIsGuest(false);
    localStorage.removeItem('fotus_is_guest');
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full mix-blend-multiply filter blur-[80px] animate-blob bg-fotusblue opacity-10"></div>
          <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full mix-blend-multiply filter blur-[80px] animate-blob animation-delay-2000 bg-fotusorange opacity-10"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col items-center"
        >
          <img
            src="https://res.cloudinary.com/ddtpuucfi/image/upload/v1776090873/CHARGE_4_dif40t.png"
            alt="Fotus Charge"
            className="w-64 object-contain drop-shadow-2xl mb-8"
          />
          <div className="w-48 h-1 bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-fotusorange"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen onLogin={(userData, guest) => {
      setUser(userData);
      setIsGuest(guest);
      if (guest) {
        localStorage.setItem('fotus_is_guest', 'true');
      }
    }} />;
  }

  return (
    <div className={`min-h-screen w-full relative overflow-x-hidden flex flex-col transition-colors duration-500 ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-[#eef2f6] text-slate-800'}`}>

      {/* Floating Profile & Site Switcher */}
      <div className="fixed top-6 right-8 z-50 flex items-center gap-4 print:hidden">
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`flex items-center gap-2 p-2 rounded-full border backdrop-blur-md shadow-sm transition-colors ${isDarkMode ? 'bg-white/10 border-white/20 hover:bg-white/20' : 'bg-white/80 border-slate-200 hover:bg-white'}`}
          >
            <ChevronDown size={20} className={`${isDarkMode ? 'text-slate-300' : 'text-slate-500'} transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className={`absolute right-0 mt-2 w-64 rounded-2xl shadow-xl border overflow-hidden z-50 backdrop-blur-xl ${isDarkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-white/90 border-slate-100'}`}
              >
                <div className={`p-4 border-b ${isDarkMode ? 'border-slate-700 bg-slate-800/50' : 'border-slate-100 bg-slate-50/50'}`}>
                  <p className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{user?.email || 'Usuário'}</p>
                  <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{isGuest ? 'Convidado' : 'Administrador'}</p>
                </div>
                <div className="p-2">
                  <p className={`text-xs font-bold uppercase tracking-wider px-3 py-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-400'}`}>Alternar Ambiente</p>
                  {SITES.map(site => {
                    const Icon = site.icon;
                    return (
                      <button
                        key={site.id}
                        onClick={() => {
                          handleSiteChange(site.id);
                          setIsMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeSite === site.id
                          ? 'bg-fotusblue/10 text-fotusblue'
                          : isDarkMode ? 'text-slate-300 hover:bg-slate-700/50' : 'text-slate-600 hover:bg-slate-50'
                          }`}
                      >
                        <Icon size={16} className={activeSite === site.id ? 'text-fotusblue' : 'text-slate-400'} />
                        {site.label}
                        {activeSite === site.id && (
                          <div className="ml-auto w-1.5 h-1.5 rounded-full bg-fotusblue" />
                        )}
                      </button>
                    );
                  })}
                </div>
                <div className={`p-2 border-t ${isDarkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                  <button
                    onClick={handleLogout}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-red-500 hover:bg-red-50 ${isDarkMode ? 'hover:bg-red-900/20' : ''}`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                    Sair da Conta
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative pt-4">
        {/* Floating Open Button (Visible only when sidebar is closed) */}
        {!isSidebarOpen && (
          <button
            onClick={() => setIsSidebarOpen(true)}
            className={`absolute top-6 left-6 z-50 flex items-center justify-center w-12 h-12 rounded-full shadow-lg backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] border ${isDarkMode ? 'bg-slate-800/80 border-slate-700 text-white hover:bg-slate-700' : 'bg-white/80 border-white/60 text-slate-700 hover:bg-white'} hover:scale-105 active:scale-95`}
          >
            <Menu size={24} />
          </button>
        )}

        {/* Left Sidebar */}
        <div className={`transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isSidebarOpen ? 'w-32 translate-x-0 ml-4 mr-2 opacity-100' : 'w-0 -translate-x-full ml-0 mr-0 opacity-0'} rounded-3xl flex-shrink-0 flex flex-col items-center py-6 z-40 shadow-[0_8px_32px_rgba(0,0,0,0.05)] backdrop-blur-2xl print:hidden relative ${isDarkMode ? 'bg-slate-900/60 border border-white/10' : 'bg-white/60 border border-white/40'}`}>

          {/* Modern Toggle Button (Inside Toolbar) */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className={`absolute top-6 right-4 z-50 flex items-center justify-center w-8 h-8 rounded-full shadow-sm transition-all duration-300 border ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'} hover:scale-110 active:scale-95`}
          >
            <ChevronLeft size={18} />
          </button>

          <div className="mb-8 px-2 mt-8">
            <img
              src="https://res.cloudinary.com/ddtpuucfi/image/upload/v1776090873/CHARGE_4_dif40t.png"
              alt="Fotus"
              className="w-24 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <Sidebar
            activeSite={activeSite}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          {/* Dark Mode Toggle at bottom of sidebar */}
          <div className={`mt-auto flex flex-col gap-2 rounded-full p-1 border ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50/50 border-slate-200'}`}>
            <button
              onClick={() => setIsDarkMode(false)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${!isDarkMode ? 'bg-white text-fotusorange shadow-sm' : 'text-slate-400 hover:text-slate-300'}`}
            >
              <Sun size={18} />
            </button>
            <button
              onClick={() => setIsDarkMode(true)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isDarkMode ? 'bg-slate-700 text-fotusorange shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <Moon size={18} />
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <main className={`flex-1 flex flex-col py-8 pr-8 overflow-hidden relative print:p-0 print:overflow-visible transition-all duration-500 ${isSidebarOpen ? 'pl-4' : 'pl-24'}`}>
          {/* Ambient Background for Liquid Glass Effect */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 print:hidden">
            <div className={`absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full mix-blend-multiply filter blur-[80px] animate-blob ${isDarkMode ? 'bg-fotusblue opacity-30' : 'bg-blue-300 opacity-60'}`}></div>
            <div className={`absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full mix-blend-multiply filter blur-[80px] animate-blob animation-delay-2000 ${isDarkMode ? 'bg-fotusorange opacity-30' : 'bg-orange-300 opacity-60'}`}></div>
            <div className={`absolute bottom-[-20%] left-[20%] w-[40vw] h-[40vw] rounded-full mix-blend-multiply filter blur-[80px] animate-blob animation-delay-4000 ${isDarkMode ? 'bg-purple-500 opacity-30' : 'bg-purple-300 opacity-60'}`}></div>
          </div>

          {/* Content Wrapper */}
          <div className={`flex-1 overflow-y-auto custom-scrollbar rounded-[2.5rem] border shadow-[0_8px_32px_rgba(0,0,0,0.05)] p-6 relative z-10 backdrop-blur-2xl print:overflow-visible print:p-0 print:border-none print:shadow-none print:bg-transparent ${isDarkMode ? 'bg-slate-900/60 border-white/10' : 'bg-white/60 border-white/40'}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
                className="h-full"
              >
                {renderScreen()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;