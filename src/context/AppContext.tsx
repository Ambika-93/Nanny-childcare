/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppUser, NannyProfile, Booking, Review, Complaint, Message, UserRole, ServicePackage } from '../types';
import { INITIAL_NANNIES, INITIAL_REVIEWS, INITIAL_BOOKINGS } from '../data/mockData';

interface AppContextType {
  currentUser: AppUser | null;
  activeRole: UserRole;
  nannies: NannyProfile[];
  bookings: Booking[];
  reviews: Review[];
  complaints: Complaint[];
  messages: Message[];
  notifications: Array<{ id: string; text: string; time: string; read: boolean }>;
  language: 'en' | 'hi' | 'es';
  isDarkMode: boolean;
  favorites: string[];
  
  // Actions
  login: (email: string, role: UserRole) => Promise<void>;
  phoneLogin: (phone: string, role: UserRole) => Promise<void>;
  signup: (fullName: string, email: string, phone: string, role: UserRole, location: string) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  toggleLanguage: () => void;
  toggleDarkMode: () => void;
  
  // Favorites
  toggleFavorite: (nannyId: string) => void;
  
  // Booking Form & Package Submissions
  createBooking: (bookingData: Omit<Booking, 'id' | 'parentId' | 'parentName' | 'parentPhone' | 'parentEmail' | 'createdAt' | 'status'>) => void;
  updateBookingStatus: (bookingId: string, status: Booking['status']) => void;
  
  // Nanny specific
  updateNannyProfile: (updates: Partial<NannyProfile>) => void;
  uploadCPRCertificate: (fileName: string) => void;
  addEarning: (nannyId: string, amount: number) => void;
  
  // Reviews & Feedback
  addReview: (nannyId: string, parentName: string, rating: number, comment: string) => void;
  addComplaint: (accusedId: string, accusedName: string, description: string) => void;
  
  // Real-time Chat
  sendMessage: (receiverId: string, content: string) => void;
  
  // Admin Actions
  verifyCPRCertificate: (nannyId: string, approve: boolean) => void;
  verifyBackgroundBadge: (nannyId: string, hasBadge: boolean) => void;
  resolveComplaint: (complaintId: string, status: Complaint['status']) => void;
  deleteUser: (userId: string) => void;
  addNotification: (text: string) => void;
  clearNotifications: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load state from localStorage or initialize with defaults
  const [currentUser, setCurrentUser] = useState<AppUser | null>(() => {
    const saved = localStorage.getItem('ncc_currentUser');
    if (saved) return JSON.parse(saved);
    // Default logged-in Parent to let them test immediately!
    return {
      id: 'parent-1',
      role: 'parent',
      fullName: 'Aarav Mehta',
      email: 'aarav.mehta@example.com',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      isVerified: true,
      location: 'Andheri West, Mumbai',
      joinedAt: '2026-05-10',
      favorites: ['nan-1', 'nan-3']
    };
  });

