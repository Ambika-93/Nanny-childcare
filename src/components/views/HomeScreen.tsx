/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES, SERVICE_PACKAGES } from '../../data/mockData';
import { 
  Search, Shield, Award, Heart, Star, Compass, 
  Car, CalendarDays, Users, Baby, Briefcase, Sparkles, Moon, Hotel, Building, ChevronRight, HelpCircle
} from 'lucide-react';

interface HomeScreenProps {
  onNavigate: (view: string, extraData?: any) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const { nannies, favorites, toggleFavorite, isDarkMode } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  // Icon mapping helper since lucide-react doesn't support dynamic string calls easily
  const renderIcon = (iconName: string, className = "w-6 h-6") => {
    switch (iconName) {
      case 'Car': return <Car className={className} />;
      case 'CalendarDays': return <CalendarDays className={className} />;
      case 'Users': return <Users className={className} />;
      case 'Baby': return <Baby className={className} />;
      case 'Briefcase': return <Briefcase className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Moon': return <Moon className={className} />;
      case 'Hotel': return <Hotel className={className} />;
      case 'Heart': return <Heart className={className} />;
      case 'Building': return <Building className={className} />;
      default: return <Baby className={className} />;
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('find_nanny', { search: searchQuery });
  };

  return (
    <div className="space-y-6 py-2">
      
      {/* Welcome Banner */}
      <div className="relative rounded-[2.5rem] bg-sleek-yellow dark:bg-slate-900 p-8 overflow-hidden border border-slate-100/55 dark:border-slate-800 shadow-sm">
        {/* Background blobs matching the elegant theme circles */}
        <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-primary-blue/30 dark:bg-primary-blue/10 blur-xl"></div>
        <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-accent-pink/30 blur-lg"></div>

        <div className="relative z-10 max-w-sm space-y-3">
          <span className="inline-block bg-accent-pink text-slate-800 text-[9px] font-bold tracking-widest px-3 py-1 rounded-full uppercase">
            TRUSTED PARTNER
          </span>
          <h2 className="font-display font-extrabold text-2xl text-slate-800 dark:text-white leading-tight">
            Parenting life looks different for everyone — so do our services.
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Secure, premium solutions for childcare and emergency backup services.
          </p>
        </div>
      </div>

      {/* GPS Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <Search className="absolute inset-y-0 left-4 my-auto w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Find a nanny near you..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-24 py-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white shadow-xs"
        />
        <button
          type="submit"
          className="absolute inset-y-1.5 right-2 my-auto px-5 bg-primary-blue text-slate-800 rounded-xl text-xs font-bold shadow-xs hover:opacity-90 transition-colors"
        >
          Search
        </button>
      </form>

      {/* Categories Grid for Services */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">Our Services</h3>
          <span className="text-[10px] font-bold text-dark-olive bg-primary-blue/20 dark:bg-slate-800 dark:text-accent-lavender px-2.5 py-0.5 rounded-full">
            10 modules
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3.5">
          {SERVICES.map((serv) => (
            <button
               key={serv.id}
               onClick={() => onNavigate('booking', { service: serv.name })}
               className="flex flex-col items-center justify-center p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-50 dark:border-slate-800 hover:shadow-md cursor-pointer text-center transition-all group"
             >
               <div className="p-3.5 rounded-2xl bg-primary-blue/15 dark:bg-slate-800 text-dark-olive dark:text-accent-lavender group-hover:scale-110 transition-transform mb-3">
                 {renderIcon(serv.icon, "w-6 h-6")}
               </div>
               <div className="space-y-1">
                 <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200 leading-tight">
                   {serv.name}
                 </p>
                 <span className="text-[10px] text-slate-400 font-medium inline-flex items-center gap-0.5 group-hover:text-dark-olive transition-colors">
                   Book Care <ChevronRight className="w-2.5 h-2.5" />
                 </span>
               </div>
             </button>
          ))}
        </div>
      </div>

      {/* Trust Badges Bar */}
      <div className="grid grid-cols-3 gap-2 bg-primary-blue/10 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-center">
        <div className="flex flex-col items-center gap-1">
          <Shield className="w-5 h-5 text-indigo-500" />
          <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">100% Background checked</span>
        </div>
        <div className="flex flex-col items-center gap-1 border-x border-slate-200/50 dark:border-slate-700/50">
          <Award className="w-5 h-5 text-amber-500 fill-amber-100" />
          <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">CPR-Certified nannies</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Heart className="w-5 h-5 text-pink-500 fill-pink-100" />
          <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">Vetted Safe Escrows</span>
        </div>
      </div>

      {/* Featured Nannies */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">Active Vetted Nannies</h3>
          <button 
            onClick={() => onNavigate('find_nanny')}
            className="text-xs font-bold text-dark-olive dark:text-accent-lavender hover:underline"
          >
            See All Nearby
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x select-none">
          {nannies.slice(0, 3).map((nan) => (
            <div 
              key={nan.userId}
              className="flex-shrink-0 w-68 bg-white dark:bg-slate-900 border border-slate-50 dark:border-slate-800 rounded-[2rem] p-5 snap-start relative shadow-xs hover:shadow-md transition-all"
            >
              <button
                onClick={() => toggleFavorite(nan.userId)}
                className="absolute top-4 right-4 text-sm z-20 hover:scale-110 transition-transform"
                title="Add to Favorite"
              >
                {favorites.includes(nan.userId) ? '❤️' : '🤍'}
              </button>
              
              <div 
                onClick={() => onNavigate('find_nanny', { selectedNannyId: nan.userId })}
                className="flex gap-4 cursor-pointer items-start"
              >
                <img 
                  src={nan.avatar} 
                  alt={nan.name}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover ring-4 ring-primary-blue/30"
                />
                <div className="space-y-0.5">
                  <h4 className="font-display font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5 pt-0.5">
                    {nan.name}
                    {nan.cprCertified && (
                      <span className="bg-emerald-500 text-white rounded-full p-0.5 text-[8px]" title="CPR Vetted">
                        ✓
                      </span>
                    )}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium">{nan.experienceYears} Yrs Exp • Age {nan.age}</p>
                  <p className="text-xs font-black text-dark-olive dark:text-accent-lavender mt-1">₹{nan.hourlyRate}/hr</p>
                </div>
              </div>
 
              <div className="flex items-center gap-1 mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-700/50 justify-between">
                <span className="flex items-center text-xs font-bold text-amber-500 gap-1 lg:gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {nan.rating}
                </span>
                
                <button
                  onClick={() => onNavigate('booking', { nanny: nan })}
                  className="px-3 py-1.5 bg-primary-blue hover:opacity-90 text-slate-800 font-extrabold text-[11px] rounded-xl transition-all"
                >
                  Book In-App
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Packages Section */}
      <div>
        <div className="text-center space-y-1.5 mb-6">
          <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white">Hourly Care Packages</h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Enjoy robust, predictable care hours with professional, pre-screened backup nannies.
          </p>
        </div>

        <div className="space-y-5">
          {SERVICE_PACKAGES.map((pkg) => {
            const isPremium = pkg.id === 'pkg-3';
            return (
              <div
                key={pkg.id}
                className={`rounded-[2.2rem] border p-6 relative overflow-hidden transition-all shadow-xs hover:shadow-md ${
                  isPremium 
                    ? 'border-accent-pink/50 bg-accent-pink/10 dark:bg-slate-900' 
                    : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                {/* Highlight ribbon */}
                {isPremium && (
                  <div className="absolute top-0 right-0 bg-accent-pink text-slate-800 text-[8px] font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider">
                    CPR Vetted
                  </div>
                )}

                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-display font-extrabold text-lg text-slate-800 dark:text-white leading-tight">{pkg.title}</h4>
                    <span className="inline-block px-3 py-1 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 text-[10px] font-extrabold rounded-full mt-2.5">
                      {pkg.hours} contract hr
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-slate-800 dark:text-white">{pkg.price}</span>
                    <span className="text-[10px] text-slate-400 block font-medium mt-0.5">/weekly card</span>
                  </div>
                </div>

                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 my-5 pl-1 font-medium">
                  {pkg.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onNavigate('booking', { packageName: pkg.title, premium: isPremium })}
                  className={`w-full py-3 rounded-2xl text-xs font-black shadow-xs uppercase tracking-wider transition-all cursor-pointer ${
                    isPremium 
                      ? 'bg-accent-pink hover:opacity-90 text-slate-800' 
                      : 'bg-primary-blue hover:opacity-90 text-slate-800'
                  }`}
                >
                  Select {pkg.title}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
