/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { PhoneFrame } from './components/PhoneFrame';

// Views
import { AuthScreen } from './components/views/AuthScreen';
import { HomeScreen } from './components/views/HomeScreen';
import { FindNannyScreen } from './components/views/FindNannyScreen';
import { BookingFormScreen } from './components/views/BookingFormScreen';
import { Dashboards } from './components/views/Dashboards';
import { AdminPanelScreen } from './components/views/AdminPanelScreen';
import { ChatScreen } from './components/views/ChatScreen';

import { FAQS } from './data/mockData';
import { 
  Home, Search, CalendarPlus, User, MessageCircle, ShieldAlert,
  Bell, Globe, Moon, Sun, HelpCircle, LogOut, Heart, AlertCircle, Sparkles
} from 'lucide-react';

function AppContent() {
  const { 
    currentUser, 
    activeRole, 
    switchRole, 
    logout, 
    language,
    toggleLanguage, 
    isDarkMode, 
    toggleDarkMode,
    notifications,
    clearNotifications
  } = useApp();

  const [activeTab, setActiveTab] = useState<string>('home');
  const [showNotifications, setShowNotifications] = useState(false);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // Extra data passing for deep linking between views
  const [navigationExtra, setNavigationExtra] = useState<any>(null);

  const handleDeepNavigation = (view: string, extraData?: any) => {
    setNavigationExtra(extraData);
    setActiveTab(view);
  };

  // Language translation helper dictionary
  const getTranslation = (key: string) => {
    const dictionary: Record<string, Record<'en' | 'hi' | 'es', string>> = {
      tagline: {
        en: 'Friendly, trusted & CPR-certified elite childcare close to you.',
        hi: 'आपके नजदीक मित्रवत, विश्वसनीय और सीपीआर-प्रमाणित विशिष्ट बाल देखभाल।',
        es: 'Cuidado infantil de élite amigable, confiable y certificado por CPR cerca de usted.'
      },
      needHelp: {
        en: 'Need Immediate Support?',
        hi: 'क्या आपको तत्काल सहायता चाहिए?',
        es: '¿Necesita soporte inmediato?'
      },
      securityLock: {
        en: 'All accounts undergo Aadhaar identity background verification checks by Admin.',
        hi: 'एडमिन द्वारा सभी खातों का आधार पहचान पृष्ठभूमि सत्यापन परीक्षण किया जाता है।',
        es: 'Todas las cuentas se someten a verificaciones de antecedentes de identidad de Aadhaar por parte del administrador.'
      }
    };
    return dictionary[key]?.[language] || key;
  };

  // Render content depending on activeTab
  const renderTabContent = () => {
    if (!currentUser) {
      return <AuthScreen />;
    }

    switch (activeTab) {
      case 'home':
        return <HomeScreen onNavigate={handleDeepNavigation} />;
      case 'find_nanny':
        return (
          <FindNannyScreen 
            onNavigate={handleDeepNavigation} 
            initialSearch={navigationExtra?.search || ''}
            initialSelectedNannyId={navigationExtra?.selectedNannyId || ''}
          />
        );
      case 'booking':
        return (
          <BookingFormScreen 
            onNavigate={(view) => {
              setNavigationExtra(null);
              setActiveTab(view);
            }} 
            selectedNanny={navigationExtra?.nanny || null}
            selectedServicePreset={navigationExtra?.service || ''}
            selectedPackageName={navigationExtra?.packageName || ''}
          />
        );
      case 'dashboard':
        return <Dashboards onNavigate={handleDeepNavigation} />;
      case 'chat':
        return <ChatScreen initialTargetNannyId={navigationExtra?.nannyId || ''} />;
      case 'admin':
        return <AdminPanelScreen />;
      default:
        return <HomeScreen onNavigate={handleDeepNavigation} />;
    }
  };

  return (
    <PhoneFrame activeRole={activeRole} onRoleSwitch={switchRole}>
      <div className="flex flex-col min-h-full pb-16 relative">
        
        {/* APP HEADER */}
        {currentUser && (
          <header className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-800">
            {/* Soft branding logo */}
            <div className="flex items-center gap-1">
              <span className="text-xl">☀️</span>
              <strong className="font-display font-black text-slate-800 dark:text-white text-base">
                Nanny Child Care
              </strong>
            </div>

            {/* In-app Utilities */}
            <div className="flex items-center gap-2">
              
              {/* Notifications Log Toggle */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(prev => !prev)}
                  className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border hover:bg-slate-100 relative text-slate-500"
                  title="System alerts logs"
                >
                  <Bell className="w-4 h-4" />
                  {notifications.some(n => !n.read) && (
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                  )}
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 border border-slate-100 rounded-xl shadow-xl p-3 z-50 text-xs text-slate-700">
                    <div className="flex justify-between items-center mb-2 pb-1 border-b">
                      <strong className="font-bold text-slate-800 dark:text-slate-100">Live push log notifications</strong>
                      <button 
                        onClick={clearNotifications}
                        className="text-[10px] text-sky-600 hover:underline font-bold"
                      >
                        Clear
                      </button>
                    </div>
                    {notifications.length === 0 ? (
                      <p className="text-slate-400 py-4 text-center">No new notifications in-stream.</p>
                    ) : (
                      <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                        {notifications.map(n => (
                          <div key={n.id} className="p-1.5 bg-slate-50 dark:bg-slate-900 rounded-lg">
                            <p className="font-medium text-slate-700 dark:text-slate-300 leading-tight">{n.text}</p>
                            <span className="text-[9px] text-slate-400 mt-1 block">{n.time}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Language Switch */}
              <button
                onClick={toggleLanguage}
                className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border text-xs font-semibold hover:bg-slate-100 text-slate-500 flex items-center gap-1"
                title="Change language preset"
              >
                <Globe className="w-3.5 h-3.5" />
                <span className="uppercase text-[10px]">{language}</span>
              </button>

              {/* Theme toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border hover:bg-slate-100 text-slate-500"
                title="Dark theme override"
              >
                {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5" />}
              </button>

              {/* Quick Log out */}
              <button
                onClick={logout}
                className="p-1.5 text-rose-500 hover:text-rose-700"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </header>
        )}

        {/* SECURE SUB-VIEW SHEETS */}
        <main className="flex-1 flex flex-col pt-3">
          {renderTabContent()}
        </main>

        {/* COLLAPSIBLE FAQ SUPPORT BAR (Only visible inside home/dashboard for helpful guides) */}
        {currentUser && (activeTab === 'home' || activeTab === 'dashboard') && (
          <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white flex items-center gap-1.5">
              <HelpCircle className="w-5 h-5 text-primary-blue" />
              <span>Safety FAQ & Info Center</span>
            </h3>

            <div className="space-y-3">
              {FAQS.map((faq, index) => {
                const isExpanded = expandedFaqIndex === index;
                return (
                  <div 
                    key={index} 
                    className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-50 dark:border-slate-800 overflow-hidden text-xs transition-all shadow-2xs"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedFaqIndex(isExpanded ? null : index)}
                      className="w-full p-4 text-left font-extrabold flex justify-between items-center text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      <span className="pr-4 leading-snug">{faq.q}</span>
                      <span className="text-dark-olive dark:text-accent-lavender text-xl leading-none font-bold">{isExpanded ? '−' : '+'}</span>
                    </button>
                    {isExpanded && (
                      <p className="p-4 bg-warm-beige/20 dark:bg-slate-950 text-dark-olive dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-800 self-stretch">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* GENERAL PLATFORM SAFE FOOTER DECLARATION */}
        <div className="mt-6 text-center text-[10px] text-slate-400 space-y-2 py-4">
          <p className="font-semibold uppercase tracking-widest text-[9px] text-dark-olive">
            {getTranslation('securityLock')}
          </p>
          <p>
            © 2026 Nanny Child Care Inc. All escrow bank balances securely guaranteed. Emergency responders coordinate directly with platform HQs.
          </p>
        </div>

        {/* MOBILE NAVIGATION TAB BAR */}
        {currentUser && (
          <nav className="fixed bottom-0 left-0 right-0 max-w-[410px] mx-auto bg-warm-beige/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-primary-sage/25 dark:border-slate-800 p-2.5 flex justify-around items-center z-45 shadow-[0_-5px_25px_rgba(141,181,150,0.15)] rounded-t-[2.2rem] select-none">
            <button
              onClick={() => handleDeepNavigation('home')}
              className={`flex flex-col items-center gap-1 text-[10.5px] font-bold pb-1 transition-all ${
                activeTab === 'home' ? 'text-dark-olive dark:text-primary-sage scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>

            <button
              onClick={() => handleDeepNavigation('find_nanny')}
              className={`flex flex-col items-center gap-1 text-[10.5px] font-bold pb-1 transition-all ${
                activeTab === 'find_nanny' ? 'text-dark-olive dark:text-primary-sage scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Search className="w-5 h-5" />
              <span>Find Nanny</span>
            </button>

            <button
              onClick={() => handleDeepNavigation('booking')}
              className={`flex flex-col items-center gap-1 text-[10.5px] font-bold pb-1 transition-all ${
                activeTab === 'booking' ? 'text-dark-olive dark:text-accent-pink scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <CalendarPlus className="w-5 h-5" />
              <span>Book Care</span>
            </button>

            <button
              onClick={() => handleDeepNavigation('dashboard')}
              className={`flex flex-col items-center gap-1 text-[10.5px] font-bold pb-1 transition-all ${
                activeTab === 'dashboard' ? 'text-dark-olive dark:text-primary-sage scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <User className="w-5 h-5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => handleDeepNavigation('chat')}
              className={`flex flex-col items-center gap-1 text-[10.5px] font-bold pb-1 transition-all ${
                activeTab === 'chat' ? 'text-dark-olive dark:text-primary-sage scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat</span>
            </button>

            {/* Admin toggle if role is admin */}
            {currentUser.role === 'admin' && (
              <button
                onClick={() => handleDeepNavigation('admin')}
                className={`flex flex-col items-center gap-1 text-[10.5px] font-bold pb-1 transition-all ${
                  activeTab === 'admin' ? 'text-purple-600 dark:text-purple-400 scale-105' : 'text-slate-400'
                }`}
              >
                <ShieldAlert className="w-5 h-5" />
                <span>Admin</span>
              </button>
            )}
          </nav>
        )}
      </div>
    </PhoneFrame>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