  const [activeRole, setActiveRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('ncc_activeRole');
    return (saved as UserRole) || 'parent';
  });

  const [nannies, setNannies] = useState<NannyProfile[]>(() => {
    const saved = localStorage.getItem('ncc_nannies');
    return saved ? JSON.parse(saved) : INITIAL_NANNIES;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('ncc_bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('ncc_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    const saved = localStorage.getItem('ncc_complaints');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'comp-1',
        reportedBy: 'parent-1',
        reporterName: 'Aarav Mehta',
        reportedRole: 'parent',
        accusedId: 'nan-5',
        accusedName: 'Sushma Reddy',
        description: 'Arrived 45 minutes late for the evening shift without prior notification.',
        createdAt: '2026-05-22T09:00:00Z',
        status: 'pending'
      }
    ];
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('ncc_messages');
    if (saved) return JSON.parse(saved);
    // Prefill with some messages for realism
    return [
      {
        id: 'msg-1',
        senderId: 'nan-1',
        receiverId: 'parent-1',
        content: 'Hello Aarav! I am really looking forward to caring for your child on Thursday.',
        timestamp: '2026-05-25T14:30:00Z'
      },
      {
        id: 'msg-2',
        senderId: 'parent-1',
        receiverId: 'nan-1',
        content: 'Hi Ananya, thank you! Please remember that he is allergic to peanuts. See you soon.',
        timestamp: '2026-05-25T14:35:00Z'
      }
    ];
  });

  const [notifications, setNotifications] = useState<Array<{ id: string; text: string; time: string; read: boolean }>>(() => {
    const saved = localStorage.getItem('ncc_notifications');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'not-1', text: 'Welcome to Nanny Child Care! Your family profile is strictly secure.', time: 'Just now', read: false },
      { id: 'not-2', text: 'Verified nanny Ananya Sharma is now nearby!', time: '1 hour ago', read: false }
    ];
  });

  const [language, setLanguage] = useState<'en' | 'hi' | 'es'>(() => {
    return (localStorage.getItem('ncc_language') as 'en' | 'hi' | 'es') || 'en';
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('ncc_darkMode') === 'true';
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    return currentUser?.favorites || ['nan-1', 'nan-3'];
  });

  // Keep state synced with LocalStorage
  useEffect(() => {
    localStorage.setItem('ncc_currentUser', currentUser ? JSON.stringify(currentUser) : '');
    if (currentUser) {
      setFavorites(currentUser.favorites || []);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('ncc_activeRole', activeRole);
  }, [activeRole]);

  useEffect(() => {
    localStorage.setItem('ncc_nannies', JSON.stringify(nannies));
  }, [nannies]);

  useEffect(() => {
    localStorage.setItem('ncc_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('ncc_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('ncc_complaints', JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    localStorage.setItem('ncc_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('ncc_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('ncc_language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('ncc_darkMode', String(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Push notifications simulating
  const addNotification = (text: string) => {
    const newNotif = {
      id: 'not-' + Math.random().toString(36).substr(2, 9),
      text,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Auth implementation
  const login = async (email: string, role: UserRole) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // Check if nanny profile already exists or create new
    let userAvatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200';
    if (role === 'nanny') {
      userAvatar = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200';
      // Ensure there is a nanny profile
      const exists = nannies.some(n => n.userId === 'nan-current');
      if (!exists) {
        const newNannyProfile: NannyProfile = {
          userId: 'nan-current',
          name: email.split('@')[0],
          avatar: userAvatar,
          age: 28,
          experienceYears: 4,
          expertFields: ['General childcare', 'Sibling care with nanny'],
          rating: 5.0,
          reviewsCount: 0,
          cprCertified: false,
          cprCertificateUrl: null,
          cprVerifiedState: 'none',
          backgroundChecked: true, // Auto checked for demo convenience
          availability: 'available',
          hourlyRate: 300,
          locationCoordinates: { lat: 19.0760, lng: 72.8777 },
          bio: 'Newly registered child care professional eager to connect with wonderful families!'
        };
        setNannies(prev => [...prev, newNannyProfile]);
      }
    } else if (role === 'admin') {
      userAvatar = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200';
    }

    const newUser: AppUser = {
      id: role === 'nanny' ? 'nan-current' : (role === 'admin' ? 'admin-1' : 'parent-new'),
      role,
      fullName: email.split('@')[0].toUpperCase(),
      email,
      phone: '+91 99999 88888',
      avatar: userAvatar,
      isVerified: true,
      location: 'Mumbai, India',
      joinedAt: new Date().toISOString().split('T')[0],
      balance: role === 'nanny' ? 14500 : 0,
      favorites: []
    };

    setCurrentUser(newUser);
    setActiveRole(role);
    addNotification(`Signed in successfully as ${role}`);
  };

  const phoneLogin = async (phone: string, role: UserRole) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const normalizedEmail = `${phone.replace(/[^0-9]/g, '')}@nannycare.com`;
    await login(normalizedEmail, role);
  };

  const signup = async (fullName: string, email: string, phone: string, role: UserRole, location: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userId = role === 'nanny' ? 'nan-current' : 'parent-' + Math.random().toString(36).substr(2, 5);

    if (role === 'nanny') {
      const newNannyProfile: NannyProfile = {
        userId,
        name: fullName,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
        age: 26,
        experienceYears: 3,
        expertFields: ['General childcare'],
        rating: 5.0,
        reviewsCount: 0,
        cprCertified: false,
        cprCertificateUrl: null,
        cprVerifiedState: 'none',
        backgroundChecked: true,
        availability: 'available',
        hourlyRate: 300,
        locationCoordinates: { lat: 19.0800, lng: 72.8800 },
        bio: 'Dedicated child care provider. Ready to assist families with high fidelity care.'
      };
      setNannies(prev => [...prev, newNannyProfile]);
    }

    const newUser: AppUser = {
      id: userId,
      role,
      fullName,
      email,
      phone,
      avatar: role === 'nanny' 
        ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      isVerified: true,
      location,
      joinedAt: new Date().toISOString().split('T')[0],
      balance: role === 'nanny' ? 0 : 0,
      favorites: []
    };

    setCurrentUser(newUser);
    setActiveRole(role);
    addNotification(`Welcome and signed up successfully as ${fullName}!`);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('ncc_currentUser');
    addNotification('Logged out successfully.');
  };

  const switchRole = (role: UserRole) => {
    setActiveRole(role);
    addNotification(`Switched dashboard view to ${role} role.`);
  };

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'en' ? 'hi' : prev === 'hi' ? 'es' : 'en'));
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  // Favorite toggle
  const toggleFavorite = (nannyId: string) => {
    if (!currentUser) return;
    const currentFavs = currentUser.favorites || [];
    let updated: string[];
    if (currentFavs.includes(nannyId)) {
      updated = currentFavs.filter(id => id !== nannyId);
      addNotification('Removed nanny from favorites.');
    } else {
      updated = [...currentFavs, nannyId];
      addNotification('Added nanny to favorites!');
    }
    setCurrentUser({
      ...currentUser,
      favorites: updated
    });
  };

  // Booking functions
  const createBooking = (bookingData: Omit<Booking, 'id' | 'parentId' | 'parentName' | 'parentPhone' | 'parentEmail' | 'createdAt' | 'status'>) => {
    if (!currentUser) return;
    const newBooking: Booking = {
      ...bookingData,
      id: 'b-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
      parentId: currentUser.id,
      parentName: currentUser.fullName,
      parentPhone: currentUser.phone,
      parentEmail: currentUser.email,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    setBookings(prev => [newBooking, ...prev]);
    addNotification(`Booking request for "${bookingData.serviceType}" successfully submitted!`);
    
    // Multi-user logic: Simulating pushing note to nanny or coordinators
    if (bookingData.nannyId) {
      addNotification(`Push Notification sent to ${bookingData.nannyName}!`);
    } else {
      addNotification('Your Family Coordinator has been notified, seeking ideal nannies.');
    }
  };

  const updateBookingStatus = (bookingId: string, status: Booking['status']) => {
    setBookings(prev => prev.map(bk => {
      if (bk.id === bookingId) {
        // Earnings simulation upon completion
        if (status === 'completed' && bk.nannyId) {
          addEarning(bk.nannyId, bk.totalAmount);
          addNotification(`Nanny received payment of ₹${bk.totalAmount}!`);
        }
        addNotification(`Booking status updated to ${status}`);
        return { ...bk, status };
      }
      return bk;
    }));
  };

  // Nanny features
  const updateNannyProfile = (updates: Partial<NannyProfile>) => {
    if (!currentUser || currentUser.role !== 'nanny') return;
    setNannies(prev => prev.map(nan => {
      if (nan.userId === currentUser.id) {
        return { ...nan, ...updates };
      }
      return nan;
    }));
    addNotification('Nanny profile settings saved.');
  };

  const uploadCPRCertificate = (fileName: string) => {
    if (!currentUser || currentUser.role !== 'nanny') return;
    setNannies(prev => prev.map(nan => {
      if (nan.userId === currentUser.id) {
        return {
          ...nan,
          cprCertified: false, // Wait for admin approval
          cprCertificateUrl: fileName,
          cprVerifiedState: 'pending'
        };
      }
      return nan;
    }));
    addNotification('CPR Certificate uploaded and submitted to Admin for verification.');
  };

  const addEarning = (nannyId: string, amount: number) => {
    // 10% commission deduction for the company
    const actualEarnings = Math.round(amount * 0.9);
    setNannies(prev => prev.map(nan => {
      if (nan.userId === nannyId) {
        // If current user is this nanny, update balance
        if (currentUser && currentUser.id === nannyId) {
          setCurrentUser(u => u ? { ...u, balance: (u.balance || 0) + actualEarnings } : null);
        }
        return nan; // in-memory tracking
      }
      return nan;
    }));
  };

  // Reviews & Complaints
  const addReview = (nannyId: string, parentName: string, rating: number, comment: string) => {
    const newRev: Review = {
      id: 'rev-' + Math.random().toString(36).substr(2, 5),
      nannyId,
      parentName,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    };
    
    setReviews(prev => [newRev, ...prev]);
    
    // Recalculate average rating of nanny
    setNannies(prev => prev.map(nan => {
      if (nan.userId === nannyId) {
        const nannyReviews = [newRev, ...reviews.filter(r => r.nannyId === nannyId)];
        const totalRating = nannyReviews.reduce((sum, r) => sum + r.rating, 0);
        const avg = Math.round((totalRating / nannyReviews.length) * 10) / 10;
        return {
          ...nan,
          rating: avg,
          reviewsCount: nannyReviews.length
        };
      }
      return nan;
    }));

    addNotification('Thank you for submitting feedback!');
  };

  const addComplaint = (accusedId: string, accusedName: string, description: string) => {
    if (!currentUser) return;
    const newComp: Complaint = {
      id: 'comp-' + Math.random().toString(36).substr(2, 5),
      reportedBy: currentUser.id,
      reporterName: currentUser.fullName,
      reportedRole: currentUser.role as 'parent' | 'nanny',
      accusedId,
      accusedName,
      description,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    
    setComplaints(prev => [newComp, ...prev]);
    addNotification('Safety Report filed. Our admin team will investigate immediately.');
  };

  // Chat System
  const sendMessage = (receiverId: string, content: string) => {
    if (!currentUser) return;
    const newMsg: Message = {
      id: 'msg-' + Math.random().toString(36).substr(2, 9),
      senderId: currentUser.id,
      receiverId,
      content,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, newMsg]);
    
    // Interactive Simulation logic: Let Nanny/Parent reply automatically if user chats!
    setTimeout(() => {
      const responses = [
        "That sounds wonderful! I will make sure everything is taken care of.",
        "Perfect, thank you for clarifying! Looking forward to meeting you.",
        "Understood. Child health & comfort is my top priority.",
        "Yes, I am fully free and available during those hours.",
        "Hello! I saw your booking request, excited to connect soon."
      ];
      const randomReply = responses[Math.floor(Math.random() * responses.length)];
      
      const replyMsg: Message = {
        id: 'msg-' + Math.random().toString(36).substr(2, 9),
        senderId: receiverId,
        receiverId: currentUser.id,
        content: `[Simulated Reply] ${randomReply}`,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, replyMsg]);
      addNotification(`New chat message received!`);
    }, 2000);
  };

  // Admin Tools
  const verifyCPRCertificate = (nannyId: string, approve: boolean) => {
    setNannies(prev => prev.map(nan => {
      if (nan.userId === nannyId) {
        return {
          ...nan,
          cprCertified: approve,
          cprVerifiedState: approve ? 'verified' : 'rejected'
        };
      }
      return nan;
    }));
    addNotification(`Admin approved/verified CPR Certificate for ${nannyId}`);
  };

  const verifyBackgroundBadge = (nannyId: string, hasBadge: boolean) => {
    setNannies(prev => prev.map(nan => {
      if (nan.userId === nannyId) {
        return {
          ...nan,
          backgroundChecked: hasBadge
        };
      }
      return nan;
    }));
    addNotification(`Admin updated background verification badge.`);
  };

  const resolveComplaint = (complaintId: string, status: Complaint['status']) => {
    setComplaints(prev => prev.map(comp => {
      if (comp.id === complaintId) {
        return { ...comp, status };
      }
      return comp;
    }));
    addNotification(`Incident Report updated to: ${status}`);
  };

  const deleteUser = (userId: string) => {
    setNannies(prev => prev.filter(n => n.userId !== userId));
    addNotification(`User ${userId} has been suspended the platform.`);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        activeRole,
        nannies,
        bookings,
        reviews,
        complaints,
        messages,
        notifications,
        language,
        isDarkMode,
        favorites,
        login,
        phoneLogin,
        signup,
        logout,
        switchRole,
        toggleLanguage,
        toggleDarkMode,
        toggleFavorite,
        createBooking,
        updateBookingStatus,
        updateNannyProfile,
        uploadCPRCertificate,
        addEarning,
        addReview,
        addComplaint,
        sendMessage,
        verifyCPRCertificate,
        verifyBackgroundBadge,
        resolveComplaint,
        deleteUser,
        addNotification,
        clearNotifications
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
