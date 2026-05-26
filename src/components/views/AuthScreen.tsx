/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { KeyRound, Mail, Smartphone, User, MapPin, Sparkles, Building2, Apple, LogIn } from 'lucide-react';
import { UserRole } from '../../types';

export const AuthScreen: React.FC = () => {
  const { login, signup, phoneLogin } = useApp();
  
  const [isLogin, setIsLogin] = useState(true);
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [selectedRole, setSelectedRole] = useState<UserRole>('parent');
  
  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Mumbai, India');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [loading, setLoading] = useState(false);

  // Constants
  const isFormValid = isLogin 
    ? (authMethod === 'email' ? email.includes('@') : phone.length >= 10)
    : (fullName && email.includes('@') && phone.length >= 10);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    setLoading(true);

    try {
      if (isLogin) {
        if (authMethod === 'email') {
          await login(email, selectedRole);
        } else {
          if (!otpSent) {
            // Trigger simulated OTP
            setOtpSent(true);
            setLoading(false);
            return;
          } else {
            // Verify OTP
            await phoneLogin(phone, selectedRole);
          }
        }
      } else {
        await signup(fullName, email, phone, selectedRole, location);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    // Simulate google credentials
    setTimeout(() => {
      login('google-parent@gmail.com', selectedRole);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="flex flex-col flex-1 justify-center py-6 px-2">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary-blue/20 dark:bg-slate-900 mb-3 border border-primary-blue/30">
          <Sparkles className="w-8 h-8 text-dark-olive dark:text-accent-lavender fill-primary-blue/10" />
        </div>
        <h1 className="font-display font-extrabold text-3xl text-slate-800 dark:text-white tracking-tight">
          Nanny Child Care
        </h1>
        <p className="text-xs text-slate-400 font-extrabold uppercase tracking-wide mt-1.5">
          Premium, verified & trusted child care network
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] border border-slate-50 dark:border-slate-800 shadow-xs relative overflow-hidden">
        {/* Decorative corner tag */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-accent-pink/10 rounded-bl-full flex justify-end p-2.5">
          <Sparkles className="w-4 h-4 text-accent-pink" />
        </div>

        {/* Login / Signup Tabs */}
        <div className="flex bg-[#FAF9F6] dark:bg-slate-950 rounded-[1.75rem] p-1.5 mb-6 border border-slate-50 dark:border-slate-800">
          <button
            onClick={() => { setIsLogin(true); setOtpSent(false); }}
            className={`flex-1 py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer ${
              isLogin ? 'bg-primary-blue text-slate-800 shadow-xs' : 'text-slate-400 hover:text-slate-705'
            }`}
          >
            SIGN IN
          </button>
          <button
            onClick={() => { setIsLogin(false); setOtpSent(false); }}
            className={`flex-1 py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer ${
              !isLogin ? 'bg-primary-blue text-slate-800 shadow-xs' : 'text-slate-400 hover:text-slate-750'
            }`}
          >
            CREATE ACCOUNT
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Main Role Picker */}
          <div>
            <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-3.5 text-center">
              What is your primary role?
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole('parent')}
                className={`py-3.5 px-4 rounded-2xl border text-xs font-extrabold transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                  selectedRole === 'parent' 
                    ? 'border-primary-blue bg-primary-blue/20 text-dark-olive dark:text-accent-lavender' 
                    : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 text-slate-500 bg-white dark:bg-slate-900'
                }`}
              >
                <span className="text-2xl">👪</span>
                <span>Parent Account</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('nanny')}
                className={`py-3.5 px-4 rounded-2xl border text-xs font-extrabold transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                  selectedRole === 'nanny' 
                    ? 'border-accent-pink bg-pink-50/40 dark:bg-pink-950/20 text-dark-olive' 
                    : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 text-slate-500 bg-white dark:bg-slate-900'
                }`}
              >
                <span className="text-2xl">🍼</span>
                <span>Nanny Account</span>
              </button>
            </div>
          </div>

          <hr className="border-slate-50 dark:border-slate-800/50 my-2" />

          {/* Toggle Email vs Phone for Login */}
          {isLogin && (
            <div className="flex justify-center gap-5 text-xs font-medium text-slate-400">
              <button
                type="button"
                onClick={() => setAuthMethod('email')}
                className={`pb-1.5 cursor-pointer ${authMethod === 'email' ? 'text-dark-olive dark:text-accent-lavender border-b-2 border-primary-blue font-extrabold' : 'hover:text-slate-650'}`}
              >
                Email Sign in
              </button>
              <button
                type="button"
                onClick={() => setAuthMethod('phone')}
                className={`pb-1.5 cursor-pointer ${authMethod === 'phone' ? 'text-dark-olive dark:text-accent-lavender border-b-2 border-primary-blue font-extrabold' : 'hover:text-slate-650'}`}
              >
                Phone OTP Sign in
              </button>
            </div>
          )}

          {/* Full Name (Sign up only) */}
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-100 dark:border-slate-850 bg-warm-beige/25 dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
                />
              </div>
            </div>
          )}

          {/* Email Block */}
          {(!isLogin || authMethod === 'email') && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-100 dark:border-slate-850 bg-warm-beige/25 dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
                />
              </div>
            </div>
          )}

          {/* Phone block */}
          {(!isLogin || authMethod === 'phone') && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Phone Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Smartphone className="w-4 h-4" />
                </span>
                <input
                  type="tel"
                  required
                  placeholder="+91 99911 22233"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={otpSent}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-100 dark:border-slate-850 bg-warm-beige/25 dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
                />
              </div>
            </div>
          )}

          {/* Place of Residence (Signup only) */}
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Place of Residence</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <MapPin className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Andheri West, Mumbai"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-100 dark:border-slate-850 bg-warm-beige/25 dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
                />
              </div>
            </div>
          )}

          {/* Code verification (OTP) if OTP trigger is active */}
          {isLogin && authMethod === 'phone' && otpSent && (
            <div className="space-y-2 p-4 bg-primary-blue/15 border border-primary-blue/10 rounded-2xl">
              <div className="text-xs text-sky-850 font-bold mb-1">
                ⭐⭐ Enter the 6-digit verification code sent to your phone (OTP):
              </div>
              <input
                type="text"
                required
                maxLength={6}
                placeholder="123456"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl text-center tracking-widest text-dark-olive bg-white border border-slate-150 text-lg font-black"
              />
              <div className="text-[10px] text-slate-400 text-center">
                Simulated code: Type any 6-digit number to bypass instantly
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !isFormValid}
            className={`w-full py-3.5 px-4 rounded-2xl text-xs font-black uppercase tracking-wider shadow-md transition-all cursor-pointer ${
              isFormValid && !loading 
                ? 'bg-accent-pink hover:opacity-90 text-slate-800 scale-100' 
                : 'bg-slate-150 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
          >
            {loading ? (
              <span className="inline-block w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>{isLogin ? (otpSent ? 'Verify OTP & Enter' : 'Submit Credential') : 'Register Role Account'}</span>
              </>
            )}
          </button>
        </form>

        {/* Social Authentication options */}
        <div className="mt-8 text-center space-y-4">
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-100 dark:border-slate-800"></div>
            <span className="flex-shrink mx-4 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Or Continue With</span>
            <div className="flex-grow border-t border-slate-100 dark:border-slate-800"></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleGoogleLogin}
              type="button"
              className="py-3 px-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-[13px] font-extrabold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-950 transition-all flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
            >
              {/* Google Colored Icon */}
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              <span>Google</span>
            </button>
            <button
              onClick={handleGoogleLogin}
              type="button"
              className="py-3 px-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-[13px] font-extrabold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-950 transition-all flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
            >
              <Apple className="w-4 h-4 fill-current text-slate-800 dark:text-slate-200" />
              <span>Apple ID</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
