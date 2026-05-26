/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Smartphone, Monitor, Shield, Award, CheckCircle2 } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  activeRole: string;
  onRoleSwitch: (role: any) => void;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children, activeRole, onRoleSwitch }) => {
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800 font-sans transition-colors duration-200">
      {/* Platform Utility Info Bar */}
      <div className="bg-slate-900 text-white px-4 py-3 flex flex-wrap items-center justify-between text-xs font-medium gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-display tracking-wide uppercase text-[10px] text-slate-400">Sandbox Database Mode</span>
        </div>
        
        {/* Role Quick-Switch Utilities for Review */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Review Role dashboards:</span>
          <div className="flex bg-slate-800 rounded-lg p-0.5 border border-slate-700">
            <button
              onClick={() => onRoleSwitch('parent')}
              className={`px-2.5 py-1 rounded-md transition-all text-[11px] ${
                activeRole === 'parent' ? 'bg-indigo-500 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              👪 Parent
            </button>
            <button
              onClick={() => onRoleSwitch('nanny')}
              className={`px-2 py-1 rounded-md transition-all text-[11px] ${
                activeRole === 'nanny' ? 'bg-accent-pink text-neutral-800 font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              🍼 Nanny
            </button>
            <button
              onClick={() => onRoleSwitch('admin')}
              className={`px-2 py-1 rounded-md transition-all text-[11px] ${
                activeRole === 'admin' ? 'bg-purple-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              🛡️ Admin
            </button>
          </div>
        </div>

        {/* View Layout Toggle */}
        <div className="flex items-center gap-2 bg-slate-800 rounded-lg p-0.5 border border-slate-700">
          <button
            onClick={() => setIsMobileFrame(true)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
              isMobileFrame ? 'bg-[#3A4A3F] text-white font-medium' : 'text-slate-400'
            }`}
            title="Switch to Mobile App Preview"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile App Frame</span>
          </button>
          <button
            onClick={() => setIsMobileFrame(false)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
              !isMobileFrame ? 'bg-[#3A4A3F] text-white font-medium' : 'text-slate-400'
            }`}
            title="Switch to Widescreen Responsive Plan"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Widescreen Web</span>
          </button>
        </div>
      </div>

      {isMobileFrame ? (
        /* Mobile App Frame Mode */
        <div className="flex justify-center items-center py-6 px-4 bg-white dark:bg-slate-950 min-h-[calc(110vh-50px)]">
          <div className="relative w-[410px] h-[850px] bg-slate-950 rounded-[55px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] p-3 border-[5px] border-slate-800 flex flex-col justify-between overflow-hidden ring-1 ring-slate-900/10">
            {/* Dynamic Island Block */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-950 rounded-full z-50 flex items-center justify-around px-4">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-900"></div>
            </div>

            {/* Simulated Speaker / Camera Lens gloss */}
            <div className="absolute top-1 right-[22%] w-1.5 h-1.5 rounded-full bg-indigo-900 opacity-40 z-50"></div>

            {/* Screen Inner Canvas container */}
            <div className="w-full h-full bg-warm-beige dark:bg-slate-950 rounded-[44px] overflow-hidden flex flex-col relative border border-slate-900/10">
              
              {/* Simulated Device Status Bar */}
              <div className="h-10 bg-transparent text-slate-800 dark:text-slate-100 px-6 pt-3 flex justify-between items-center text-[11.5px] font-semibold tracking-tight z-40 shrink-0 select-none">
                <span>9:41 AM</span>
                <div className="flex items-center gap-1.5">
                  {/* Cellular strength waves */}
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M2 11.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-2zm3-2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-4zm3-2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-6zm3-2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-8zm3-2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v10a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-10z"/>
                  </svg>
                  <span>5G</span>
                  {/* Battery body */}
                  <div className="w-5 h-2.5 border border-current rounded-sm p-0.5 flex items-center">
                    <div className="bg-current h-full w-[80%] rounded-2xs"></div>
                  </div>
                </div>
              </div>

              {/* Main Application Body Scroll */}
              <div className="flex-1 overflow-y-auto flex flex-col relative px-4 pb-12">
                {children}
              </div>

              {/* Simulated iPhone Home Indicator swipe bar */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-400/60 dark:bg-slate-700/60 rounded-full z-40"></div>
            </div>
          </div>
        </div>
      ) : (
        /* Native Widescreen Mode for Laptop view */
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
          <div className="bg-warm-beige dark:bg-slate-950 rounded-[2.5rem] shadow-xl overflow-hidden min-h-[750px] flex flex-col border border-slate-200/50 dark:border-slate-800/80">
            <div className="p-6 md:p-8 flex-1 flex flex-col">
              {children}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
