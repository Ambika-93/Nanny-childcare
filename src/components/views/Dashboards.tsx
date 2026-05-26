/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Booking, NannyProfile } from '../../types';
import { 
  Calendar, CheckCircle, Clock, AlertTriangle, MessageSquare, PhoneCall, 
  MapPin, Award, Trash, Heart, Wallet, UserCheck, Star, ShieldCheck, PlayCircle, HelpCircle, X
} from 'lucide-react';

interface DashboardsProps {
  onNavigate: (view: string, extraData?: any) => void;
}

export const Dashboards: React.FC<DashboardsProps> = ({ onNavigate }) => {
  const { 
    currentUser, 
    activeRole, 
    bookings, 
    updateBookingStatus, 
    nannies, 
    updateNannyProfile, 
    uploadCPRCertificate,
    favorites, 
    toggleFavorite,
    addReview,
    addComplaint,
    addNotification
  } = useApp();

  // Dialog reviews state
  const [activeReviewNanny, setActiveReviewNanny] = useState<any>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');
  
  // Dialog complaints state
  const [activeComplaintNanny, setActiveComplaintNanny] = useState<any>(null);
  const [complaintText, setComplaintText] = useState<string>('');

  // Local calendar date select
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<number>(26);

  // Quick emergency contact trigger
  const triggerEmergencyalert = () => {
    alert("⚠️ EMERGENCY HOTLINE INITIATED\nAlert signals has been auto-dispatched to:\n1. Dedicated Emergency Coordination HQ\n2. Local Child Protection Service & First Responders\n3. Registered Emergency Contacts\n\nA support specialist is initiating a cellular connection immediately.");
    addNotification("🛡️ Emergency trigger activated. Coordinates dispatched.");
  };

  if (activeRole === 'parent') {
    // PARENT DASHBOARD VIEW
    const parentBookings = bookings.filter(b => b.parentId === currentUser?.id);
    const activeBk = parentBookings.filter(b => b.status === 'pending' || b.status === 'accepted');
    const pastBk = parentBookings.filter(b => b.status === 'completed' || b.status === 'rejected' || b.status === 'cancelled');
    const favoriteNannies = nannies.filter(n => favorites.includes(n.userId));

    const handleConfirmSuccess = (bkId: string, nanId: string | null) => {
      updateBookingStatus(bkId, 'completed');
      if (nanId) {
        // Offer reviewer selection
        const nan = nannies.find(n => n.userId === nanId);
        setActiveReviewNanny(nan || { userId: nanId, name: 'Caregiver' });
      }
    };

    return (
      <div className="space-y-6 py-2">
        <div className="flex justify-between items-center bg-accent-pink/10 dark:bg-slate-900 p-5 rounded-[2rem] border border-slate-50 dark:border-slate-800">
          <div>
            <span className="text-xs font-bold text-slate-400 block uppercase tracking-wider">Logged In Parent Profile</span>
            <h2 className="font-display font-black text-xl text-slate-900 dark:text-white leading-tight mt-1">
              {currentUser?.fullName}
            </h2>
            <p className="text-[11px] text-slate-400 font-medium mt-1">ID: {currentUser?.id} | Base: {currentUser?.location}</p>
          </div>
          <button
            onClick={triggerEmergencyalert}
            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[10px] rounded-2xl flex items-center gap-1.5 shadow-md animate-pulse shrink-0 uppercase tracking-widest cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Emergency Call</span>
          </button>
        </div>

        {/* Favorite Nannies */}
        <div>
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-white mb-2.5">Saved Favorites ({favoriteNannies.length})</h3>
          {favoriteNannies.length === 0 ? (
            <div className="p-4 text-center bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 text-xs text-slate-400">
              No nannies in favorites. Search profiles and tap ❤️ to add!
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {favoriteNannies.map(nan => (
                <div key={nan.userId} className="p-4 bg-white dark:bg-slate-900 border border-slate-50 dark:border-slate-800 rounded-2xl relative shadow-xs">
                  <button 
                    onClick={() => toggleFavorite(nan.userId)}
                    className="absolute top-4 right-4 text-xs font-bold hover:scale-110 transition-transform"
                  >
                    ❤️
                  </button>
                  <div className="flex gap-2.5 items-center cursor-pointer" onClick={() => onNavigate('find_nanny', { selectedNannyId: nan.userId })}>
                    <img src={nan.avatar} className="w-9 h-9 rounded-full object-cover ring-2 ring-primary-blue/30" />
                    <div className="min-w-0">
                      <h4 className="font-display font-extrabold text-xs text-slate-800 dark:text-slate-200 truncate">{nan.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 font-medium">₹{nan.hourlyRate}/hr • Exp {nan.experienceYears}y</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onNavigate('booking', { nanny: nan })}
                    className="w-full mt-3 py-1.5 bg-primary-blue hover:opacity-90 text-slate-800 text-[10px] font-extrabold rounded-xl transition-all cursor-pointer"
                  >
                    Quick Schedule
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Bookings */}
        <div>
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-white mb-2.5">Active In-App Contracts ({activeBk.length})</h3>
          {activeBk.length === 0 ? (
            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 text-center text-slate-400 text-xs">
              No ongoing active care contracts right now. Book a premium care plan hourly package option.
            </div>
          ) : (
            <div className="space-y-3">
              {activeBk.map(bk => (
                <div key={bk.id} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl p-4 shadow-2xs">
                  <div className="flex justify-between items-start border-b border-slate-50 dark:border-slate-700/50 pb-2 mb-2.5">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">ORDER {bk.id}</span>
                      <strong className="text-xs text-slate-800 dark:text-slate-100 font-bold">{bk.serviceType}</strong>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                      bk.status === 'pending' ? 'bg-amber-100 text-amber-800 animate-pulse' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {bk.status}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <p className="flex items-center gap-1.5 text-[11px]">
                      👤 <strong>Caregiver:</strong> {bk.nannyName}
                    </p>
                    <p className="flex items-center gap-1.5 text-[11px]">
                      📅 <strong>Schedule:</strong> {bk.preferredContactTime}
                    </p>
                    <p className="flex items-center gap-1.5 text-[11px]">
                      👶 <strong>Child age:</strong> {bk.childAge} Vitals
                    </p>
                    <p className="flex items-center gap-1.5 text-[11px]">
                      💰 <strong>Escrow Lock Value:</strong> <span className="text-dark-olive font-extrabold">₹{bk.totalAmount}</span>
                    </p>
                  </div>

                  <div className="flex gap-2 mt-4 pt-3 border-t border-slate-50 dark:border-slate-700/50">
                    {/* Secure action chat */}
                    <button
                      onClick={() => onNavigate('chat', { nannyId: bk.nannyId })}
                      className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Chat</span>
                    </button>

                    {/* Report incident / file complaint */}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveReviewNanny(null);
                        setActiveComplaintNanny({ userId: bk.nannyId || 'coor', name: bk.nannyName || 'Matched Nanny' });
                      }}
                      className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                    </button>

                    {/* If accepted, parent can release payments and mark complete */}
                    {bk.status === 'accepted' ? (
                      <button
                        onClick={() => handleConfirmSuccess(bk.id, bk.nannyId)}
                        className="flex-1.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs rounded-lg transition-colors shadow-xs flex items-center justify-center gap-1"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Release Fund</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          updateBookingStatus(bk.id, 'cancelled');
                        }}
                        className="flex-1.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-lg transition-colors"
                      >
                        Cancel Request
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Past Bookings history list */}
        <div>
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-white mb-2.5">Historical Contracts ({pastBk.length})</h3>
          {pastBk.length === 0 ? (
            <div className="p-4 text-center text-slate-400 text-xs bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800">
              No historical booking sessions completed yet.
            </div>
          ) : (
            <div className="space-y-2">
              {pastBk.map(bk => (
                <div key={bk.id} className="p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <strong className="text-slate-800 dark:text-slate-200 block font-semibold">{bk.serviceType}</strong>
                    <span className="text-[10px] text-slate-400">Matched: {bk.nannyName} • ₹{bk.totalAmount} amount</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                    bk.status === 'completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {bk.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* LIVE STAR TESTIMONIAL FEEDBACK DIALOG */}
        {activeReviewNanny && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-[2.2rem] p-6 border border-slate-50 dark:border-slate-800 space-y-4 shadow-xl">
              <div className="text-center space-y-1.5">
                <span className="text-2xl block">⭐</span>
                <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">Leave a Care Testimonial</h3>
                <p className="text-xs text-slate-400">Provide real reviews on {activeReviewNanny.name} to help neighboring parents.</p>
              </div>

              <div className="space-y-3 text-xs">
                {/* Star rating selector */}
                <div className="text-center font-bold">
                  <span className="text-slate-400 block mb-2 text-[11px] uppercase tracking-wider font-extrabold">Set Star Rating</span>
                  <div className="flex justify-center gap-1.5">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className={`text-2xl transition-transform cursor-pointer active:scale-125 ${star <= reviewRating ? 'text-amber-400' : 'text-slate-200'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-500 block font-medium">Your Feedbacks & Comments</label>
                  <textarea
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="We loved her punctuality! Highly recommend as preschool picket..."
                    rows={3}
                    className="w-full p-2.5 bg-warm-beige/25 border border-slate-100 dark:bg-slate-950 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addReview(activeReviewNanny.userId, currentUser?.fullName || 'Verified Parent', reviewRating, reviewComment);
                    setActiveReviewNanny(null);
                    setReviewComment('');
                  }}
                  className="flex-1 py-3 bg-primary-blue hover:opacity-95 text-slate-800 font-black text-xs rounded-2xl transition-colors uppercase cursor-pointer"
                >
                  Publish Testimonial
                </button>
                <button
                  type="button"
                  onClick={() => setActiveReviewNanny(null)}
                  className="flex-shrink py-3 px-4 text-slate-500 hover:text-slate-800 text-xs font-bold cursor-pointer"
                >
                  Skip
                </button>
              </div>
            </div>
          </div>
        )}

        {/* INCIDENT REPORT / COMPLAINT SHEETS DIALOG */}
        {activeComplaintNanny && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-xl p-5 border border-slate-100 dark:border-slate-800 space-y-4 shadow-xl">
              <div className="text-center space-y-1">
                <span className="text-2xl text-rose-500">🛡️</span>
                <h3 className="font-display font-medium text-lg text-slate-900 dark:text-white">Safety Issue Incident Form</h3>
                <p className="text-xs text-slate-500">Report details for accused worker: <strong>{activeComplaintNanny.name}</strong></p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-500 block font-semibold">Incident Details Checklist</label>
                  <textarea
                    required
                    value={complaintText}
                    onChange={(e) => setComplaintText(e.target.value)}
                    placeholder="Provide timestamps, descriptive details of event, or mistake incidents..."
                    rows={3}
                    className="w-full p-2 bg-slate-50 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 rounded-lg focus:outline-none dark:text-white text-xs"
                  />
                </div>
                <p className="text-[10px] text-slate-400 leading-normal">
                  Our Administrative Moderation Board monitors reports 24/7. This will flag details block on nanny dashboard and request feedback audits.
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (complaintText.trim() === '') return;
                    addComplaint(activeComplaintNanny.userId, activeComplaintNanny.name, complaintText);
                    setActiveComplaintNanny(null);
                    setComplaintText('');
                  }}
                  className="flex-1 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition-colors"
                >
                  File Complaint
                </button>
                <button
                  type="button"
                  onClick={() => setActiveComplaintNanny(null)}
                  className="flex-shrink py-2 px-3 text-slate-500 hover:text-slate-800 text-xs font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  } else {
    // NANNY DASHBOARD VIEW
    // Find matching profile inside master list
    const myProfile = nannies.find(n => n.userId === currentUser?.id) || nannies[0];
    const nannyBookings = bookings.filter(b => b.nannyId === myProfile.userId);
    const pendingBks = nannyBookings.filter(b => b.status === 'pending');
    const scheduleBks = nannyBookings.filter(b => b.status === 'accepted');

    const handleSelectDay = (day: number) => {
      setSelectedCalendarDay(day);
    };

    const handleUploadDemoCertificate = () => {
      uploadCPRCertificate("Pediatric_FirstAid_CPR_Vetted_2026.pdf");
    };

    // Calculate dynamic nanny income tracking
    const grossEarnings = nannyBookings
      .filter(b => b.status === 'completed')
      .reduce((sum, b) => sum + b.totalAmount, 0);
    // Net is after exactly 10% platform commission fee
    const netEarnings = Math.round(grossEarnings * 0.9);

    return (
      <div className="space-y-6 py-2">
        <div className="bg-primary-blue/15 dark:bg-slate-800 p-4 rounded-xl border border-primary-blue/20 dark:border-slate-800 flex justify-between items-center">
          <div className="flex gap-3 items-center">
            <img src={myProfile.avatar} className="w-12 h-12 rounded-full object-cover border-2 border-primary-blue/30" />
            <div>
              <span className="text-[10px] text-dark-olive dark:text-accent-lavender font-extrabold block">Vetted Childcare Provider</span>
              <h2 className="font-display font-black text-lg text-slate-900 dark:text-white leading-tight">
                {myProfile.name}
              </h2>
              <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-slate-400">
                <span>Age: {myProfile.age}</span>
                <span>•</span>
                <span>Exp: {myProfile.experienceYears}y</span>
              </div>
            </div>
          </div>
          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase ${
            myProfile.availability === 'available' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
          }`}>
            ● {myProfile.availability}
          </span>
        </div>

        {/* Nanny Revenue Stats */}
        <div className="bg-slate-900 text-white rounded-2xl p-4 flex justify-between items-center shadow-md relative overflow-hidden">
          {/* Decorative pink bubble */}
          <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-accent-pink/10"></div>
          
          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-800 rounded-xl text-amber-400">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Wallet Balance Vetted</span>
              <strong className="text-xl font-black block">₹{netEarnings}</strong>
              <span className="text-[9px] text-slate-400 block mt-0.5">*(After 10% Platform Admin Commision fee)</span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 block font-semibold leading-none">Gross Care Amount</span>
            <strong className="text-slate-300 font-semibold text-sm">₹{grossEarnings}</strong>
          </div>
        </div>

        {/* Action Toggles for Availability Status Code */}
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/50 pb-1.5">
            Care Dispatch Availability Settings
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {(['available', 'part-time', 'busy'] as NannyProfile['availability'][]).map(status => (
              <button
                key={status}
                onClick={() => updateNannyProfile({ availability: status })}
                className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                  myProfile.availability === status
                    ? 'border-primary-blue bg-primary-blue/20 text-dark-olive dark:bg-slate-900 font-extrabold'
                    : 'border-slate-100 dark:border-slate-700 hover:bg-slate-50 text-slate-500'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Hourly Rates update */}
          <div className="pt-2 text-xs space-y-1">
            <div className="flex justify-between font-semibold text-slate-600 dark:text-slate-300">
              <span>Hourly Fee Scale</span>
              <span className="font-bold text-slate-800 dark:text-white">₹{myProfile.hourlyRate} / hour</span>
            </div>
            <input
              type="range"
              min="200"
              max="600"
              step="50"
              value={myProfile.hourlyRate}
              onChange={(e) => updateNannyProfile({ hourlyRate: parseInt(e.target.value) })}
              className="w-full h-1.5 accent-primary-blue cursor-pointer bg-slate-100 rounded-lg"
            />
          </div>
        </div>

        {/* CPR Certificate verification upload */}
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/50 pb-1.5">
            Pediatric CPR CLINIC verification
          </h3>
          <div className="flex items-center gap-3 justify-between">
            <div className="max-w-[200px]">
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">CPR Clinical Certificate</h4>
              <p className="text-[10px] text-slate-400 leading-normal mt-0.5">
                Nanny Child Care mandates physical CPR certification. Unlock premium high tier Booking requests!
              </p>
            </div>

            <div className="text-right">
              {myProfile.cprVerifiedState === 'verified' && (
                <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded text-[10px] uppercase">
                  ✓ Verified
                </span>
              )}
              {myProfile.cprVerifiedState === 'pending' && (
                <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 font-bold px-2 py-1 rounded text-[10px] uppercase animate-pulse">
                  ⧗ pending
                </span>
              )}
              {myProfile.cprVerifiedState === 'rejected' && (
                <span className="inline-flex items-center gap-1 bg-rose-100 text-rose-800 font-bold px-2 py-1 rounded text-[10px] uppercase">
                  ✕ Rejected
                </span>
              )}
              {myProfile.cprVerifiedState === 'none' && (
                <button
                  onClick={handleUploadDemoCertificate}
                  className="px-3 py-1.5 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition-colors"
                >
                  Upload pdf
                </button>
              )}
            </div>
          </div>
          {myProfile.cprCertificateUrl && (
            <div className="text-[10px] font-mono text-slate-500 bg-slate-50 px-2 py-1 rounded">
              📂 Submitted: {myProfile.cprCertificateUrl}
            </div>
          )}
        </div>

        {/* Calendar scheduling mockup representation */}
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-4 shadow-2xs">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/50 pb-1.5">
            Contract Calendar Scheduler
          </h3>
          
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold">
            {Array.from({ length: 31 }, (_, i) => {
              const day = i + 1;
              const hasBookingScheduled = day % 7 === 0 || day % 8 === 0;
              const isSelected = selectedCalendarDay === day;

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleSelectDay(day)}
                  className={`py-1.5 rounded-lg flex flex-col items-center justify-between ${
                    isSelected
                      ? 'bg-slate-900 text-white font-bold'
                      : hasBookingScheduled
                        ? 'bg-accent-pink/20 border border-accent-pink/50 text-slate-900 font-bold'
                        : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{day}</span>
                  {hasBookingScheduled && !isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-pink"></span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg border border-slate-100 text-[11px] text-slate-500 leading-normal flex gap-2">
            <Calendar className="w-4 h-4 text-accent-pink" />
            <div>
              <strong>Schedulers notes Day {selectedCalendarDay}:</strong>
              <p className="mt-0.5">
                {selectedCalendarDay % 7 === 0 || selectedCalendarDay % 8 === 0 
                  ? "🛡️ Confirmed Parent Match Scheduled: Preschool pickup and evening care scheduled."
                  : "No physical commitments today. Vetted dispatch status remains available."}
              </p>
            </div>
          </div>
        </div>

        {/* Pending booking requests */}
        <div>
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-white mb-2.5">Incoming Secure Placement Requests ({pendingBks.length})</h3>
          {pendingBks.length === 0 ? (
            <div className="p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl text-center text-slate-400 text-xs">
              No new placement requests pending. Keep availability active to draw neighboring parents!
            </div>
          ) : (
            <div className="space-y-3">
              {pendingBks.map(bk => (
                <div key={bk.id} className="bg-white dark:bg-slate-800 border-2 border-dashed border-accent-pink rounded-xl p-4 shadow-sm space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">PLACEMENTS CODE {bk.id}</span>
                      <strong className="text-xs text-slate-800 dark:text-slate-100 font-bold leading-normal">{bk.serviceType}</strong>
                    </div>
                    <span className="px-2 py-0.5 bg-amber-100 text-[9px] font-bold text-amber-800 rounded-full uppercase">
                      PENDING
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    <p>👨 <strong>Family:</strong> {bk.parentName}</p>
                    <p>🗺️ <strong>Residence:</strong> {bk.placeOfResidence}</p>
                    <p>⏰ <strong>Hours:</strong> {bk.preferredContactTime}</p>
                    <p>💰 <strong>Potential Payout Escrow:</strong> <strong className="text-emerald-600 font-bold">₹{Math.round(bk.totalAmount * 0.9)}</strong> *(Net)</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => updateBookingStatus(bk.id, 'rejected')}
                      className="py-1.5 border border-slate-200 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-50"
                    >
                      Decline Request
                    </button>
                    <button
                      onClick={() => updateBookingStatus(bk.id, 'accepted')}
                      className="py-1.5 bg-accent-pink hover:opacity-90 text-slate-800 text-xs font-black rounded-lg transition-colors shadow-xs"
                    >
                      Accept & Schedule
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Confirmed / Scheduled Bookings */}
        <div>
          <h3 className="font-display font-bold text-base text-slate-800 dark:text-white mb-2.5">Scheduled Sessions ({scheduleBks.length})</h3>
          {scheduleBks.length === 0 ? (
            <div className="p-4 text-center text-slate-400 text-xs bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800">
              No scheduled active sessions. Accept pending matches to register.
            </div>
          ) : (
            <div className="space-y-2">
              {scheduleBks.map(bk => (
                <div key={bk.id} className="p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <strong className="text-slate-850 font-bold block dark:text-slate-200">{bk.parentName} Family</strong>
                    <span className="text-[10px] text-slate-400">{bk.serviceType} • {bk.preferredContactTime}</span>
                  </div>
                  
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => onNavigate('chat', { nannyId: bk.parentId })}
                      className="p-1 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg"
                      title="Chat in-app"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => updateBookingStatus(bk.id, 'completed')}
                      className="px-2.5 py-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[10.5px] rounded-lg shadow-xs"
                    >
                      Finish Care
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }
};
