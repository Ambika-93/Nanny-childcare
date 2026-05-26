/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, Users, Receipt, ShieldCheck, AlertOctagon, 
  Trash2, Check, X, RefreshCw, BarChart3, HelpCircle
} from 'lucide-react';
import { UserRole } from '../../types';

export const AdminPanelScreen: React.FC = () => {
  const { 
    nannies, 
    bookings, 
    complaints, 
    resolveComplaint, 
    verifyCPRCertificate, 
    verifyBackgroundBadge,
    deleteUser, 
    isDarkMode,
    addNotification
  } = useApp();

  const [activeTab, setActiveTab] = useState<'users' | 'certificates' | 'complaints' | 'revenue'>('users');

  // Calculates financial revenue totals (10% platform commission)
  const totalGrossRevenue = bookings
    .filter(b => b.status === 'completed')
    .reduce((sum, b) => sum + b.totalAmount, 0);
  
  const platformEarningsNetCommision = Math.round(totalGrossRevenue * 0.1);

  // Stats
  const totalPendingCertificates = nannies.filter(n => n.cprVerifiedState === 'pending').length;
  const totalOpenComplaints = complaints.filter(c => c.status === 'pending').length;

  return (
    <div className="space-y-6 py-2">
      
      {/* Platform Title banner */}
      <div className="p-4 bg-purple-900 text-white rounded-2xl shadow-md border border-purple-800 space-y-1 relative overflow-hidden">
        {/* Decorative corner circles */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full"></div>
        
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-purple-300" />
          <span className="font-display tracking-widest text-[10px] uppercase font-black text-purple-200">Executive HQ</span>
        </div>
        <h2 className="font-display font-black text-xl text-white">Administrative Control Panel</h2>
        <p className="text-[10.5px] text-purple-200">Audit KYC credentials, track network revenue, and regulate incident reports.</p>
      </div>

      {/* Mini Stats Badges */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold font-display">
        <div className="bg-slate-50 border p-2.5 rounded-lg dark:bg-slate-800 dark:border-slate-700">
          <span className="text-slate-400 block text-[9px] uppercase">Net Revenue</span>
          <strong className="text-emerald-600 block text-sm mt-0.5">₹{platformEarningsNetCommision}</strong>
        </div>
        <button
          onClick={() => setActiveTab('certificates')}
          className={`border p-2.5 rounded-lg transition-all ${
            totalPendingCertificates > 0 
              ? 'bg-amber-50 border-amber-300 text-amber-800 animate-pulse' 
              : 'bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-500'
          }`}
        >
          <span className="text-slate-400 block text-[9px] uppercase">KYC Audits</span>
          <strong className="block text-sm mt-0.5">{totalPendingCertificates} Pend</strong>
        </button>
        <button
          onClick={() => setActiveTab('complaints')}
          className={`border p-2.5 rounded-lg transition-all ${
            totalOpenComplaints > 0 
              ? 'bg-rose-50 border-rose-300 text-rose-850' 
              : 'bg-slate-50 dark:bg-slate-800 dark:border-slate-700 text-slate-500'
          }`}
        >
          <span className="text-slate-400 block text-[9px] uppercase">Complaints</span>
          <strong className="block text-sm mt-0.5">{totalOpenComplaints} Open</strong>
        </button>
      </div>

      {/* Segmented control tabs */}
      <div className="flex border-b border-slate-200/50 dark:border-slate-800 text-xs">
        {(['users', 'certificates', 'complaints', 'revenue'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 pb-2 font-black uppercase text-[10px] tracking-widest text-center transition-all cursor-pointer ${
              activeTab === tab 
                ? 'text-purple-600 border-b-2 border-purple-500 font-extrabold' 
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TAB SHEETS */}

      {/* Tab: Users & Nannies database manager */}
      {activeTab === 'users' && (
        <div className="space-y-3">
          <h3 className="font-display font-bold text-sm text-slate-700 dark:text-slate-200">Provider Database Directory</h3>
          <div className="space-y-3">
            {nannies.map(nan => (
              <div
                key={nan.userId}
                className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 p-3 rounded-xl flex items-center justify-between text-xs transition-hover"
              >
                <div className="flex gap-2.5 items-center">
                  <img src={nan.avatar} className="w-10 h-10 rounded-full object-cover border" />
                  <div>
                    <strong className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                      {nan.name}
                      {nan.cprCertified && (
                        <span className="text-[10px] text-emerald-500" title="CPR clinical approved">✓</span>
                      )}
                    </strong>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      Hourly: ₹{nan.hourlyRate}/hr | Exp {nan.experienceYears}y
                    </span>
                    <button
                      onClick={() => verifyBackgroundBadge(nan.userId, !nan.backgroundChecked)}
                      className={`text-[9px] font-bold underline ${nan.backgroundChecked ? 'text-indigo-600' : 'text-slate-400'}`}
                    >
                      {nan.backgroundChecked ? 'Has background badge' : 'Assign Background badge'}
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <button
                    onClick={() => {
                      deleteUser(nan.userId);
                    }}
                    className="p-1.5 text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors border border-rose-100"
                    title="Suspend profile"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: KYC Certificate Auditing */}
      {activeTab === 'certificates' && (
        <div className="space-y-3">
          <h3 className="font-display font-medium text-sm text-slate-700 dark:text-slate-200">CPR Clinical Certificate Audit Box</h3>
          
          {nannies.filter(n => n.cprVerifiedState === 'pending').length === 0 ? (
            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-150 text-center text-slate-400 text-xs">
              All clinical certificate uploads are resolved & audited safe.
            </div>
          ) : (
            <div className="space-y-3">
              {nannies.filter(n => n.cprVerifiedState === 'pending').map(nan => (
                <div key={nan.userId} className="bg-white dark:bg-slate-800 border border-amber-200 p-4 rounded-xl space-y-3">
                  <div className="flex gap-3 items-center">
                    <img src={nan.avatar} className="w-10 h-10 rounded-full object-cover border" />
                    <div>
                      <strong className="text-slate-800 dark:text-slate-100 block font-bold text-xs">{nan.name}</strong>
                      <span className="text-[10px] text-dark-olive hover:underline font-extrabold block">📂 {nan.cprCertificateUrl}</span>
                    </div>
                  </div>

                  <p className="text-[10.5px] text-slate-500 leading-normal">
                    This worker is requesting Pediatric CPR clinical validation to participate in Premium Package 3 placements.
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => verifyCPRCertificate(nan.userId, false)}
                      className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors"
                    >
                      Decline
                    </button>
                    <button
                      onClick={() => verifyCPRCertificate(nan.userId, true)}
                      className="flex-1.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs rounded-lg transition-colors flex items-center justify-center gap-1 shadow-xs"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Approve Certificate</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Complaints Moderation Center */}
      {activeTab === 'complaints' && (
        <div className="space-y-3">
          <h3 className="font-display font-medium text-sm text-slate-700 dark:text-slate-200">Safety Complaint Tickets</h3>
          
          {complaints.length === 0 ? (
            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 text-center text-slate-400 text-xs">
              Platform is running 100% incident-free. No active complaint tickets.
            </div>
          ) : (
            <div className="space-y-3">
              {complaints.map(comp => (
                <div key={comp.id} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 p-4 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">TICKET ID: {comp.id}</span>
                      <strong className="text-slate-800 dark:text-slate-100 block font-bold mt-0.5">
                        Accused: {comp.accusedName}
                      </strong>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                      comp.status === 'pending' ? 'bg-amber-100 text-amber-800 animate-pulse' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {comp.status}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-600 p-2.5 bg-slate-50 dark:bg-slate-900 rounded-lg italic">
                    "{comp.description}"
                  </p>
                  
                  <div className="text-[10px] text-slate-400">
                    Filer: {comp.reporterName} ({comp.reportedRole}) • Filed: {new Date(comp.createdAt).toLocaleDateString()}
                  </div>

                  {comp.status === 'pending' && (
                    <div className="flex gap-2 pt-2 border-t border-slate-50 mt-2">
                      <button
                        onClick={() => resolveComplaint(comp.id, 'dismissed')}
                        className="flex-1 py-1.5 border border-slate-200 text-slate-600 text-xs font-bold rounded-lg"
                      >
                        Dismiss Report
                      </button>
                      <button
                        onClick={() => resolveComplaint(comp.id, 'resolved')}
                        className="flex-1 bg-rose-600 text-white text-xs font-black py-1.5 rounded-lg hover:bg-rose-700 transition"
                      >
                        Resolve Violation
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Premium Platform Revenue */}
      {activeTab === 'revenue' && (
        <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 p-5 rounded-xl space-y-4">
          <div className="text-center space-y-1 pb-4 border-b border-slate-100">
            <span className="text-2xl">📊</span>
            <h4 className="font-display font-black text-lg text-slate-800 dark:text-white">Earnings Analytics Statement</h4>
            <p className="text-xs text-slate-500">10% Platform fee commission escrow tracking</p>
          </div>

          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex justify-between">
              <span>Gross completed care volume:</span>
              <strong className="text-slate-800 dark:text-white">₹{totalGrossRevenue}</strong>
            </div>
            <div className="flex justify-between">
              <span>Standard platform commission (10%):</span>
              <strong className="text-emerald-500 font-bold">₹{platformEarningsNetCommision}</strong>
            </div>
            <div className="flex justify-between border-t border-slate-50 pt-2 font-bold text-slate-800 dark:text-white">
              <span>Net Platform Admin Proceeds:</span>
              <span className="text-emerald-600">₹{platformEarningsNetCommision}</span>
            </div>
          </div>

          <div className="p-3 bg-primary-blue/10 rounded-xl space-y-1 text-[10px] text-slate-500">
            <div className="font-bold flex items-center gap-1 text-slate-700">
              <Receipt className="w-4 h-4 text-emerald-500" />
              <span>Direct Bank Settlements Info</span>
            </div>
            <p>
              Proceeds are settled directly on bank schedules. Nanny payouts are held inside secure escrow accounts till parent release indicators are reported.
            </p>
          </div>
        </div>
      )}

      {/* Cloud Security Rules Summary Section */}
      <div className="p-4 bg-slate-900 border border-slate-800 text-white rounded-xl space-y-2 text-xs relative overflow-hidden">
        {/* Decorative badge lock */}
        <ShieldCheck className="absolute -top-10 -right-10 w-28 h-28 text-slate-800/60" />
        
        <h4 className="font-display font-medium text-slate-200 flex items-center gap-1.5 relative z-10">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Active ABAC Firestore Security Rules
        </h4>
        <p className="text-slate-400 text-[10.5px] leading-relaxed relative z-10">
          Platform enforces Zero-Trust security rules covering 8 Pillars: Role-Based relational sync gates, PII split collections, strict key size enforcement, and Terminal State locks that prevent shadow updates.
        </p>
        <span className="inline-block text-[9.5px] font-mono font-bold text-accent-pink bg-accent-pink/10 px-2.5 py-0.5 rounded border border-accent-pink/25 relative z-10">
          Rules active_version = "2";
        </span>
      </div>
    </div>
  );
};
