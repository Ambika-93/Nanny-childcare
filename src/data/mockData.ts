/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NannyProfile, ServicePackage, Review, Booking } from '../types';

export const SERVICES = [
  { id: 'preschool', name: 'Pick-up from preschool', icon: 'Car' },
  { id: 'weekend', name: 'Childcare at weekends & evenings', icon: 'CalendarDays' },
  { id: 'sibling', name: 'Sibling care with nanny', icon: 'Users' },
  { id: 'general', name: 'General childcare', icon: 'Baby' },
  { id: 'job', name: 'Nanny before job settling', icon: 'Briefcase' },
  { id: 'wedding', name: 'Babysitting for weddings', icon: 'Sparkles' },
  { id: 'night', name: 'Night nanny', icon: 'Moon' },
  { id: 'hotel', name: 'Childcare in hotels', icon: 'Hotel' },
  { id: 'parental', name: 'Nanny during parental leave', icon: 'Heart' },
  { id: 'company', name: 'Nanny for companies', icon: 'Building' }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'pkg-1',
    title: 'Flexible Hourly Plan',
    price: 2599,
    hours: '2 hours per week',
    maxChildren: 3,
    features: [
      'Only pay for the time you use',
      'No surcharges for evenings or weekends',
      'Perfect for single occasions',
      'No commitment period',
      'Free first meeting to introduce nanny',
      'Same nanny assigned every time'
    ],
    color: '#E0F2FE' // light blue bg-sky-100
  },
  {
    id: 'pkg-2',
    title: 'Balanced Care Plan',
    price: 3599,
    hours: '4 hours per week',
    maxChildren: 3,
    features: [
      'Personal dedicated family coordinator',
      'No surcharges for evenings or weekends',
      'Includes emergency cover backup nannies',
      'Free initial consultation and child profile setup',
      'Flexible week-to-week schedule adjustment',
      'Same nanny guaranteed'
    ],
    color: '#FDF2F8' // light pink bg-pink-50
  },
  {
    id: 'pkg-3',
    title: 'Premium Dedicated Plan',
    price: 5599,
    hours: '10 hours per week',
    maxChildren: 3,
    features: [
      'Use hours weekly or save/carry over for later',
      'Ability to freeze the service during vacations',
      'Covers up to 3 children comprehensively',
      'Mandatory CPR-certified and senior verified nanny',
      '10% discount included with monthly commitment',
      'Dedicated backup coordination & support service'
    ],
    color: '#FEF9C3' // warm beige bg-yellow-100
  }
];

