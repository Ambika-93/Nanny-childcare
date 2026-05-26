/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'parent' | 'nanny' | 'admin';

export interface AppUser {
  id: string;
  role: UserRole;
  fullName: string;
  email: string;
  phone: string;
  avatar: string;
  isVerified: boolean;
  location: string;
  joinedAt: string;
  balance?: number; // for nanny tracking earnings
  favorites?: string[]; // for parent favorite nanny IDs
}

export interface NannyProfile {
  userId: string;
  name: string;
  avatar: string;
  age: number; // 18-85
  experienceYears: number;
  expertFields: string[];
  rating: number;
  reviewsCount: number;
  cprCertified: boolean;
  cprCertificateUrl: string | null;
  cprVerifiedState: 'none' | 'pending' | 'verified' | 'rejected';
  backgroundChecked: boolean;
  availability: 'available' | 'busy' | 'part-time';
  hourlyRate: number;
  locationCoordinates: { lat: number; lng: number };
  bio: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  price: number;
  hours: string;
  maxChildren: number;
  features: string[];
  color: string;
}

export interface Booking {
  id: string;
  parentId: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  nannyId: string | null; // Null means custom package looking for coordinator matching
  nannyName: string | null;
  serviceType: string;
  packageName: string | null;
  childAge: string;
  placeOfResidence: string;
  childrenInfo: string;
  preferredContactTime: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed' | 'cancelled';
  totalAmount: number;
  createdAt: string;
  bookingDate: string;
}

export interface Review {
  id: string;
  nannyId: string;
  parentName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Complaint {
  id: string;
  reportedBy: string; // User ID of reporter
  reporterName: string;
  reportedRole: 'parent' | 'nanny';
  accusedId: string; // User ID of accused
  accusedName: string;
  description: string;
  createdAt: string;
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed';
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
}
