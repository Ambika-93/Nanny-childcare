/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { NannyProfile } from '../../types';
import { 
  Star, Shield, Award, MapPin, SlidersHorizontal, CheckCircle2, 
  ChevronRight, Calendar, UserCheck, MessageSquare, PhoneCall, X, Map, List, HelpCircle
} from 'lucide-react';

interface FindNannyScreenProps {
  onNavigate: (view: string, extraData?: any) => void;
  initialSearch?: string;
  initialSelectedNannyId?: string;
}

export const FindNannyScreen: React.FC<FindNannyScreenProps> = ({ 
  onNavigate, 
  initialSearch = '', 
  initialSelectedNannyId = ''
}) => {
  const { nannies, favorites, toggleFavorite, addNotification } = useApp();
  
  // State variables for filter controls
  const [search, setSearch] = useState(initialSearch);
  const [minRating, setMinRating] = useState<number>(0);
  const [minExperience, setMinExperience] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(600);
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  
  // GPS simulation state
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number }>({ lat: 19.0760, lng: 72.8777 }); // Mumbai Center
  const [isGPSEnabled, setIsGPSEnabled] = useState(true);

  // Selected Nanny details for overlay
  const [selectedNanny, setSelectedNanny] = useState<NannyProfile | null>(null);

  // Load initial nanny if passed
  useEffect(() => {
    if (initialSelectedNannyId) {
      const match = nannies.find(n => n.userId === initialSelectedNannyId);
      if (match) setSelectedNanny(match);
    }
  }, [initialSelectedNannyId, nannies]);

  // Request GPS permission simulation
  const handleGPSRequest = () => {
    setIsGPSEnabled(prev => !prev);
    if (!isGPSEnabled) {
      addNotification("GPS Satellite tracking active. Distance measured from center.");
    }
  };

  // List of all expertise fields available on profiles
  const allFields = Array.from(
    new Set(nannies.flatMap(n => n.expertFields))
  ) as string[];

  // Helper calculation for distance using standard geometry
  const getDistance = (nCoordinates: { lat: number; lng: number }) => {
    const ky = 40000 / 360;
    const kx = Math.cos(Math.PI * userLocation.lat / 180.0) * 111.321;
    const dx = Math.abs(userLocation.lng - nCoordinates.lng) * kx;
    const dy = Math.abs(userLocation.lat - nCoordinates.lat) * ky;
    const d = Math.sqrt(dx * dx + dy * dy);
    return Math.round(d * 10) / 10;
  };

  // Toggle skill filters
  const toggleFieldFilter = (field: string) => {
    setSelectedFields(prev => 
      prev.includes(field) ? prev.filter(f => f !== field) : [...prev, field]
    );
  };

  // Apply filters
  const filteredNannies = nannies.filter(nan => {
    // Basic search check
    const matchesSearch = nan.name.toLowerCase().includes(search.toLowerCase()) || 
                          nan.expertFields.some(f => f.toLowerCase().includes(search.toLowerCase())) ||
                          nan.bio.toLowerCase().includes(search.toLowerCase());
    
    // Rating check
    const matchesRating = nan.rating >= minRating;
    
    // Experience check
    const matchesExperience = nan.experienceYears >= minExperience;
    
    // Hour price check
    const matchesPrice = nan.hourlyRate <= maxPrice;
    
    // Skill field check
    const matchesFields = selectedFields.length === 0 || 
                          selectedFields.every(field => nan.expertFields.includes(field));
    
    // Nanny absolute age constraints (18-85)
    const matchesAge = nan.age >= 18 && nan.age <= 85;

    return matchesSearch && matchesRating && matchesExperience && matchesPrice && matchesFields && matchesAge;
  });

  return (
    <div className="space-y-4 py-2 relative flex-1">
      
      {/* Search Header */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search nannies, skills or bio..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-4 pr-10 py-3 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white shadow-xs"
          />
          {search && (
            <button 
              onClick={() => setSearch('')}
              className="absolute right-3 top-3.5 text-slate-400 text-xs font-bold"
            >
              ✕
            </button>
          )}
        </div>
        
        <button
          onClick={() => setShowFilters(prev => !prev)}
          className={`p-3 rounded-2xl border flex items-center justify-center transition-all cursor-pointer ${
            showFilters || selectedFields.length > 0
              ? 'border-primary-blue bg-primary-blue/20 text-dark-olive dark:bg-slate-800' 
              : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500'
          }`}
          title="Filter details"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </button>

        <button
          onClick={() => setViewMode(prev => prev === 'list' ? 'map' : 'list')}
          className="p-3 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer"
          title={viewMode === 'list' ? 'Switch to Map' : 'Switch to List'}
        >
          {viewMode === 'list' ? <Map className="w-5 h-5" /> : <List className="w-5 h-5" />}
        </button>
      </div>

      {/* Dynamic Filters panel */}
      {showFilters && (
        <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Adjust Vetted Filters</span>
            <button
              onClick={() => {
                setMinRating(0);
                setMinExperience(0);
                setMaxPrice(600);
                setSelectedFields([]);
              }}
              className="text-xs text-dark-olive font-extrabold hover:opacity-80 cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Age Limits Info */}
          <div className="text-[10px] text-amber-950 bg-amber-50 dark:bg-amber-950/20 dark:text-amber-300 p-2 rounded-lg border border-amber-100/50">
            🔒 **Regulatory Safe Locks**: App enforces statutory nanny limits strictly from 18 to 85 years of Age. Aadhaar background-KYC verification compulsory.
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs font-medium">
            {/* Rating */}
            <div className="space-y-1">
              <label className="text-slate-500">Min Rating</label>
              <select
                value={minRating}
                onChange={(e) => setMinRating(parseFloat(e.target.value))}
                className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg dark:text-white"
              >
                <option value="0">Any Rating</option>
                <option value="4.9">⭐ 4.9+ Top Tier</option>
                <option value="4.7">⭐ 4.7+ Elite</option>
                <option value="4.5">⭐ 4.5+ Highly Rated</option>
              </select>
            </div>

            {/* Experience */}
            <div className="space-y-1">
              <label className="text-slate-500">Min Experience</label>
              <select
                value={minExperience}
                onChange={(e) => setMinExperience(parseInt(e.target.value))}
                className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg dark:text-white"
              >
                <option value="0">Any Experience</option>
                <option value="10">🏆 10+ Years (Senior)</option>
                <option value="5">💼 5+ Years (Intermediate)</option>
                <option value="2">🌱 2+ Years</option>
              </select>
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-slate-500 font-medium">
              <span>Max Hourly Rate</span>
              <span className="font-bold text-slate-700 dark:text-slate-200">₹{maxPrice}/hr</span>
            </div>
            <input
              type="range"
              min="200"
              max="600"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full accent-primary-blue cursor-pointer h-1.5 bg-slate-200 rounded-lg"
            />
          </div>

          {/* Expert Field Checks */}
          <div className="space-y-1">
            <label className="text-xs text-slate-500 font-medium block">Filter specialized expertises:</label>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {allFields.map(field => (
                <button
                  key={field}
                  onClick={() => toggleFieldFilter(field)}
                  className={`text-[10.5px] px-2.5 py-1 rounded-full border transition-all ${
                    selectedFields.includes(field)
                      ? 'border-primary-blue bg-primary-blue/20 text-dark-olive dark:bg-slate-950'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {field}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* GPS Geo location bar status */}
      <div className="flex items-center justify-between p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
          <MapPin className="w-4 h-4 text-rose-500 animate-bounce" />
          <span>GPS Sort: <strong>{isGPSEnabled ? 'Active (Mumbai Center)' : 'Deactivated'}</strong></span>
        </div>
        <button
          onClick={handleGPSRequest}
          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
            isGPSEnabled ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-700'
          }`}
        >
          {isGPSEnabled ? 'Disable GPS' : 'Enable GPS'}
        </button>
      </div>

      {/* MAIN VIEWPORT SWITCH */}
      {viewMode === 'map' ? (
        /* Visual Vector Map Mode */
        <div className="bg-slate-200 dark:bg-slate-900 h-[380px] rounded-2xl relative border border-slate-300 dark:border-slate-800 overflow-hidden shadow-inner flex flex-col justify-between p-4">
          
          {/* Mock Map Vector Grid lines */}
          <div className="absolute inset-0 bg-grid-slate-900/5 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] pointer-events-none"></div>
          
          {/* User Central Location Pin */}
          <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
            <div className="w-4 h-4 bg-primary-sage rounded-full border-2 border-white flex items-center justify-center animate-pulse">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
            <span className="bg-slate-900 text-white text-[9px] px-2 py-0.5 rounded-md font-bold mt-1">
              You (Center)
            </span>
          </div>

          {/* Render Nannies on the Map */}
          {filteredNannies.map((nan, index) => {
            // Map coordinates offset to pixel offset
            const xOffset = 50 + (nan.locationCoordinates.lng - userLocation.lng) * 400;
            const yOffset = 50 - (nan.locationCoordinates.lat - userLocation.lat) * 400;
            const distance = getDistance(nan.locationCoordinates);

            return (
              <button
                key={nan.userId}
                onClick={() => setSelectedNanny(nan)}
                className="absolute z-20 flex flex-col items-center hover:scale-110 transition-transform cursor-pointer group"
                style={{
                  left: `${Math.min(Math.max(xOffset, 10), 90)}%`,
                  top: `${Math.min(Math.max(yOffset, 10), 90)}%`,
                }}
              >
                <div className="relative">
                  <img
                    src={nan.avatar}
                    alt={nan.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500 shadow-md"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white text-[8px] rounded-full p-0.5 font-black border border-white">
                    {nan.rating}
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-[9px] font-bold px-1.5 py-0.5 rounded bg-opacity-95 shadow-xs border border-slate-100 dark:border-slate-700 mt-1">
                  {nan.name.split(' ')[0]} ({distance}km)
                </div>
              </button>
            );
          })}

          <div className="relative z-10 text-center bg-slate-900/80 backdrop-blur-xs text-white p-3 rounded-xl border border-slate-700/50 max-w-sm mx-auto mt-2">
            <h4 className="text-xs font-bold flex items-center justify-center gap-1.5">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Geofence Target Mapping
            </h4>
            <p className="text-[10px] text-slate-300 mt-0.5">
              Found {filteredNannies.length} certified nannies patrolling within 10 km range.
            </p>
          </div>

          <div className="relative z-10 text-[10px] text-slate-400 text-right">
            Drag & click pins to view profiles
          </div>
        </div>
      ) : (
        /* Regular List View */
        <div className="space-y-3">
          {filteredNannies.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800">
              <p className="text-sm font-bold text-slate-500">No nannies match your filters.</p>
              <button 
                onClick={() => {
                  setSearch('');
                  setMinRating(0);
                  setMinExperience(0);
                  setMaxPrice(600);
                  setSelectedFields([]);
                }}
                className="mt-2 text-xs text-dark-olive font-extrabold hover:opacity-80 cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            filteredNannies.map(nan => {
              const distance = getDistance(nan.locationCoordinates);
              return (
                <div
                  key={nan.userId}
                  className="bg-white dark:bg-slate-900 border border-slate-50 dark:border-slate-800 rounded-[2rem] p-5 flex gap-4 transition-all hover:shadow-xs relative"
                >
                  {/* Floating favorite heart */}
                  <button
                    onClick={() => toggleFavorite(nan.userId)}
                    className="absolute top-5 right-5 text-sm z-10 hover:scale-110 transition-transform"
                  >
                    {favorites.includes(nan.userId) ? '❤️' : '🤍'}
                  </button>

                  <img
                    src={nan.avatar}
                    alt={nan.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-full object-cover ring-4 ring-primary-blue/30 self-start"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-display font-extrabold text-slate-800 dark:text-slate-100 truncate text-base pt-0.5">
                        {nan.name}
                      </h4>
                      {nan.cprCertified && (
                        <span className="bg-emerald-500 text-white rounded-full p-0.5 text-[8px]" title="CPR Vetted">
                          ✓
                        </span>
                      )}
                    </div>
                    
                    <p className="text-xs text-slate-400 font-medium truncate mt-0.5">
                      {nan.experienceYears} Years Exp • Age {nan.age}
                    </p>

                    <div className="flex flex-wrap gap-1 mt-2">
                      {nan.expertFields.slice(0, 2).map(f => (
                        <span 
                          key={f}
                          className="bg-primary-blue/15 border border-primary-blue/10 dark:bg-slate-900 dark:border-slate-800 text-[10px] font-extrabold text-dark-olive dark:text-accent-lavender px-2.5 py-0.5 rounded-full"
                        >
                          {f}
                        </span>
                      ))}
                      {nan.expertFields.length > 2 && (
                        <span className="text-[10px] text-slate-400 font-bold self-center px-1">
                          +{nan.expertFields.length - 2} more
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-slate-50 dark:border-slate-800">
                      <div className="flex items-center gap-3 text-xs font-bold">
                        <span className="flex items-center text-amber-500 gap-0.5">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          {nan.rating}
                        </span>
                        <span className="text-slate-300 font-medium">|</span>
                        <span className="text-dark-olive dark:text-accent-lavender flex items-center gap-0.5 font-bold">
                          📍 {distance} km
                        </span>
                      </div>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedNanny(nan)}
                          className="px-3 py-1.5 text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white font-extrabold text-xs hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors border border-slate-100 dark:border-slate-800"
                        >
                          Bio
                        </button>
                        <button
                          onClick={() => onNavigate('booking', { nanny: nan })}
                          className="px-3.5 py-1.5 bg-primary-blue hover:opacity-90 text-slate-800 font-extrabold text-xs rounded-xl transition-colors shadow-2xs"
                        >
                          Schedule
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* DETAILED NANNY PROFILE CARD OVERLAY */}
      {selectedNanny && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-end justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-t-3xl rounded-b-xl shadow-2xl overflow-hidden relative border border-slate-100 dark:border-slate-800 flex flex-col max-h-[90vh]">
            
            {/* Header profile background decoration banner */}
            <div className="h-24 bg-gradient-to-tr from-primary-blue/20 via-warm-beige to-accent-pink/30 relative flex items-end px-5">
              <button
                onClick={() => setSelectedNanny(null)}
                className="absolute top-4 right-4 bg-slate-950/40 hover:bg-slate-950/60 text-white rounded-full p-1.5 transition-colors z-20"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Profile body content scroll area */}
            <div className="overflow-y-auto px-5 pb-6 pt-3 space-y-4">
              
              {/* Profile Avatar float */}
              <div className="flex gap-4 items-end -mt-12">
                <img
                  src={selectedNanny.avatar}
                  alt={selectedNanny.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-full object-cover ring-4 ring-white shadow-md z-10"
                />
                
                <div className="pb-1">
                  <span className={`inline-block text-[9px] font-bold tracking-widest px-2.5 py-0.5 rounded-full uppercase ${
                    selectedNanny.availability === 'available' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    ● {selectedNanny.availability} status
                  </span>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mt-1 leading-tight flex items-center gap-2">
                    {selectedNanny.name}
                    {selectedNanny.backgroundChecked && (
                      <span className="text-emerald-600 text-xs" title="Passes Aadhaar background verification check">🛡️</span>
                    )}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">{selectedNanny.experienceYears} Years Professional Experience</p>
                </div>
              </div>

              {/* Fast Bio */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Nanny Biography</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  "{selectedNanny.bio}"
                </p>
              </div>

              {/* Nanny Credentials Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 text-center">
                  <span className="text-[10px] text-slate-400 block font-medium">Age Level Vetted</span>
                  <strong className="text-slate-800 dark:text-white font-bold text-sm block mt-0.5">{selectedNanny.age} years old</strong>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 text-center">
                  <span className="text-[10px] text-slate-400 block font-medium">Secured Standard Fee</span>
                  <strong className="text-slate-800 dark:text-white font-bold text-sm block mt-0.5">₹{selectedNanny.hourlyRate} / hr</strong>
                </div>
              </div>

              {/* Security CPR verification badge block */}
              <div className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1.5 bg-slate-50/50">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <Award className={`w-4 h-4 ${selectedNanny.cprCertified ? 'text-emerald-500' : 'text-slate-300'}`} />
                  <span>CPR Clinic Vetted Credentials</span>
                </div>
                <p className="text-[10.5px] text-slate-500">
                  {selectedNanny.cprCertified 
                    ? `✓ CPR & Pediatric First Aid Clinical Certification is reviewed, approved, and backed by Nanny Child Care Admin.`
                    : `⚠️ Clinical CPR certificate is currently under initial application or review.`}
                </p>
                {selectedNanny.cprCertificateUrl && (
                  <span className="inline-block text-[10px] text-dark-olive font-bold bg-primary-blue/20 dark:bg-slate-900 px-2 py-0.5 rounded border border-primary-blue/30">
                    📂 {selectedNanny.cprCertificateUrl}
                  </span>
                )}
              </div>

              {/* Expert Fields list */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Expert Working Specialities</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedNanny.expertFields.map(f => (
                    <span 
                      key={f}
                      className="bg-primary-blue/20 text-slate-800 dark:bg-slate-800 dark:text-slate-300 text-[10px] font-bold px-2.5 py-0.5 rounded-lg border border-slate-100 dark:border-slate-700"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reviews Summary list */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Selected Parent Testimonials</h4>
                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-xs space-y-0.5">
                    <div className="flex justify-between font-bold text-[11px]">
                      <span>Ramesh Patel</span>
                      <span className="text-amber-500">★★★★★</span>
                    </div>
                    <p className="text-[10.5px] text-slate-500 italic">"Extremely happy with the safety updates while transport."</p>
                  </div>
                  <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-xs space-y-0.5">
                    <div className="flex justify-between font-bold text-[11px]">
                      <span>Sunita Verma</span>
                      <span className="text-amber-500">★★★★★</span>
                    </div>
                    <p className="text-[10.5px] text-slate-500 italic">"Punctual and professional nanny. Highly recommended!"</p>
                  </div>
                </div>
              </div>

              {/* Communication Button Actions */}
              <div className="grid grid-cols-2 gap-3 pt-3">
                <button
                  onClick={() => {
                    setSelectedNanny(null);
                    onNavigate('chat', { nannyId: selectedNanny.userId });
                  }}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-100 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 border border-slate-200"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Secure Chat</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedNanny(null);
                    onNavigate('booking', { nanny: selectedNanny });
                  }}
                  className="py-2.5 px-4 bg-primary-blue hover:opacity-90 text-slate-800 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Nanny</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
