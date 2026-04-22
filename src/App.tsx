/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, FormEvent, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { onAuthStateChanged, signInWithPopup, signOut, User as FirebaseUser } from 'firebase/auth';
import { auth, googleProvider } from './lib/firebase';
import { 
  Search, 
  CreditCard, 
  Bus, 
  HeartPulse, 
  GraduationCap, 
  Hammer, 
  Trash2,
  ArrowLeft,
  CheckCircle2,
  LayoutGrid,
  Settings,
  ShieldCheck,
  Home,
  Bell,
  Sparkles,
  Info,
  User,
  X,
  History,
  Calendar,
  AlertCircle,
  LogOut,
  LogIn,
  Lock,
  Bookmark,
  Star,
  Map,
  ShieldEllipsis,
  Clock,
  Moon,
  Sun,
  ShieldAlert,
  FileText,
  Type,
  Eye,
  MessageSquareQuote,
  Activity as ActivityIcon,
  MousePointer2,
  PhoneCall,
  Menu,
  Zap,
  ExternalLink,
  Fingerprint,
  TrainFront,
  Stethoscope,
  HardHat,
  Recycle,
  ParkingCircle,
  Download,
  Share2,
  Layers,
  Baby,
  Receipt,
  Vote,
  Building2,
  CalendarDays,
  BellRing,
  LibraryBig,
  Truck,
  Dog
} from 'lucide-react';

import LanguageSelector from './components/LanguageSelector';
import ServiceCard from './components/ServiceCard';
import ChatAssistant from './components/ChatAssistant';
import { LanguageCode, ServiceCategory } from './types';
import { translations } from './translations';

function CivicLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M3 21H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M5 21V10L12 3L19 10V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 21V14H15V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="10" r="2" fill="currentColor"/>
      <path d="M7 10H8M16 10H17M10 7H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function Avatar({ src, name, size = 'md' }: { src?: string, name: string, size?: 'sm' | 'md' }) {
  const [hasError, setHasError] = useState(false);
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const sizeClasses = size === 'sm' ? 'w-full h-full' : 'w-12 h-12';
  
  if (src && !hasError) {
    return (
      <div className={`${sizeClasses} bg-slate-200 rounded-full overflow-hidden shrink-0`}>
        <img 
          src={src} 
          alt={name} 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  return (
    <div className={`${sizeClasses} bg-civic-accent text-white flex items-center justify-center rounded-full shrink-0 font-extrabold tracking-tighter ${size === 'sm' ? 'text-[9px]' : 'text-sm'}`}>
      {initials || <User className="w-1/2 h-1/2" />}
    </div>
  );
}

const ADMIN_EMAIL = 'jaiswaldhairya703@gmail.com';

const categories: ServiceCategory[] = [
  { id: 'id_card', icon: Fingerprint, colorClass: 'bg-blue-600', externalUrl: 'https://myaadhaar.uidai.gov.in/', category: 'personal' },
  { id: 'transport', icon: TrainFront, colorClass: 'bg-green-600', externalUrl: 'https://parivahan.gov.in/', category: 'mobility' },
  { id: 'health', icon: Stethoscope, colorClass: 'bg-red-500', externalUrl: 'https://www.nha.gov.in/', category: 'personal' },
  { id: 'education', icon: GraduationCap, colorClass: 'bg-purple-600', externalUrl: 'https://www.education.gov.in/', category: 'personal' },
  { id: 'permits', icon: HardHat, colorClass: 'bg-orange-500', externalUrl: 'https://www.nsws.gov.in/', category: 'infrastructure' },
  { id: 'waste', icon: Recycle, colorClass: 'bg-stone-600', externalUrl: 'https://swachhbharatmission.gov.in/', category: 'civic' },
  { id: 'parking', icon: ParkingCircle, colorClass: 'bg-indigo-600', externalUrl: 'https://echallan.parivahan.gov.in/', category: 'mobility' },
  { id: 'birth_cert', icon: Baby, colorClass: 'bg-pink-500', category: 'personal' },
  { id: 'tax_portal', icon: Receipt, colorClass: 'bg-emerald-600', category: 'infrastructure' },
  { id: 'voter_id', icon: Vote, colorClass: 'bg-sky-600', category: 'civic' },
  { id: 'business', icon: Building2, colorClass: 'bg-cyan-700', category: 'infrastructure' },
  { id: 'community', icon: CalendarDays, colorClass: 'bg-teal-500', category: 'civic' },
  { id: 'emergency_alert', icon: BellRing, colorClass: 'bg-red-600', category: 'civic' },
  { id: 'senior', icon: HeartPulse, colorClass: 'bg-rose-500', category: 'personal' },
  { id: 'library', icon: LibraryBig, colorClass: 'bg-violet-600', category: 'personal' },
  { id: 'street_report', icon: Truck, colorClass: 'bg-slate-700', category: 'infrastructure' },
  { id: 'animal', icon: Dog, colorClass: 'bg-amber-600', category: 'personal' },
];

interface Activity {
  id: string;
  title: string;
  status: string;
  progress: number;
  color: string;
  estimatedCompletion: string;
  stages: {
    label: string;
    description: string;
    status: 'completed' | 'current' | 'pending';
  }[];
  requiredActions: string[];
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>('en');
  const [currentView, setCurrentView] = useState<'home' | 'services' | 'service' | 'apps' | 'settings' | 'vault' | 'requests'>('home');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | 'all'>('all');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [userAvatar, setUserAvatar] = useState<string | null>(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isTwoFactorEnabled, setIsTwoFactorEnabled] = useState(false);
  const [isEmailNotifsEnabled, setIsEmailNotifsEnabled] = useState(true);
  const [appointments] = useState([
    { id: '1', title: 'Biometric Appointment', date: '2024-05-12', time: '10:30 AM', location: 'City Hall, Room 204' }
  ]);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [authUser, setAuthUser] = useState<FirebaseUser | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [bookmarks, setBookmarks] = useState<string[]>(['id_card']);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isKeyboardNav, setIsKeyboardNav] = useState(false);
  const [isScreenReaderOptimized, setIsScreenReaderOptimized] = useState(false);
  const [textSize, setTextSize] = useState<'normal' | 'large'>('normal');
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isVaultSyncing, setIsVaultSyncing] = useState(false);
  const [viewingDocument, setViewingDocument] = useState<string | null>(null);
  const [vaultDocuments, setVaultDocuments] = useState([
    { id: 'v-101', title: 'Birth Certificate', date: '2024-01-15', size: '1.2 MB', status: 'Verified' },
    { id: 'v-102', title: 'Property Tax Certification', date: '2023-11-20', size: '4.5 MB', status: 'Official' },
    { id: 'v-103', title: 'Income Tax Clearance', date: '2024-03-01', size: '0.8 MB', status: 'Verified' },
    { id: 'v-104', title: 'Property Deed (MCD)', date: '2022-06-12', size: '12.4 MB', status: 'Permanent' }
  ]);

  const handleUploadDocument = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsVaultSyncing(true);
      setTimeout(() => {
        const newDoc = {
          id: `v-${Math.floor(Math.random() * 900) + 100}`,
          title: file.name,
          date: new Date().toISOString().split('T')[0],
          size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
          status: 'Processing'
        };
        setVaultDocuments(prev => [...prev, newDoc]);
        setIsVaultSyncing(true);
        setTimeout(() => setIsVaultSyncing(false), 1000);
      }, 1500);
    }
  };

  const handleViewDocument = (docTitle: string) => {
    setViewingDocument(docTitle);
  };
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const toggleBookmark = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setBookmarks(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const isAdmin = true; // Every user is treated as a full user for this prototype
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      setIsAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigateTo('home');
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const [notifications, setNotifications] = useState<{id: number, title: string, time: string}[]>([
    { id: 1, title: 'Your Passport application was received', time: '2m ago' },
    { id: 2, title: 'Weekly City Newsletter is available', time: '1h ago' }
  ]);

  const [activities, setActivities] = useState<Activity[]>([
    {
      id: 'REQ-8712',
      title: 'Passport Renewal',
      status: 'Awaiting biometric scan',
      progress: 40,
      color: 'bg-amber-500',
      estimatedCompletion: 'May 12, 2026',
      stages: [
        { label: 'Application Submitted', description: 'Initial digital form received.', status: 'completed' },
        { label: 'Document Verification', description: 'Supporting identity documents verified.', status: 'completed' },
        { label: 'Biometric Scan', description: 'Visit City Hall Room 204 for fingerprinting.', status: 'current' },
        { label: 'Security Clearance', description: 'Internal background check process.', status: 'pending' },
        { label: 'Dispatch', description: 'Passport printing and postal delivery.', status: 'pending' },
      ],
      requiredActions: ['Schedule biometric appointment', 'Pay administrative fee ($45)']
    },
    {
      id: 'REQ-2290',
      title: 'Business Permit',
      status: 'In review by local council',
      progress: 85,
      color: 'bg-[#2563EB]',
      estimatedCompletion: 'April 28, 2026',
      stages: [
        { label: 'Initial Request', description: 'Business plan and location details submitted.', status: 'completed' },
        { label: 'Zoning Check', description: 'Compliance with city zoning laws confirmed.', status: 'completed' },
        { label: 'Fire Safety Inspection', description: 'On-site inspection completed.', status: 'completed' },
        { label: 'Council Review', description: 'Final approval from the local business council.', status: 'current' },
        { label: 'Issuance', description: 'Digital permit generation.', status: 'pending' },
      ],
      requiredActions: ['None - awaiting council decision']
    }
  ]);

  const t = useMemo(() => translations[lang], [lang]);

  const filteredCategories = categories.filter(cat => {
    const matchesSearch = t.services[cat.id]?.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.services[cat.id]?.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || cat.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const searchSuggestions = categories.filter(cat => 
    t.services[cat.id]?.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.services[cat.id]?.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleServiceClick = (id: string) => {
    setSelectedService(id);
    setCurrentView('service');
    setIsSubmitted(false);
  };

  const handleBack = () => {
    setCurrentView('home');
    setSelectedService(null);
    setIsSubmitted(false);
  };

  const navigateTo = (view: 'home' | 'services' | 'service' | 'apps' | 'settings' | 'vault' | 'requests') => {
    setCurrentView(view);
    if (view !== 'service') setSelectedService(null);
  };

  // Keyboard Navigation Support
  useEffect(() => {
    if (!isKeyboardNav) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      switch (e.key.toLowerCase()) {
        case 'h': navigateTo('home'); break;
        case 's': navigateTo('services'); break;
        case 'a': navigateTo('apps'); break;
        case 'v': navigateTo('vault'); break;
        case 'g': navigateTo('settings'); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isKeyboardNav, currentView]);

  const triggerAIHelp = (prompt: string) => {
    window.dispatchEvent(new CustomEvent('trigger-ai-help', { detail: { prompt } }));
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    // Add to Active Requests
    if (selectedService) {
      const newActivity: Activity = {
        id: `req-${Date.now()}`,
        title: t.services[selectedService].title,
        status: 'Verification in progress',
        progress: 15,
        color: 'bg-indigo-500',
        estimatedCompletion: 'Processing...',
        stages: [
          { label: 'Application Received', description: 'Your digital submission has been logged.', status: 'completed' },
          { label: 'Initial Audit', description: 'Checking document preliminary validity.', status: 'current' },
          { label: 'Verification', description: 'Cross-referencing with central database.', status: 'pending' },
          { label: 'Approval', description: 'Final municipal review.', status: 'pending' },
          { label: 'Completion', description: 'Official record updated.', status: 'pending' },
        ],
        requiredActions: ['Upload Proof of Address in Vault']
      };
      setActivities(prev => [newActivity, ...prev]);
    }
    
    // Redirect to official Indian Govt Portal after a brief success message
    const portalUrl = categories.find(c => c.id === selectedService)?.externalUrl;
    if (portalUrl) {
      setTimeout(() => {
        window.open(portalUrl, '_blank');
        handleBack();
      }, 2000);
    } else {
      setTimeout(() => {
        handleBack();
      }, 3000);
    }
  };

  return (
    <div className={`flex h-screen w-full transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} ${isHighContrast ? 'is-high-contrast' : ''} ${textSize === 'large' ? 'is-large-text text-lg' : 'text-base'} ${isScreenReaderOptimized ? 'is-sr-optimized' : ''} overflow-hidden`}>
      {/* Sidebar Navigation */}
      <nav 
        role="navigation" 
        aria-label="Main Navigation"
        className={`w-20 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-civic-primary border-slate-800'} border-r flex flex-col items-center py-6 gap-8 shrink-0 text-white z-50`}
      >
        <div 
          onClick={handleBack}
          aria-label="Go to Home"
          role="button"
          tabIndex={0}
          onKeyPress={(e) => e.key === 'Enter' && handleBack()}
          className="w-12 h-12 bg-civic-accent rounded-xl flex items-center justify-center shadow-lg shadow-civic-accent/20 cursor-pointer hover:scale-105 transition-transform group relative"
        >
          {/* Logo / Home Button */}
          <CivicLogo className="w-8 h-8" />
          <div className="absolute -top-1 -right-1 bg-green-500 rounded-full p-0.5 border border-slate-900 shadow-sm">
            <CheckCircle2 className="w-2 h-2 text-white" />
          </div>
        </div>
        <div className="flex flex-col gap-6 opacity-60 text-[10px] text-center font-medium uppercase tracking-wider">
          <div 
            onClick={() => navigateTo('home')}
            aria-label="Home"
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && navigateTo('home')}
            className={`flex flex-col items-center gap-1.5 cursor-pointer hover:opacity-100 transition-opacity ${currentView === 'home' ? 'text-[#60A5FA] opacity-100' : ''} relative`}
          >
            <Home className="w-5 h-5" />
            {isKeyboardNav && <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[8px] px-1 rounded shadow-sm font-bold">H</span>}
            Home
          </div>
          <div 
            onClick={() => navigateTo('apps')}
            aria-label="Municipal Apps"
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && navigateTo('apps')}
            className={`flex flex-col items-center gap-1.5 cursor-pointer hover:opacity-100 transition-opacity ${currentView === 'apps' ? 'text-[#60A5FA] opacity-100' : ''} relative`}
          >
            <LayoutGrid className="w-5 h-5" />
            {isKeyboardNav && <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[8px] px-1 rounded shadow-sm font-bold">A</span>}
            Apps
          </div>
          <div 
            onClick={() => navigateTo('services')}
            aria-label="City Services"
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && navigateTo('services')}
            className={`flex flex-col items-center gap-1.5 cursor-pointer hover:opacity-100 transition-opacity ${['services', 'service'].includes(currentView) ? 'text-[#60A5FA] opacity-100' : ''} relative`}
          >
            <ShieldCheck className="w-5 h-5" />
            {isKeyboardNav && <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[8px] px-1 rounded shadow-sm font-bold">S</span>}
            Services
          </div>
          <div 
            onClick={() => navigateTo('vault')}
            aria-label="Document Vault"
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && navigateTo('vault')}
            className={`flex flex-col items-center gap-1.5 cursor-pointer hover:opacity-100 transition-opacity ${currentView === 'vault' ? 'text-[#60A5FA] opacity-100' : ''} relative`}
          >
            <FileText className="w-5 h-5" />
            {isKeyboardNav && <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[8px] px-1 rounded shadow-sm font-bold">V</span>}
            Vault
          </div>
          <div 
            onClick={() => navigateTo('settings')}
            aria-label="Settings"
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && navigateTo('settings')}
            className={`flex flex-col items-center gap-1.5 transition-opacity relative cursor-pointer hover:opacity-100 ${currentView === 'settings' ? 'text-[#60A5FA] opacity-100' : ''}`}
            title="Settings"
          >
            <Settings className="w-5 h-5" />
            {isKeyboardNav && <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[8px] px-1 rounded shadow-sm font-bold">G</span>}
            Settings
          </div>
        </div>
        
        {/* Quick Accessibility Toggles */}
        <div className="mt-4 flex flex-col gap-4 items-center">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button 
            onClick={() => setTextSize(prev => prev === 'normal' ? 'large' : 'normal')}
            className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
          >
            <Type className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-auto mb-4 flex flex-col items-center gap-4">
          <a 
            href="https://india.gov.in" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2 bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors shadow-sm cursor-pointer"
            title="Official Government Portal"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
          <div className="w-10 h-10 bg-slate-800 rounded-full border-2 border-slate-700 flex items-center justify-center overflow-hidden cursor-pointer hover:border-[#2563EB] transition-colors group relative">
            <Avatar 
              src={authUser?.photoURL || userAvatar || undefined} 
              name={authUser?.displayName || "Guest"}
              size="sm"
            />
          </div>
          <button 
            onClick={authUser ? handleLogout : handleLogin}
            className={`p-2 rounded-lg transition-colors ${authUser ? 'bg-slate-800 text-slate-400 hover:text-red-400' : 'bg-[#2563EB] text-white'}`}
            title={authUser ? "Sign Out" : "Sign In"}
          >
            {authUser ? <LogOut className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Feature 1: Announcement Bar */}
        <div className="bg-[#2563EB] text-white py-1.5 px-8 flex items-center justify-center gap-4 overflow-hidden relative">
          <motion.div 
            animate={{ x: [1000, -1000] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="whitespace-nowrap flex items-center gap-2"
          >
            <Zap className="w-3 h-3 text-amber-300" />
            <span className="text-[10px] font-bold uppercase tracking-widest">System Update: Digital Passports currently processing in 48 hours. Maintenance scheduled for Sunday at 02:00 AM. Stay updated.</span>
          </motion.div>
        </div>

        {/* Header */}
        <header className={`h-16 border-b flex items-center justify-between px-8 shrink-0 transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center gap-4 w-1/2">
              <div className="relative w-full max-w-lg">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    setIsSearchFocused(true);
                    if (currentView !== 'services') navigateTo('services');
                  }}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  placeholder={t.searchPlaceholder} 
                  className="w-full bg-slate-100 border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-[#2563EB] transition-all outline-none"
                />
                
                {/* Search Suggestions (Feature 2) */}
                <AnimatePresence>
                  {isSearchFocused && searchQuery.length > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-200 z-[60] overflow-hidden"
                    >
                      {searchSuggestions.length > 0 ? (
                        searchSuggestions.slice(0, 5).map(cat => (
                          <div 
                            key={cat.id} 
                            onClick={() => handleServiceClick(cat.id)}
                            className="p-3 hover:bg-slate-50 flex items-center gap-3 cursor-pointer transition-colors"
                          >
                            <cat.icon className="w-4 h-4 text-[#2563EB]" />
                            <div>
                              <p className="text-xs font-bold text-slate-900">{t.services[cat.id].title}</p>
                              <p className="text-[10px] text-slate-500 truncate">{t.services[cat.id].description}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-4 text-center text-xs text-slate-500 italic">No services found for "{searchQuery}"</div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-green-50 rounded-full border border-green-100">
              <ShieldEllipsis className="w-3.5 h-3.5 text-green-500" />
              <span className="text-[10px] font-bold text-green-700 uppercase tracking-tighter">Secure AES-256 Encryption</span>
            </div>
            <LanguageSelector currentLanguage={lang} onLanguageChange={setLang} />
            <div className="relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative p-1 hover:bg-slate-100 rounded-full transition-colors"
              >
                <Bell className={`w-5 h-5 ${isNotificationsOpen ? 'text-[#2563EB]' : 'text-slate-400'}`} />
                {notifications.length > 0 && (
                  <div className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></div>
                )}
              </button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsNotificationsOpen(false)} 
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-3 w-72 bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Notifications</h3>
                        {notifications.length > 0 && (
                          <button 
                            onClick={() => setNotifications([])}
                            className="text-[10px] text-[#2563EB] font-bold hover:underline"
                          >
                            Clear All
                          </button>
                        )}
                      </div>
                      <div className="max-h-[300px] overflow-y-auto">
                        {notifications.length > 0 ? (
                          <div className="flex flex-col">
                            {notifications.map((n) => (
                              <div key={n.id} className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer">
                                <p className="text-xs text-slate-700 font-medium mb-1">{n.title}</p>
                                <span className="text-[10px] text-slate-400">{n.time}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="p-8 text-center">
                            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                              <Bell className="w-5 h-5 text-slate-300" />
                            </div>
                            <p className="text-xs text-slate-400 font-medium italic">No new notifications</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Main Content Areas */}
        <main className="flex-1 p-6 grid grid-cols-12 gap-6 overflow-hidden relative">
          {/* Main Workspace (col-span-8) */}
          <section className="col-span-12 lg:col-span-8 flex flex-col gap-6 overflow-y-auto pr-2 scrollbar-hide">
            <AnimatePresence mode="wait">
              {currentView === 'home' && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-8"
                >
                  <div className="flex items-end justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-civic-accent rounded-2xl flex items-center justify-center shadow-xl shadow-civic-accent/30 text-white">
                        <CivicLogo className="w-8 h-8" />
                      </div>
                      <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">CivicLink <span className="text-civic-accent">Hub</span></h1>
                        <p className="text-xs text-slate-500">Official Municipal Command Center & Identity Vault</p>
                      </div>
                    </div>
                  </div>

                  {/* Dashboard Content */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                    {[
                      { label: 'Active Requests', value: activities.length.toString(), color: 'text-blue-600', action: () => navigateTo('requests') },
                      { label: 'Saved Services', value: bookmarks.length.toString(), color: 'text-slate-600', action: () => navigateTo('apps') },
                      { label: 'New Documents', value: vaultDocuments.length.toString(), color: 'text-amber-600', action: () => navigateTo('vault') },
                      { label: 'Upcoming Appts', value: appointments.length.toString(), color: 'text-green-600', action: () => {
                        alert(`Upcoming Appointment:\n\n${appointments[0].title}\nDate: ${appointments[0].date}\nTime: ${appointments[0].time}\nLocation: ${appointments[0].location}`);
                      } },
                    ].map((stat) => (
                      <div 
                        key={stat.label} 
                        onClick={stat.action}
                        className="hd-card p-4 cursor-pointer hover:shadow-md hover:border-civic-accent/40 transition-all group"
                      >
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1 group-hover:text-civic-accent transition-colors">{stat.label}</label>
                        <span className={`text-2xl font-black ${stat.color}`}>{stat.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col xl:flex-row gap-6">
                    {/* Feature 7: Profile Integrity */}
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-2">
                        <ActivityIcon className="w-4 h-4 text-[#2563EB]" />
                        <h3 className="text-sm font-bold">Profile Integrity</h3>
                      </div>
                      <div 
                        onClick={() => navigateTo('settings')}
                        className="hd-card p-6 relative overflow-hidden cursor-pointer group/profile hover:border-civic-accent/40"
                      >
                        <div className="flex justify-between items-center mb-4 transition-transform group-hover/profile:translate-x-1">
                          <div>
                            <p className="text-xs font-bold">Sarah Connor</p>
                            <p className="text-[10px] font-bold text-civic-accent uppercase tracking-widest leading-none mt-0.5">ID: CIV-9982-DX</p>
                          </div>
                          <Avatar name="Sarah Connor" size="md" />
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '88%' }}
                            className="bg-green-500 h-full"
                          />
                        </div>
                        <motion.div 
                          animate={{ scale: [1, 1.05, 1] }} 
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="absolute -right-4 -bottom-4 w-20 h-20 bg-green-500/10 rounded-full blur-xl"
                        />
                      </div>
                    </div>

                    {/* Feature 5: Active Tracking Feed */}
                    <div id="active-tracking-dashboard" className="flex-1 space-y-4 transition-all">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#2563EB]" />
                          <h3 className="text-sm font-bold text-slate-800">Active Tracking</h3>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{activities.length} Active</span>
                      </div>
                      
                      <div className="space-y-3">
                        {activities.slice(0, 2).map((activity) => (
                          <div 
                            key={activity.id} 
                            onClick={() => setSelectedActivity(activity)}
                            className="hd-card bg-white p-4 border-l-4 border-l-civic-accent group cursor-pointer hover:shadow-md transition-all"
                          >
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h4 className="text-xs font-bold text-slate-800">{activity.title}</h4>
                                <p className="text-[9px] font-bold text-civic-accent mt-0.5 tracking-wider uppercase">ID: {activity.id.toUpperCase()}</p>
                              </div>
                              <span className="text-[9px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-bold">{activity.progress}%</span>
                            </div>
                            <p className="text-[10px] text-slate-500 mb-3">{activity.status}</p>
                            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${activity.progress}%` }}
                                className={`h-full ${activity.color}`} 
                              />
                            </div>
                          </div>
                        ))}
                        {activities.length > 2 && (
                          <button 
                            onClick={() => navigateTo('requests')}
                            className="w-full py-2 border border-dashed border-slate-200 rounded-xl text-[10px] font-bold text-slate-400 hover:border-slate-300 hover:text-slate-600 transition-all"
                          >
                            + {activities.length - 2} more requests (View Tracking Center)
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Feature 1: Roadmap */}
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-2">
                        <Map className="w-4 h-4 text-[#2563EB]" />
                        <h3 className="text-sm font-bold text-slate-800">Your Civic Roadmap</h3>
                      </div>
                      <div className="hd-card bg-white p-4 space-y-4">
                        {[
                          { label: 'Identity Setup', status: 'done', t: 'Verified', action: () => navigateTo('vault') },
                          { label: 'Address Sync', status: 'current', t: 'In Progress', action: () => alert('Address synchronization is scheduled for next council sync cycle.') },
                          { label: 'E-Sign Enrollment', status: 'todo', t: 'Waiting', action: () => alert('E-Sign enrollment requires biometric verification. Please visit your nearest City Office.') },
                        ].map((step, i) => (
                          <div 
                            key={i} 
                            onClick={step.action}
                            className="flex items-center gap-3 cursor-pointer group/step"
                          >
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all group-hover/step:scale-110 ${step.status === 'done' ? 'bg-green-100 text-green-600' : step.status === 'current' ? 'bg-blue-100 text-[#2563EB]' : 'bg-slate-100 text-slate-400'}`}>
                              {step.status === 'done' ? '✓' : i + 1}
                            </div>
                            <div className="flex-1">
                              <p className={`text-[10px] font-bold leading-tight ${step.status === 'todo' ? 'text-slate-400' : 'text-slate-700'}`}>{step.label}</p>
                              <p className="text-[8px] text-slate-400 uppercase tracking-tighter">{step.t}</p>
                            </div>
                            {step.status === 'done' && <CheckCircle2 className="w-3 h-3 text-green-500" />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="hd-card bg-[#2563EB] text-white rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 overflow-hidden relative shadow-2xl border-none">
                    <div className="flex-1 z-10 space-y-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full border border-white/30 backdrop-blur-sm">
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white">Smart City Portal</span>
                      </div>
                      <h2 className="text-3xl font-bold leading-tight">Effortless access to municipal future.</h2>
                      <p className="text-sm text-blue-50 max-w-md leading-relaxed opacity-90">CivicLink connects you directly to official government services with zero-knowledge encryption and instant verified applications.</p>
                      <div className="flex items-center gap-3 pt-2">
                        <button className="bg-white text-[#2563EB] px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors shadow-lg">Explore All Services</button>
                        <button className="bg-white/10 text-white border border-white/20 px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-white/20 transition-colors backdrop-blur-sm">Learn about Vault</button>
                      </div>
                    </div>
                    <div className="w-48 h-48 bg-white/10 rounded-full absolute -right-24 -bottom-24 blur-3xl"></div>
                    <div className="w-64 h-64 bg-amber-400/20 rounded-full absolute -left-32 -top-32 blur-3xl"></div>
                    <motion.div 
                      animate={{ 
                        opacity: [0.1, 0.2, 0.1],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute right-12 top-1/2 -translate-y-1/2 hidden md:block"
                    >
                      <CivicLogo className="w-40 h-40 text-white stroke-[0.5]" />
                    </motion.div>
                  </div>

                  {/* Guided Process Promo */}
                  <div className="bg-slate-900 text-white rounded-xl p-6 flex items-center gap-6 overflow-hidden relative shadow-lg">
                    <div className="flex-1 z-10">
                      <h4 className="text-base font-bold mb-1">Guide: Registering for Digital ID</h4>
                      <p className="text-xs text-slate-400 max-w-md leading-relaxed mb-4">Our smart assistance platform helps you secure your digital identity in 3 simple steps without visiting an office.</p>
                      <button 
                        onClick={() => handleServiceClick('id_card')}
                        className="bg-[#2563EB] text-white px-4 py-2 rounded-lg text-xs font-bold shadow-lg shadow-[#2563EB]/20 hover:bg-[#1D4ED8] transition-colors"
                      >
                        Start Guided Process
                      </button>
                    </div>
                    <div className="w-24 h-24 bg-[#2563EB]/20 rounded-full absolute -right-8 -bottom-8 blur-3xl"></div>
                    <div className="w-48 h-48 border border-white/5 rounded-full absolute -right-20 -top-20"></div>
                  </div>
                </motion.div>
              )}

              {currentView === 'services' && (
                <motion.div
                  key="services"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-end justify-between">
                      <div>
                        <h1 className="text-xl font-bold tracking-tight text-slate-900">{t.categoriesTitle}</h1>
                        <p className="text-xs text-slate-500">{t.subtitle}</p>
                      </div>
                      <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">All Available Services</span>
                    </div>

                    {/* Filter Chips */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {['all', 'personal', 'mobility', 'infrastructure', 'civic'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all border ${
                            selectedCategory === cat 
                              ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-md shadow-blue-500/20' 
                              : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {cat === 'all' ? 'All Services' : cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filteredCategories.map((cat) => (
                      <div key={cat.id}>
                        <ServiceCard
                          id={cat.id}
                          title={t.services[cat.id].title}
                          description={t.services[cat.id].description}
                          icon={cat.icon}
                          colorClass={cat.colorClass}
                          onClick={handleServiceClick}
                          isBookmarked={bookmarks.includes(cat.id)}
                          onBookmark={(e) => toggleBookmark(e, cat.id)}
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {currentView === 'apps' && (
                <motion.div
                  key="apps"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-6"
                >
                  <h1 className="text-xl font-bold tracking-tight text-slate-900 font-serif">Municipal App Market</h1>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {categories.map((app) => (
                      <div 
                        key={app.id} 
                        onClick={() => handleServiceClick(app.id)}
                        className="hd-card flex flex-col items-center justify-center p-6 text-center bg-white cursor-pointer hover:border-[#2563EB] transition-all hover:shadow-lg group relative overflow-hidden"
                      >
                        <div className={`absolute top-0 right-0 w-16 h-16 ${app.colorClass} opacity-5 -mr-8 -mt-8 rounded-full`} />
                        <div className={`w-12 h-12 ${app.colorClass} rounded-2xl flex items-center justify-center mb-4 text-white shadow-md group-hover:scale-110 transition-transform`}>
                          <app.icon className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-sm mb-1 group-hover:text-[#2563EB] transition-colors">{t.services[app.id].title}</h3>
                        <p className="text-[9px] text-slate-500 leading-tight line-clamp-2 px-2 mb-2">{t.services[app.id].description}</p>
                        
                        <div className="flex items-center gap-2">
                          <span className={`text-[8px] font-bold uppercase py-0.5 px-2 rounded ${
                            app.category === 'personal' ? 'bg-blue-50 text-blue-600' :
                            app.category === 'mobility' ? 'bg-green-50 text-green-600' :
                            app.category === 'infrastructure' ? 'bg-orange-50 text-orange-600' :
                            'bg-stone-50 text-stone-600'
                          }`}>
                            {app.category}
                          </span>
                          <div className="flex items-center gap-1.5 py-1 px-3 bg-slate-50 rounded-full border border-slate-100 group-hover:bg-[#2563EB]/5 group-hover:border-[#2563EB]/20 transition-all">
                            <div className="w-1 h-1 rounded-full bg-green-500" />
                            <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#2563EB]">Official</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {currentView === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col gap-6 max-w-2xl"
                >
                  <h1 className="text-xl font-bold tracking-tight text-slate-900">Account Settings</h1>
                  <div className="hd-card bg-white p-6 space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl relative group">
                      <Avatar 
                        src={authUser?.photoURL || userAvatar || undefined} 
                        name={authUser?.displayName || "Dhairya Jaiswal"}
                        size="md"
                      />
                      <label className="absolute inset-x-0 inset-y-0 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-xl flex items-center justify-center">
                        <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                        <span className="text-[10px] bg-white text-slate-900 px-2 py-1 rounded font-bold shadow-sm">Change Photo</span>
                      </label>
                      <div>
                        <h3 className="font-bold text-sm">{authUser?.displayName || "Dhairya Jaiswal"}</h3>
                        <p className="text-xs text-slate-500 font-medium italic">Verified Multi-Service Portal Account</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 border-b border-slate-100">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-slate-700">{t.accessibility.textSize}</span>
                          <span className="text-[10px] text-slate-400">Increase global interface scale</span>
                        </div>
                        <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-lg">
                          <button 
                            onClick={() => setTextSize('normal')}
                            className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${textSize === 'normal' ? 'bg-white shadow-sm text-civic-accent' : 'text-slate-500'}`}
                          >
                            Normal
                          </button>
                          <button 
                            onClick={() => setTextSize('large')}
                            className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${textSize === 'large' ? 'bg-white shadow-sm text-civic-accent' : 'text-slate-500'}`}
                          >
                            Large
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 border-b border-slate-100">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-slate-700">{t.accessibility.contrast}</span>
                          <span className="text-[10px] text-slate-400">Optimize colors for visual clarity</span>
                        </div>
                        <button 
                          onClick={() => setIsHighContrast(!isHighContrast)}
                          className={`w-8 h-4 rounded-full relative transition-colors ${isHighContrast ? 'bg-civic-accent' : 'bg-slate-200'}`}
                        >
                          <motion.div 
                            animate={{ x: isHighContrast ? 16 : 0 }}
                            className="absolute left-0.5 top-0.5 w-3 h-3 bg-white rounded-full transition-transform" 
                          />
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-3 border-b border-slate-100">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-slate-700">{t.accessibility.keyboardNav}</span>
                          <span className="text-[10px] text-slate-400">Show shortcut hints for navigation</span>
                        </div>
                        <button 
                          onClick={() => setIsKeyboardNav(!isKeyboardNav)}
                          className={`w-8 h-4 rounded-full relative transition-colors ${isKeyboardNav ? 'bg-civic-accent' : 'bg-slate-200'}`}
                        >
                          <motion.div 
                            animate={{ x: isKeyboardNav ? 16 : 0 }}
                            className="absolute left-0.5 top-0.5 w-3 h-3 bg-white rounded-full transition-transform" 
                          />
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-3 border-b border-slate-100">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-slate-700">{t.accessibility.screenReader}</span>
                          <span className="text-[10px] text-slate-400">Enable advanced semantic labels</span>
                        </div>
                        <button 
                          onClick={() => setIsScreenReaderOptimized(!isScreenReaderOptimized)}
                          className={`w-8 h-4 rounded-full relative transition-colors ${isScreenReaderOptimized ? 'bg-civic-accent' : 'bg-slate-200'}`}
                        >
                          <motion.div 
                            animate={{ x: isScreenReaderOptimized ? 16 : 0 }}
                            className="absolute left-0.5 top-0.5 w-3 h-3 bg-white rounded-full transition-transform" 
                          />
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-3 border-b border-slate-100">
                        <span className="text-xs font-bold text-slate-700">Notification Emails</span>
                        <button 
                          onClick={() => setIsEmailNotifsEnabled(!isEmailNotifsEnabled)}
                          className={`w-8 h-4 rounded-full relative transition-colors ${isEmailNotifsEnabled ? 'bg-[#2563EB]' : 'bg-slate-200'}`}
                        >
                          <motion.div 
                            animate={{ x: isEmailNotifsEnabled ? 16 : 0 }}
                            className="absolute left-0.5 top-0.5 w-3 h-3 bg-white rounded-full transition-transform" 
                          />
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-3 border-b border-slate-100">
                        <span className="text-xs font-bold text-slate-700">Two-Factor Authentication</span>
                        <button 
                          onClick={() => setIsTwoFactorEnabled(!isTwoFactorEnabled)}
                          className={`w-8 h-4 rounded-full relative transition-colors ${isTwoFactorEnabled ? 'bg-[#2563EB]' : 'bg-slate-200'}`}
                        >
                          <motion.div 
                            animate={{ x: isTwoFactorEnabled ? 16 : 0 }}
                            className="absolute left-0.5 top-0.5 w-3 h-3 bg-white rounded-full transition-transform" 
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentView === 'service' && (
                <motion.div
                  key="service"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-6"
                >
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-2 text-xs font-bold mb-2 text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    {t.common.back}
                  </button>

                  <div className="hd-card !p-0 overflow-hidden shadow-md">
                    <div className="p-6 border-b border-slate-100 bg-slate-50">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl ${categories.find(c => c.id === selectedService)?.colorClass} flex items-center justify-center shadow-sm`}>
                          {(() => {
                            const Icon = categories.find(c => c.id === selectedService)?.icon || CreditCard;
                            return <Icon className="w-6 h-6 text-white" />;
                          })()}
                        </div>
                        <div>
                          <h2 className="text-lg font-bold">{t.services[selectedService!].title}</h2>
                          <p className="text-xs text-slate-500">{t.services[selectedService!].description}</p>
                        </div>
                        <div className="ml-auto hidden md:flex items-center gap-2">
                          {categories.find(c => c.id === selectedService)?.externalUrl && (
                            <a 
                              href={categories.find(c => c.id === selectedService)?.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg text-[10px] font-bold hover:bg-slate-200 transition-colors"
                            >
                              <ExternalLink className="w-3 h-3" />
                              {t.common.officialPortal}
                            </a>
                          )}
                          <button 
                            onClick={() => triggerAIHelp(`What are the specific requirements and documents needed for ${t.services[selectedService!].title}?`)}
                            className="flex items-center gap-2 bg-white border border-[#2563EB]/20 text-[#2563EB] px-3 py-1.5 rounded-lg text-[10px] font-bold hover:bg-slate-50 transition-colors"
                          >
                            <Sparkles className="w-3 h-3 text-amber-500" />
                            AI Requirements Guide
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="p-8 grid grid-cols-1 xl:grid-cols-12 gap-8">
                      <div className="xl:col-span-8">
                        <AnimatePresence mode="wait">
                          {isSubmitted ? (
                            <motion.div
                              key="success"
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="flex flex-col items-center justify-center py-6 text-center"
                            >
                              <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle2 className="w-8 h-8" />
                              </div>
                              <h3 className="text-lg font-bold mb-1">Application Received</h3>
                              <p className="text-xs text-slate-500 max-w-sm mb-6">Your request has been successfully submitted to the department. You will receive an update via email shortly.</p>
                              
                              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 w-full max-w-xs">
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">How was your digital experience?</p>
                                <div className="flex justify-center gap-2">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <button 
                                      key={star} 
                                      onClick={() => setIsFeedbackOpen(true)}
                                      className="text-amber-400 hover:scale-125 transition-all p-1"
                                    >
                                      <Star className="w-6 h-6" />
                                    </button>
                                  ))}
                                </div>
                                <AnimatePresence>
                                  {isFeedbackOpen && (
                                    <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-[10px] text-green-600 font-bold mt-2">✨ Thank you for the rating!</motion.p>
                                  )}
                                </AnimatePresence>
                              </div>
                            </motion.div>
                          ) : (
                            <motion.form
                              key="form"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              onSubmit={handleSubmit}
                              className="space-y-6"
                            >
                              {selectedService === 'id_card' && (
                                <div className="flex items-center gap-3 p-4 bg-blue-50 text-blue-700 rounded-xl border border-blue-100 mb-2">
                                  <ShieldAlert className="w-5 h-5 shrink-0" />
                                  <div>
                                    <p className="text-[10px] font-bold uppercase tracking-wider">Dependency Required</p>
                                    <p className="text-[10px]">Verify your <strong>Proof of Residence</strong> in the Vault before applying.</p>
                                  </div>
                                </div>
                              )}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Full Name</label>
                                  <input required type="text" className="w-full px-4 py-2.5 bg-slate-50 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-[#2563EB] transition-all outline-none" placeholder="Sarah Connor" />
                                </div>
                                <div className="space-y-1.5">
                                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email Address</label>
                                  <input required type="email" className="w-full px-4 py-2.5 bg-slate-50 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-[#2563EB] transition-all outline-none" placeholder="sarah@example.com" />
                                </div>
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Additional Information</label>
                                <textarea rows={3} className="w-full px-4 py-2.5 bg-slate-50 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-[#2563EB] transition-all outline-none" placeholder="Any details..." />
                              </div>
                              <div className="flex items-center gap-3 pt-2">
                                <button type="submit" className="primary-button flex-1">
                                  {t.common.submit}
                                </button>
                                <button type="button" onClick={handleBack} className="secondary-button">{t.common.cancel}</button>
                              </div>
                            </motion.form>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="xl:col-span-4 space-y-4">
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                          <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-2">
                            <Info className="w-3 h-3" />
                            Helpful Tips
                          </h4>
                          <ul className="text-[10px] text-slate-600 space-y-2 list-disc pl-3">
                            <li>Ensure all documents are scanable and clear.</li>
                            <li>Average processing time: 5-7 business days.</li>
                            <li>You can track progress in the sidebar.</li>
                          </ul>
                        </div>
                        <div className="bg-[#2563EB]/5 border border-[#2563EB]/10 rounded-xl p-4">
                          <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#2563EB] mb-2 flex items-center gap-2">
                            <Sparkles className="w-3 h-3 text-amber-500" />
                            Smart Guidance
                          </h4>
                          <p className="text-[10px] text-slate-600 mb-3 leading-relaxed">Not sure how to fill this? Ask our AI about the eligibility criteria or fee waivers.</p>
                          <button 
                            onClick={() => triggerAIHelp(`Explain the eligibility criteria for ${t.services[selectedService!].title}`)}
                            className="w-full text-left px-3 py-2 bg-white border border-[#2563EB]/20 rounded-lg text-[10px] font-medium text-[#2563EB] hover:bg-[#2563EB]/5 transition-colors"
                          >
                            Check eligibility criteria &rarr;
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              {currentView === 'vault' && (
                <motion.div
                  key="vault"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-civic-accent/10 rounded-lg text-civic-accent">
                        <CivicLogo className="w-5 h-5" />
                      </div>
                      <div>
                        <h1 className="text-xl font-bold tracking-tight">Security Vault</h1>
                        <p className="text-xs text-slate-500">Your AES-256 encrypted digital storage.</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer shadow-sm">
                        <Hammer className="w-3 h-3" />
                        Upload Document
                        <input type="file" className="hidden" onChange={handleUploadDocument} />
                      </label>
                      <button 
                        onClick={() => {
                          setIsVaultSyncing(true);
                          setTimeout(() => setIsVaultSyncing(false), 2000);
                        }}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${isVaultSyncing ? 'bg-slate-100 text-slate-400' : 'bg-[#2563EB] text-white shadow-lg shadow-civic-accent/20'}`}
                      >
                        <Clock className={`w-3 h-3 ${isVaultSyncing ? 'animate-spin' : ''}`} />
                        {isVaultSyncing ? 'Synchronizing...' : 'Sync with Blockchain'}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {vaultDocuments.map(doc => (
                      <div key={doc.id} className="hd-card flex items-center justify-between p-4 group">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-slate-100 rounded-lg text-slate-500 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                            {doc.title.includes('Tax') ? <History className="w-5 h-5" /> : doc.title.includes('Property') ? <Home className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                          </div>
                          <div>
                            <p className="text-xs font-bold">{doc.title}</p>
                            <div className="flex items-center gap-2">
                              <p className="text-[10px] text-slate-400">ID: {doc.id.toUpperCase()} • {doc.date}</p>
                              <span className="text-[8px] bg-green-50 text-green-600 px-1 rounded border border-green-100 font-bold uppercase">{doc.status}</span>
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleViewDocument(doc.title)}
                          className="p-2 hover:bg-[#2563EB]/10 rounded-full transition-colors group/btn"
                        >
                          <Eye className="w-4 h-4 text-slate-400 group-hover/btn:text-[#2563EB]" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-8 flex flex-col items-center justify-center text-center gap-4">
                    <ShieldCheck className="w-12 h-12 text-amber-500" />
                    <div>
                      <h4 className="text-sm font-bold text-amber-900">End-to-End Encrypted</h4>
                      <p className="text-xs text-amber-700 max-w-sm mt-1">Municipality employees cannot view your vault contents without your explicit cryptographic key release.</p>
                    </div>
                    <button className="secondary-button !border-amber-200 !text-amber-800">Learn about Zero-Knowledge Privacy</button>
                  </div>
                </motion.div>
              )}
              {currentView === 'requests' && (
                <motion.div
                  key="requests"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-civic-accent/10 rounded-lg text-civic-accent">
                        <CivicLogo className="w-5 h-5" />
                      </div>
                      <div>
                        <h1 className="text-xl font-bold tracking-tight">Municipal Tracking Center</h1>
                        <p className="text-xs text-slate-500">Comprehensive history of all your active and closed municipal applications.</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => navigateTo('home')}
                      className="secondary-button !py-1.5 !px-3 font-bold text-[10px]"
                    >
                      Back to Dashboard
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activities.map((activity) => (
                      <div 
                        key={activity.id} 
                        onClick={() => setSelectedActivity(activity)}
                        className="hd-card bg-white p-6 border-l-4 border-l-civic-accent group cursor-pointer hover:shadow-xl transition-all"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-2xl ${activity.color} flex items-center justify-center text-white shadow-lg`}>
                               <Layers className="w-6 h-6" />
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-base font-bold text-slate-800 truncate">{activity.title}</h4>
                              <p className="text-[10px] font-bold text-civic-accent uppercase tracking-tighter">Reference ID: #{activity.id.toUpperCase()}</p>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                             <div className="text-xs font-black text-[#2563EB]">{activity.progress}%</div>
                             <p className="text-[8px] text-slate-400 uppercase tracking-widest font-bold">Progress</p>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                           <div className="flex items-center justify-between text-[10px]">
                              <span className="text-slate-400 font-bold uppercase">Status</span>
                              <span className="text-slate-700 font-medium truncate ml-2">{activity.status}</span>
                           </div>
                           <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${activity.progress}%` }}
                                className={`h-full ${activity.color}`} 
                              />
                           </div>
                           <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <Clock className="w-3 h-3 text-slate-400" />
                                 <span className="text-[10px] text-slate-500">Est. {activity.estimatedCompletion}</span>
                              </div>
                              <button className="text-[10px] font-black text-civic-accent hover:underline uppercase tracking-tighter">View Timeline &rarr;</button>
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Assistant Sidebar (col-span-4) */}
          <aside className="hidden lg:flex col-span-4 flex-col gap-4 overflow-hidden">
            <ChatAssistant language={lang} t={t} embedded serviceContext={selectedService ? t.services[selectedService].title : undefined} />
            
            {/* Pending Activity */}
            <div id="pending-activity-sidebar" className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 shrink-0 transition-all">
              <h3 className="font-bold text-[10px] mb-3 uppercase text-slate-500 tracking-widest flex items-center justify-between">
                Pending Activity
                <span className="bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded text-[8px]">{activities.length}</span>
              </h3>
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div 
                    key={activity.id} 
                    onClick={() => setSelectedActivity(activity)}
                    className="flex items-center gap-3 cursor-pointer group hover:bg-slate-50 p-2 -m-2 rounded-lg transition-colors border border-transparent hover:border-slate-100"
                  >
                    <div className={`w-2 h-2 rounded-full ${activity.color} shadow-sm transition-transform group-hover:scale-125`}></div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-slate-700 truncate">{activity.title}</div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[8px] font-bold bg-slate-100 text-slate-500 px-1 rounded">ID: {activity.id.slice(0, 8).toUpperCase()}</span>
                        <div className="text-[10px] text-slate-400 truncate flex-1">{activity.status}</div>
                      </div>
                    </div>
                    <div className="text-[10px] font-bold text-[#2563EB]">{activity.progress}%</div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Floating Chat Assistant (Always rendered, CSS handles visibility) */}
          <ChatAssistant language={lang} t={t} />
        </main>

        {/* Feature 9: Quick Action FAB / SOS Center */}
        <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-3 group">
          <AnimatePresence>
            {isEmergencyOpen && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                className={`mb-2 w-64 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-red-100'} rounded-2xl shadow-2xl border overflow-hidden`}
              >
                <div className="bg-red-500 p-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <ShieldAlert className="w-4 h-4" />
                    <h3 className="text-xs font-bold uppercase tracking-widest">Emergency Crisis</h3>
                  </div>
                  <p className="text-[10px] text-red-50">Instant response center active.</p>
                </div>
                <div className="p-4 space-y-2">
                  <a href="https://indianpolice.gov.in/" target="_blank" rel="noopener noreferrer" className="w-full py-2 bg-red-50 text-red-600 rounded-xl text-[10px] font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors">
                    <PhoneCall className="w-3 h-3" /> Police Assistance (112)
                  </a>
                  <a href="https://www.dgfsndrf.gov.in/" target="_blank" rel="noopener noreferrer" className="w-full py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-bold flex items-center justify-center gap-2 hover:bg-blue-100 transition-colors">
                    <Zap className="w-3 h-3" /> Fire Services (101)
                  </a>
                  <a href="https://ncw.nic.in/" target="_blank" rel="noopener noreferrer" className="w-full py-2 bg-slate-50 text-slate-600 rounded-xl text-[10px] font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors">
                    <Info className="w-3 h-3" /> Women Helpline (1091)
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            onClick={() => setIsEmergencyOpen(!isEmergencyOpen)}
            className={`w-14 h-14 ${isEmergencyOpen ? 'bg-red-500 scale-90' : 'bg-[#2563EB] hover:scale-110'} rounded-full flex items-center justify-center text-white shadow-2xl transition-all cursor-pointer relative`}
          >
            {isEmergencyOpen ? <X className="w-6 h-6" /> : <Zap className="w-6 h-6" />}
            {!isEmergencyOpen && (
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 bg-[#2563EB] rounded-full"
              />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selectedActivity && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedActivity(null)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            >
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl ${selectedActivity.color} flex items-center justify-center shadow-lg text-white`}>
                      <History className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-slate-900">{selectedActivity.title}</h2>
                      <p className="text-xs text-slate-500">Tracking ID: #{selectedActivity.id.toUpperCase()}-2026</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedActivity(null)}
                    className="p-2 hover:bg-slate-200 rounded-lg transition-colors text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
                  {/* Progress Overview */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Total Progress</label>
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${selectedActivity.progress}%` }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className={`h-full ${selectedActivity.color}`}
                          />
                        </div>
                        <span className="text-sm font-bold text-[#2563EB]">{selectedActivity.progress}%</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-right">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">Est. Completion</label>
                      <div className="flex items-center justify-end gap-1.5 text-slate-700">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-sm font-bold">{selectedActivity.estimatedCompletion}</span>
                      </div>
                    </div>
                  </div>

                  {/* Stage Timeline */}
                  <div className="space-y-4">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Process Breakdown</h3>
                    <div className="flex flex-col gap-6 relative">
                      <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-slate-100"></div>
                      {selectedActivity.stages.map((stage, idx) => (
                        <div key={idx} className="flex gap-4 relative z-10">
                          <div className={`w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center shrink-0 mt-0.5 ${
                            stage.status === 'completed' ? 'border-[#2563EB]' : 
                            stage.status === 'current' ? 'border-amber-500' : 'border-slate-200'
                          }`}>
                            {stage.status === 'completed' && <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />}
                            {stage.status === 'current' && <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 2 }} className="w-1.5 h-1.5 rounded-full bg-amber-500" />}
                          </div>
                          <div className="flex-1">
                            <h4 className={`text-xs font-bold ${stage.status === 'pending' ? 'text-slate-400' : 'text-slate-700'}`}>
                              {stage.label}
                            </h4>
                            <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                              {stage.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Required Actions */}
                  <div className="bg-[#2563EB]/5 rounded-xl p-6 border border-[#2563EB]/10">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#2563EB] mb-3 flex items-center gap-2">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Required Actions
                    </h4>
                    <div className="space-y-3">
                      {selectedActivity.requiredActions.map((action, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB]/40"></div>
                          <p className="text-[11px] font-medium text-slate-600">{action}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 border-t border-slate-100 flex justify-end">
                  <button 
                    onClick={() => setSelectedActivity(null)}
                    className="primary-button text-[10px]"
                  >
                    Acknowledged
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Document Viewer Modal */}
      <AnimatePresence>
        {viewingDocument && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewingDocument(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={`relative w-full max-w-2xl ${isDarkMode ? 'bg-slate-900' : 'bg-white'} rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]`}
            >
              <div className="p-4 border-b border-slate-100 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-civic-accent/10 text-civic-accent rounded-lg flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">{viewingDocument}</h3>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">AES-256 Decrypted Session</p>
                  </div>
                </div>
                <button 
                  onClick={() => setViewingDocument(null)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-12 bg-slate-50 flex items-center justify-center">
                {/* Certificate Mockup */}
                <div className="w-full max-w-[500px] aspect-[1/1.414] bg-white shadow-xl border-[8px] border-double border-slate-200 p-8 flex flex-col relative print:border-none">
                  {/* Decorative Border Corners */}
                  <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-slate-300 pointer-events-none"></div>
                  <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-slate-300 pointer-events-none"></div>
                  <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-slate-300 pointer-events-none"></div>
                  <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-slate-300 pointer-events-none"></div>

                  {/* Header */}
                  <div className="text-center space-y-2 mb-8">
                    <div className="flex justify-center mb-2">
                       <CivicLogo className="w-12 h-12 text-civic-accent opacity-20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[4] rotate-12 pointer-events-none" />
                    </div>
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/200px-Emblem_of_India.svg.png" 
                      alt="National Emblem" 
                      className="w-12 mx-auto grayscale opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <h1 className="text-xl font-serif font-bold tracking-tighter uppercase text-slate-900">Government of India</h1>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{viewingDocument?.includes('Tax') ? 'Department of Revenue' : viewingDocument?.includes('Property') ? 'Ministry of Housing' : 'Civil Registration System'}</p>
                    <div className="h-0.5 w-32 bg-slate-200 mx-auto"></div>
                  </div>

                  {/* Document Title */}
                  <div className="text-center mb-8">
                    <h2 className="text-lg font-serif italic text-slate-800 underline decoration-slate-200 underline-offset-4">{viewingDocument}</h2>
                    <p className="text-[8px] text-slate-400 mt-1 uppercase tracking-widest">Document No: IND/872LX/{Math.floor(Math.random() * 90000) + 10000}</p>
                  </div>

                  {/* Content Grid */}
                  <div className="flex-1 space-y-6">
                    <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-[10px]">
                      {viewingDocument === 'Birth Certificate' ? (
                        <>
                          <div className="space-y-1">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">Full Name</label>
                            <p className="font-bold border-b border-slate-100 pb-1 uppercase">Dhairya Jaiswal</p>
                          </div>
                          <div className="space-y-1">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">Gender</label>
                            <p className="font-bold border-b border-slate-100 pb-1 uppercase">Male</p>
                          </div>
                          <div className="space-y-1">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">Date of Birth</label>
                            <p className="font-bold border-b border-slate-100 pb-1">15th January, 2004</p>
                          </div>
                          <div className="space-y-1">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">Place of Birth</label>
                            <p className="font-bold border-b border-slate-100 pb-1">New Delhi, India</p>
                          </div>
                        </>
                      ) : viewingDocument?.includes('Property') ? (
                        <>
                          <div className="space-y-1 col-span-2">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">Property Identification No (PIN)</label>
                            <p className="font-bold border-b border-slate-100 pb-1">MCD-2022-PZ998-ALPHA</p>
                          </div>
                          <div className="space-y-1 col-span-2">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">Property Address</label>
                            <p className="font-bold border-b border-slate-100 pb-1 text-[9px]">Plot No 42, Sector 12, Dwarka, New Delhi - 110075</p>
                          </div>
                          <div className="space-y-1">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">Owner Name</label>
                            <p className="font-bold border-b border-slate-100 pb-1 uppercase">Dhairya Jaiswal</p>
                          </div>
                          <div className="space-y-1">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">Tax Status</label>
                            <p className="font-bold border-b border-slate-100 pb-1 text-green-600">PAID (FY 2023-24)</p>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="space-y-1">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">Taxpayer Name</label>
                            <p className="font-bold border-b border-slate-100 pb-1 uppercase">Dhairya Jaiswal</p>
                          </div>
                          <div className="space-y-1">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">PAN Number</label>
                            <p className="font-bold border-b border-slate-100 pb-1 uppercase">ABCDE1234F</p>
                          </div>
                          <div className="space-y-1">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">Assessment Year</label>
                            <p className="font-bold border-b border-slate-100 pb-1">2024-25</p>
                          </div>
                          <div className="space-y-1">
                            <label className="text-slate-400 font-bold uppercase tracking-tighter">Verification Code</label>
                            <p className="font-bold border-b border-slate-100 pb-1 uppercase text-blue-600">IT-CERT-VALID-882</p>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="bg-slate-50 p-4 border border-dashed border-slate-200 text-center">
                      <p className="text-[7px] text-slate-400 uppercase leading-relaxed">This is a digitally generated document verified via Blockchain consensus. No physical signature is required under section 5 of the Information Technology Act, 2000. Any alteration to this document is a punishable offense under state law.</p>
                    </div>
                  </div>

                  {/* Footer Seal & QR */}
                  <div className="flex items-end justify-between mt-8">
                    <div className="w-12 h-12 bg-slate-100 flex items-center justify-center p-1 rounded">
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=VERIFIED-${viewingDocument}`} 
                        alt="Verification QR" 
                        className="w-full h-full"
                      />
                    </div>
                    <div className="text-right">
                      <div className="w-16 h-16 bg-civic-accent/5 rounded-full flex items-center justify-center border border-civic-accent/20 relative mx-auto mb-1">
                         <ShieldCheck className="w-8 h-8 text-civic-accent opacity-20" />
                         <p className="absolute inset-0 flex items-center justify-center text-[6px] font-bold text-civic-accent/40 uppercase rotate-[-20deg]">Verified<br/>Official</p>
                      </div>
                      <p className="text-[7px] font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">Registrar General of India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-slate-100 flex items-center justify-between shrink-0 bg-white">
                <span className="text-[10px] text-slate-400 font-medium italic">Viewing on: {new Date().toLocaleDateString()}</span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = '#';
                      link.download = `${viewingDocument?.replace(/\s+/g, '_')}_Official.pdf`;
                      alert(`Preparing secure download for: ${viewingDocument}. Check your downloads folder.`);
                    }}
                    className="secondary-button !py-1.5 !px-3 !text-[10px] flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5" /> Download PDF
                  </button>
                  <button 
                    onClick={() => {
                      const secureLink = `https://gov.in/verify/${Math.random().toString(36).substring(7)}`;
                      navigator.clipboard.writeText(secureLink);
                      alert(`Secure viewing link copied to clipboard:\n${secureLink}`);
                    }}
                    className="secondary-button !py-1.5 !px-3 !text-[10px] flex items-center gap-2"
                  >
                    <Share2 className="w-3.5 h-3.5" /> Share Link
                  </button>
                  <button 
                    onClick={() => window.print()}
                    className="secondary-button !py-1.5 !px-3 !text-[10px] flex items-center gap-2"
                  >
                    <FileText className="w-3.5 h-3.5" /> Print
                  </button>
                  <button 
                    onClick={() => setViewingDocument(null)}
                    className="primary-button !py-1.5 !px-3 !text-[10px]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}


