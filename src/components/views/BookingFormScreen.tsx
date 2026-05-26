/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES, SERVICE_PACKAGES } from '../../data/mockData';
import { NannyProfile } from '../../types';
import { 
  CreditCard, ShieldCheck, Heart, Award, ArrowLeft, Clock,
  CalendarDays, CheckCircle, Sparkles, AlertCircle
} from 'lucide-react';

interface BookingFormScreenProps {
  onNavigate: (view: string) => void;
  selectedNanny?: NannyProfile | null;
  selectedServicePreset?: string;
  selectedPackageName?: string;
}

export const BookingFormScreen: React.FC<BookingFormScreenProps> = ({
  onNavigate,
  selectedNanny = null,
  selectedServicePreset = '',
  selectedPackageName = ''
}) => {
  const { currentUser, createBooking, addNotification } = useApp();

  // Form Fields state
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [placeOfResidence, setPlaceOfResidence] = useState(currentUser?.location || '');
  const [childAge, setChildAge] = useState('');
  const [childrenInfo, setChildrenInfo] = useState('');
  const [preferredContactTime, setPreferredContactTime] = useState('Weekdays 8AM–5PM');
  
  // App features selected
  const [selectedService, setSelectedService] = useState(selectedServicePreset || SERVICES[0].name);
  const [selectedPackage, setSelectedPackage] = useState(selectedSelectedPackageName());
  const [activeNanny, setActiveNanny] = useState<NannyProfile | null>(selectedNanny);
  
  // Checkout process modal
  const [showCheckout, setShowCheckout] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVC, setCardCVC] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  function selectedSelectedPackageName() {
    if (selectedPackageName) return selectedPackageName;
    return 'Flexible Hourly Plan'; // default
  }

  // Cost calculator
  const getPackagePrice = () => {
    const pkg = SERVICE_PACKAGES.find(p => p.title === selectedPackage);
    if (pkg) return pkg.price;
    // fallback if custom service matching is selected
    return 2599; 
  };

  const isFormValid = fullName && phone && email && placeOfResidence && childAge;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    // Launch secure child-safe payment modal overlay first
    setShowCheckout(true);
  };

  const handleCheckoutPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPaying(true);

    // Simulate standard card verification
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsPaying(false);
    setIsSuccess(true);

    // Submit request to local-context backend
    createBooking({
      nannyId: activeNanny ? activeNanny.userId : null,
      nannyName: activeNanny ? activeNanny.name : 'Best-matched Family Coordinator',
      serviceType: selectedService,
      packageName: selectedPackage,
      childAge,
      placeOfResidence,
      childrenInfo,
      preferredContactTime,
      bookingDate: new Date().toISOString().split('T')[0],
      totalAmount: getPackagePrice()
    });

    // Close and navigate away after brief animation
    setTimeout(() => {
      setShowCheckout(false);
      onNavigate('parent_dashboard');
    }, 2000);
  };

  return (
    <div className="space-y-4 py-2 flex-1">
      
      {/* Back button */}
      <button 
        onClick={() => onNavigate('home')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Home</span>
      </button>

      <div className="text-center space-y-1">
        <h2 className="font-display font-black text-2xl text-slate-900 dark:text-white">Customer Booking Request</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Form safe contract escrows in 2 minutes. No hidden commitment periods!
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Parent Details section */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-[2rem] border border-slate-50 dark:border-slate-800 space-y-3 shadow-xs">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50 dark:border-slate-800 pb-1.5 font-display">
            Your Contact Credentials
          </h3>
          
          <div className="space-y-2 text-xs">
            <div>
              <label className="text-slate-500 block font-medium mb-1">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Aarav Mehta"
                className="w-full px-4 py-2.5 rounded-2xl bg-warm-beige/25 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-500 block font-medium mb-1">Phone Number</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-2.5 rounded-2xl bg-warm-beige/25 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
                />
              </div>
              <div>
                <label className="text-slate-500 block font-medium mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aarav@example.com"
                  className="w-full px-4 py-2.5 rounded-2xl bg-warm-beige/25 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-500 block font-medium mb-1">Place of Residence (City / Locality)</label>
              <input
                type="text"
                required
                value={placeOfResidence}
                onChange={(e) => setPlaceOfResidence(e.target.value)}
                placeholder="Andheri West, Mumbai, India"
                className="w-full px-4 py-2.5 rounded-2xl bg-warm-beige/25 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Child Details questionnaire */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-[2rem] border border-slate-50 dark:border-slate-800 space-y-3 shadow-xs">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50 dark:border-slate-800 pb-1.5 font-display">
            Children Profile Vitals
          </h3>
          
          <div className="space-y-2 text-xs">
            <div>
              <label className="text-slate-500 block font-medium mb-1">Age of Child (or Children)</label>
              <input
                type="text"
                required
                value={childAge}
                onChange={(e) => setChildAge(e.target.value)}
                placeholder="e.g. 1.5 & 4 years"
                className="w-full px-4 py-2.5 rounded-2xl bg-warm-beige/25 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
              />
            </div>

            <div>
              <label className="text-slate-500 block font-medium mb-1">
                Tell us about your children and help needed (Optional)
              </label>
              <textarea
                value={childrenInfo}
                onChange={(e) => setChildrenInfo(e.target.value)}
                placeholder="Describe allergies, food restrictions, bedtime schedules, or general details..."
                rows={3}
                className="w-full px-4 py-2.5 rounded-2xl bg-warm-beige/25 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-blue text-xs dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Service presets select details */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-[2rem] border border-slate-50 dark:border-slate-800 space-y-4 shadow-xs">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50 dark:border-slate-800 pb-1.5 font-display">
            Service Preference & Target
          </h3>

          <div className="space-y-3 text-xs">
            {/* Preferred contact time */}
            <div>
              <label className="text-slate-500 block font-medium mb-1">Preferred Contact Verification Time</label>
              <select
                value={preferredContactTime}
                onChange={(e) => setPreferredContactTime(e.target.value)}
                className="w-full p-2.5 bg-warm-beige/25 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl dark:text-white"
              >
                <option value="Weekdays 8AM–5PM">⏰ Weekdays 8AM–5PM (Compulsory Prefill)</option>
                <option value="Weeknights 5PM–9PM">⏰ Weeknights 5PM–9PM</option>
                <option value="Anytime weekend schedule">⏰ Anytime Weekend Schedule</option>
              </select>
            </div>

            {/* Service categorization selection */}
            <div>
              <label className="text-slate-500 block font-medium mb-1">Main Module Selector</label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full p-2.5 bg-warm-beige/25 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl dark:text-white font-medium"
              >
                {SERVICES.map(s => (
                  <option key={s.id} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>

            {/* Package selector */}
            <div>
              <label className="text-slate-500 block font-medium mb-1">Child Care Escrow Package</label>
              <div className="grid grid-cols-3 gap-2">
                {SERVICE_PACKAGES.map(pkg => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPackage(pkg.title)}
                    className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-between cursor-pointer ${
                      selectedPackage === pkg.title
                        ? 'border-primary-blue bg-primary-blue/20 dark:bg-slate-850 text-dark-olive'
                        : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 bg-white dark:bg-slate-950'
                    }`}
                  >
                    <span className="text-[10px] font-extrabold text-slate-700 dark:text-slate-200 leading-tight block truncate w-full">
                      {pkg.title.split(' ')[0]}
                    </span>
                    <strong className="text-dark-olive dark:text-accent-lavender text-xs block mt-1.5">₹{pkg.price}</strong>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Nanny Info block */}
            <div className="bg-warm-beige dark:bg-slate-950 p-4 rounded-2xl border border-slate-100/50 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {activeNanny ? (
                  <>
                    <img 
                      src={activeNanny.avatar} 
                      alt={activeNanny.name} 
                      className="w-10 h-10 rounded-full object-cover border-2 border-primary-blue"
                    />
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Recipient Caregiver</span>
                      <strong className="text-slate-700 dark:text-slate-200 text-xs font-black">{activeNanny.name}</strong>
                    </div>
                  </>
                ) : (
                  <div>
                    <span className="text-[10px] text-dark-olive block font-extrabold dark:text-accent-lavender">🛡️ Auto Matchmaker Option</span>
                    <strong className="text-slate-600 dark:text-slate-300 text-[11px] font-bold leading-normal block">
                      Best-fit vetted local coordinate coordinator assigned!
                    </strong>
                  </div>
                )}
              </div>
              {activeNanny && (
                <button
                  type="button"
                  onClick={() => setActiveNanny(null)}
                  className="text-[10.5px] text-rose-500 font-bold hover:underline"
                >
                  Clear Match
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={!isFormValid}
          className={`w-full py-3.5 px-4 rounded-2xl text-sm font-black shadow-md transition-all flex justify-center items-center gap-2 cursor-pointer ${
            isFormValid 
              ? 'bg-accent-pink hover:opacity-90 text-slate-800' 
              : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span>Submit Request & Pay Securely ₹{getPackagePrice()}</span>
        </button>
      </form>

      {/* CHECKOUT PAYMENT PORTAL SCREEN OVERLAY */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl border border-slate-100 dark:border-slate-800 p-6 space-y-4 shadow-2xl relative overflow-hidden">
            
            {/* Success Animation overlay */}
            {isSuccess && (
              <div className="absolute inset-0 bg-white dark:bg-slate-900 z-50 flex flex-col items-center justify-center p-6 text-center space-y-3">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center animate-bounce border border-emerald-200">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">Transaction Success!</h3>
                <p className="text-xs text-slate-500">
                  Escrow payment of ₹{getPackagePrice()} is securely locked. Match notifications sent out!
                </p>
                <div className="inline-flex items-center gap-1.5 bg-primary-blue/20 text-dark-olive text-[10px] uppercase tracking-widest px-2.5 py-1 rounded font-bold">
                  <Sparkles className="w-3.5 h-3.5 fill-primary-blue/10 text-primary-sage" />
                  Family coordinator on lock-on
                </div>
              </div>
            )}

            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
              <span className="text-xs font-bold uppercase tracking-widest text-dark-olive">Secure Online Escrow Gateway</span>
              <button 
                onClick={() => setShowCheckout(false)}
                className="text-slate-400 font-bold hover:text-slate-800 text-sm"
              >
                ✕
              </button>
            </div>

            <div className="text-center py-2">
              <div className="inline-flex text-dark-olive font-black text-2xl">
                ₹{getPackagePrice()}
              </div>
              <span className="text-[10px] text-slate-400 block mt-0.5">Package: {selectedPackage}</span>
            </div>

            <form onSubmit={handleCheckoutPayment} className="space-y-4">
              <div className="space-y-2 text-xs">
                {/* Credit card */}
                <div className="space-y-1">
                  <label className="text-slate-500 font-medium block">Card Number</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                      <CreditCard className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="4321 •••• •••• 9876"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none dark:text-white"
                    />
                  </div>
                </div>

                {/* Expiry / CVC */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-slate-500 font-medium block">Expiry Date</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none dark:text-white text-center"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-500 font-medium block">CVC Code</label>
                    <input
                      type="password"
                      required
                      maxLength={3}
                      placeholder="•••"
                      value={cardCVC}
                      onChange={(e) => setCardCVC(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none dark:text-white text-center"
                    />
                  </div>
                </div>
              </div>

              {/* Guarantees info column */}
              <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-primary-blue/10 text-[10px] space-y-1 text-slate-500">
                <div className="font-bold flex items-center gap-1 text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Nanny Child Care Trust Safety Escrow</span>
                </div>
                <p>
                  Funds will remain strictly protected inside safe child care escrows. Verification checks completed. 100% money-back if match fails.
                </p>
              </div>

              {/* Trigger */}
              <button
                type="submit"
                disabled={isPaying}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md uppercase tracking-wider transition-colors"
              >
                {isPaying ? (
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <span>Verify Card & Finalize</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