export const INITIAL_NANNIES: NannyProfile[] = [
  {
    userId: 'nan-1',
    name: 'Ananya Sharma',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    age: 29,
    experienceYears: 6,
    expertFields: ['Infant Care', 'Preschool Prep', 'Preschool Pickup'],
    rating: 4.9,
    reviewsCount: 24,
    cprCertified: true,
    cprCertificateUrl: 'cpr_ananya_sharma.pdf',
    cprVerifiedState: 'verified',
    backgroundChecked: true,
    availability: 'available',
    hourlyRate: 350,
    locationCoordinates: { lat: 19.0760, lng: 72.8777 }, // Mumbai (Center)
    bio: 'Professional educator with 6 years of experience. Active CPR and Pediatric First Aid certified. Specialized in infant nutrition and preschool transition care.'
  },
  {
    userId: 'nan-2',
    name: 'Priyanka Das',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    age: 34,
    experienceYears: 9,
    expertFields: ['Sibling Care', 'Night Nanny', 'Child Health'],
    rating: 4.8,
    reviewsCount: 42,
    cprCertified: true,
    cprCertificateUrl: 'cpr_priyanka_das.pdf',
    cprVerifiedState: 'verified',
    backgroundChecked: true,
    availability: 'available',
    hourlyRate: 450,
    locationCoordinates: { lat: 19.1200, lng: 72.8500 }, // Mumbai West (2-3 km away)
    bio: 'Energetic nanny and mom of two. Dedicated to providing a safe, creative, and structured environment. Fluent in English, Hindi, and Bengali.'
  },
  {
    userId: 'nan-3',
    name: 'Meera Nair',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200',
    age: 42,
    experienceYears: 15,
    expertFields: ['Newborn Specialist', 'Hotel Care', 'Special Needs'],
    rating: 5.0,
    reviewsCount: 56,
    cprCertified: true,
    cprCertificateUrl: 'cpr_meera_nair.pdf',
    cprVerifiedState: 'verified',
    backgroundChecked: true,
    availability: 'available',
    hourlyRate: 500,
    locationCoordinates: { lat: 19.0300, lng: 72.8300 }, // Mumbai South West (4-5 km away)
    bio: '15+ years of global childcare experience. CPR certified, specialized in maternity transition, twins, and evening and weekend on-call care.'
  },
  {
    userId: 'nan-4',
    name: 'Rohan Jha',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    age: 26,
    experienceYears: 4,
    expertFields: ['Sports & Activities', 'Homework Support', 'Weekend Outings'],
    rating: 4.7,
    reviewsCount: 15,
    cprCertified: true,
    cprCertificateUrl: 'cpr_rohan_jha.pdf',
    cprVerifiedState: 'verified',
    backgroundChecked: true,
    availability: 'available',
    hourlyRate: 320,
    locationCoordinates: { lat: 19.0900, lng: 72.9000 }, // Mumbai East (3 km away)
    bio: 'Male nanny ("manny") specialized in active boys, sports activities, school pickups, homework support, and science projects.'
  },
  {
    userId: 'nan-5',
    name: 'Sushma Reddy',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200',
    age: 19,
    experienceYears: 1,
    expertFields: ['Babysitting', 'Hotel Care', 'Toddlers'],
    rating: 4.5,
    reviewsCount: 4,
    cprCertified: false,
    cprCertificateUrl: null,
    cprVerifiedState: 'none',
    backgroundChecked: true,
    availability: 'part-time',
    hourlyRate: 250,
    locationCoordinates: { lat: 19.0500, lng: 72.8800 }, // Chembur
    bio: 'College student looking to help families with babysitting on weeknights or weddings. Very caring, loves playing board games and teaching art.'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    nannyId: 'nan-1',
    parentName: 'Ramesh Patel',
    rating: 5,
    comment: 'Ananya is an absolute blessing! She has been picking up our 3-year old from preschool. Our child feels extremely safe with her.',
    date: '2026-05-18'
  },
  {
    id: 'rev-2',
    nannyId: 'nan-1',
    parentName: 'Sunita Sen',
    rating: 5,
    comment: 'Punctual, professional, and very thorough with child safety. She shared live location updates during transport!',
    date: '2026-05-10'
  },
  {
    id: 'rev-3',
    nannyId: 'nan-2',
    parentName: 'Alok Gupta',
    rating: 5,
    comment: 'Priyanka was marvelous. She watched both our children over the weekend and they made excellent craft projects together. Recommended!',
    date: '2026-05-15'
  },
  {
    id: 'rev-4',
    nannyId: 'nan-3',
    parentName: 'Dipti Verma',
    rating: 5,
    comment: 'Meera Nair is simply a champion newborn whisperer. She took exceptional care of our infant under challenging times.',
    date: '2026-04-29'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b-101',
    parentId: 'parent-1',
    parentName: 'Aarav Mehta',
    parentPhone: '9876543210',
    parentEmail: 'aarav.mehta@example.com',
    nannyId: 'nan-1',
    nannyName: 'Ananya Sharma',
    serviceType: 'Pick-up from preschool',
    packageName: 'Flexible Hourly Plan',
    childAge: '4 years',
    placeOfResidence: 'Andheri West, Mumbai',
    childrenInfo: 'Loves building blocks, allergic to peanuts.',
    preferredContactTime: 'Weekdays 8AM–5PM',
    status: 'completed',
    totalAmount: 2599,
    createdAt: '2026-05-01T10:30:00Z',
    bookingDate: '2026-05-03'
  },
  {
    id: 'b-102',
    parentId: 'parent-1',
    parentName: 'Aarav Mehta',
    parentPhone: '9876543210',
    parentEmail: 'aarav.mehta@example.com',
    nannyId: 'nan-2',
    nannyName: 'Priyanka Das',
    serviceType: 'Childcare at weekends & evenings',
    packageName: 'Balanced Care Plan',
    childAge: '1.5 & 5 years',
    placeOfResidence: 'Andheri West, Mumbai',
    childrenInfo: 'Two siblings, sibling care needed for Friday evenings and Saturdays.',
    preferredContactTime: 'Weekdays 8AM–5PM',
    status: 'accepted',
    totalAmount: 3599,
    createdAt: '2026-05-20T14:15:00Z',
    bookingDate: '2026-05-28'
  }
];

export const FAQS = [
  {
    q: 'How do you verify the credentials of nannies?',
    a: 'Every nanny on Nanny Child Care undergoes strict multi-point checks including 100% manual criminal background verifications, document check (Aadhaar/Identity), and clinical CPR certification audits. Look for the "Background Verified" and "CPR Certified" badges on their profiles.'
  },
  {
    q: 'What is the CPR Certificate verification?',
    a: 'Nannies submit their physical CPR and Pediatric First Aid certification documentation. Admin reviews and manually approves them. For our Package 3 (Premium Dedicated Plan), only verified CPR-certified nannies are eligible to operate.'
  },
  {
    q: 'How does payment work?',
    a: 'You can book a monthly service package or custom booking securely online. Funds are held in escrow on our secure child-safe platform and disbursed to your child care worker proportionally as hours are utilized. No evening or weekend surcharges!'
  },
  {
    q: 'Can I change my nanny if we don’t fit?',
    a: 'Absolutely. Customer comfort and safety is our top priority. If you encounter any personality mismatch, your Dedicated Family Coordinator will match you with a substitute nanny immediately at no extra cost.'
  },
  {
    q: 'What if an incident occurs or I have a complaint?',
    a: 'You can voice issues directly using our Incident Reporting and Complaints system in the app. This alerts our administrative monitoring board instantly. We also feature an Emergency Instant Contact hotline on every dashboard.'
  }
];
