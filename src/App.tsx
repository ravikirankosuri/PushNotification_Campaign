/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Megaphone, 
  Users, 
  BarChart3, 
  Settings, 
  Bell, 
  Plus,
  Search,
  ChevronRight,
  Filter,
  MoreVertical,
  Calendar,
  Zap,
  Shield,
  ShieldCheck,
  RefreshCcw,
  Target,
  Clock,
  Check,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  User,
  Smartphone,
  Upload,
  Building,
  MousePointer2,
  Info,
  Trash2,
  Download,
  Code,
  MessageSquare,
  Bold,
  Italic,
  List,
  Smile,
  Phone,
  Link,
  UserMinus,
  Type,
  Image,
  Layout,
  Maximize,
  Minus,
  AlignLeft,
  AlignCenter,
  AlignRight,
  X,
  MousePointerClick,
  Key,
  FileJson,
  Database,
  Hash,
  ChevronDown,
  PieChart as PieChartIcon,
  Layers,
  TrendingUp,
  TrendingDown,
  Activity,
  Smartphone as SmartphoneIcon,
  Globe,
  Tablet,
  Inbox,
  LogOut,
  Lock,
  Settings2,
  Move,
  Maximize2,
  Square,
  Box,
  PlusCircle,
  UploadCloud,
  CreditCard,
  Palette,
  Tag,
  ChevronsUpDown,
  FileText,
  Edit3,
  Ban,
  ChevronLeft,
  History,
  MessageCircle,
  BellRing,
  ClipboardList
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { cn } from './lib/utils';
import { Campaign, CampaignStatus, CampaignType, NotificationType, Asset, ProfileSegment, User as UserType, Role, Permission, ReportType, RequestedReport, UserSession, PopupSettings } from './types';

// Mock Data
const MOCK_ROLES: Role[] = [
  {
    id: '1',
    name: 'Admin',
    description: 'Full access to all system features',
    permissions: [
      { page: 'Dashboard', edit: true, view: true, create: true, delete: true, approve: true },
      { page: 'Campaigns', edit: true, view: true, create: true, delete: true, approve: true },
      { page: 'In-app campaigns', edit: true, view: true, create: true, delete: true, approve: true },
      { page: 'Segments', edit: true, view: true, create: true, delete: true, approve: true },
      { page: 'Analytics', edit: true, view: true, create: true, delete: true, approve: true },
      { page: 'Settings', edit: true, view: true, create: true, delete: true, approve: true },
      { page: 'User Management', edit: true, view: true, create: true, delete: true, approve: true },
    ]
  },
  {
    id: '2',
    name: 'Campaign Manager',
    description: 'Manage campaigns and segments',
    permissions: [
      { page: 'Dashboard', edit: false, view: true, create: false, delete: false, approve: false },
      { page: 'Campaigns', edit: true, view: true, create: true, delete: false, approve: true },
      { page: 'In-app campaigns', edit: true, view: true, create: true, delete: false, approve: true },
      { page: 'Segments', edit: true, view: true, create: true, delete: false, approve: false },
      { page: 'Analytics', edit: false, view: true, create: false, delete: false, approve: false },
      { page: 'Settings', edit: false, view: false, create: false, delete: false, approve: false },
      { page: 'User Management', edit: false, view: false, create: false, delete: false, approve: false },
    ]
  }
];

const MOCK_AUDIT_LOGS = [
  { id: '1', user: 'Super admin', action: 'Created Campaign', target: 'Summer Sale 2024', timestamp: '2024-03-15 10:30:45', ip: '192.168.1.1' },
  { id: '2', user: 'Campaign Manager', action: 'Updated Segment', target: 'High Value Customers', timestamp: '2024-03-15 11:15:20', ip: '192.168.1.5' },
  { id: '3', user: 'Super admin', action: 'Deleted User', target: 'test_user@ecm.com', timestamp: '2024-03-15 12:05:10', ip: '192.168.1.1' },
  { id: '4', user: 'Super admin', action: 'Login Success', target: 'System', timestamp: '2024-03-15 09:00:00', ip: '192.168.1.1' },
  { id: '5', user: 'Campaign Manager', action: 'Exported Report', target: 'Monthly Performance', timestamp: '2024-03-14 17:45:30', ip: '192.168.1.5' },
];

const MOCK_WHATSAPP_LOGS = [
  { id: '1', recipient: '+91 98765 43210', template: 'order_confirmation', status: 'Delivered', sentAt: '2024-03-15 14:20:00', provider: 'Twilio' },
  { id: '2', recipient: '+91 99999 88888', template: 'promo_offer_v2', status: 'Read', sentAt: '2024-03-15 14:25:15', provider: 'Meta API' },
  { id: '3', recipient: '+91 88888 77777', template: 'otp_verification', status: 'Sent', sentAt: '2024-03-15 14:30:05', provider: 'Twilio' },
  { id: '4', recipient: '+91 77777 66666', template: 'appointment_reminder', status: 'Failed', sentAt: '2024-03-15 14:35:50', provider: 'Meta API', error: 'Invalid Number' },
  { id: '5', recipient: '+91 66666 55555', template: 'order_confirmation', status: 'Delivered', sentAt: '2024-03-15 14:40:10', provider: 'Twilio' },
];

const MOCK_FCM_LOGS = [
  { id: '1', deviceToken: 'fcm_token_...a1b2', title: 'Flash Sale!', body: 'Up to 50% off on electronics', status: 'Success', sentAt: '2024-03-15 10:00:00', messageId: 'msg_001' },
  { id: '2', deviceToken: 'fcm_token_...c3d4', title: 'New Message', body: 'You have a new message from support', status: 'Success', sentAt: '2024-03-15 10:05:00', messageId: 'msg_002' },
  { id: '3', deviceToken: 'fcm_token_...e5f6', title: 'Update Available', body: 'Version 2.1 is now available', status: 'Failed', sentAt: '2024-03-15 10:10:00', error: 'Not Registered' },
  { id: '4', deviceToken: 'fcm_token_...g7h8', title: 'Flash Sale!', body: 'Up to 50% off on electronics', status: 'Success', sentAt: '2024-03-15 10:15:00', messageId: 'msg_003' },
  { id: '5', deviceToken: 'fcm_token_...i9j0', title: 'Welcome!', body: 'Thanks for joining Digitral ECM', status: 'Success', sentAt: '2024-03-15 10:20:00', messageId: 'msg_004' },
];

const MOCK_ASSETS: Asset[] = [
  {
    id: '1',
    url: 'https://picsum.photos/seed/promo1/800/600',
    description: 'Summer Sale Hero Image',
    status: 'Active',
    createdAt: '2024-03-01T10:00:00Z'
  },
  {
    id: '2',
    url: 'https://picsum.photos/seed/promo2/800/600',
    description: 'Flash Sale Banner',
    status: 'Active',
    createdAt: '2024-03-05T12:00:00Z'
  },
  {
    id: '3',
    url: 'https://picsum.photos/seed/promo3/800/600',
    description: 'New Collection Preview',
    status: 'Active',
    createdAt: '2024-03-10T09:00:00Z'
  }
];

const PERFORMANCE_DATA = [
  { name: 'Mon', sent: 0, opened: 0, clicked: 0 },
  { name: 'Tue', sent: 0, opened: 0, clicked: 0 },
  { name: 'Wed', sent: 0, opened: 0, clicked: 0 },
  { name: 'Thu', sent: 0, opened: 0, clicked: 0 },
  { name: 'Fri', sent: 0, opened: 0, clicked: 0 },
  { name: 'Sat', sent: 0, opened: 0, clicked: 0 },
  { name: 'Sun', sent: 0, opened: 0, clicked: 0 },
];

const PIE_DATA = [
  { name: 'Push', value: 0 },
  { name: 'In-App', value: 0 },
  { name: 'Silent', value: 0 },
];

const COLORS = ['#0047AB', '#FF5722', '#94A3B8'];

function LoginView({ onLogin }: { onLogin: (user: UserSession) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'superadmin@ecm.com' && password === 'Digitral@2023') {
      onLogin({
        id: 'admin-1',
        name: 'Super admin',
        email: 'superadmin@ecm.com',
        role: 'Super Admin',
        tenantName: 'Demo Tenant'
      });
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-3xl border border-[#E4E3E0] shadow-xl w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm border border-gray-100">
            <img 
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB4PSI4IiB5PSIzMiIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiByeD0iNCIgZmlsbD0iIzAwNDdBQiIvPgogIDxyZWN0IHg9IjMyIiB5PSI4IiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHJ4PSI0IiBmaWxsPSIjRkY1NzIyIi8+Cjwvc3ZnPg==" 
              alt="Digitral Logo" 
              className="w-10 h-10 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="text-2xl font-bold text-digitral-blue">Welcome Back</h2>
          <p className="text-gray-500 text-sm">Sign in to Digitral ECM</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-digitral-orange/20 focus:border-digitral-orange transition-all"
                placeholder="superadmin@ecm.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-digitral-orange/20 focus:border-digitral-orange transition-all"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-red-600 text-sm">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-digitral-orange text-white py-3 rounded-xl font-bold hover:bg-digitral-orange/90 transition-all shadow-lg shadow-digitral-orange/20"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">
            © 2024 Digitral ECM. All rights reserved.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    // Set favicon
    const link = document.querySelector("link[rel~='icon']") || document.createElement('link');
    (link as HTMLLinkElement).type = 'image/svg+xml';
    link.rel = 'icon';
    (link as HTMLLinkElement).href = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB4PSI4IiB5PSIzMiIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiByeD0iNCIgZmlsbD0iIzAwNDdBQiIvPgogIDxyZWN0IHg9IjMyIiB5PSI4IiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHJ4PSI0IiBmaWxsPSIjRkY1NzIyIi8+Cjwvc3ZnPg==';
    document.getElementsByTagName('head')[0].appendChild(link);
    
    document.title = "Digitral Enterprise ECM";
  }, []);
  const [user, setUser] = useState<UserSession | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'campaigns' | 'inApp' | 'segments' | 'analytics' | 'settings' | 'userManagement' | 'profile' | 'auditLogs' | 'whatsappLogs' | 'fcmLogs'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['logs']);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [users, setUsers] = useState<UserType[]>([]);
  const [roles, setRoles] = useState<Role[]>(MOCK_ROLES);
  const [segments, setSegments] = useState<ProfileSegment[]>([
    { source: "CCP", segmentName: "Audience Filters", fieldName: "Age", type: "List", values: "10-23, 24 and above", allowFilter: "Y", insertVariable: "N" },
    { source: "CCP", segmentName: "Audience Filters", fieldName: "Location", type: "String", values: "", allowFilter: "Y", insertVariable: "N" },
    { source: "CCP", segmentName: "Customer Info", fieldName: "FirstName", type: "String", values: "", allowFilter: "Y", insertVariable: "Y" },
  ]);

  const [requestedReports, setRequestedReports] = useState<RequestedReport[]>([]);
  const [globalPopupSettings, setGlobalPopupSettings] = useState<PopupSettings>({
    entryAnimation: 'fade',
    entryDuration: 300,
    entryCurve: 'ease-out',
    exitAnimation: 'fade',
    exitDuration: 200,
    showOverlay: true,
    overlayOpacity: 50,
    overlayColor: '#000000',
    clickToClose: true,
    horizontalPosition: 'center',
    verticalPosition: 'center',
    width: '90%',
    maxWidth: '500px',
    height: 'auto',
    aspectRatio: 'auto',
    padding: { top: 20, bottom: 20, left: 20, right: 20 },
    borderRadius: 12,
    dropShadow: true,
    shadowBlur: 8,
    shadowOffset: { x: 0, y: 4 }
  });

  const requestReport = (name: string, filters: string) => {
    const newReport: RequestedReport = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      requestedAt: new Date().toISOString(),
      status: 'Processing',
      filters
    };
    setRequestedReports(prev => [newReport, ...prev]);
    
    // Simulate processing
    setTimeout(() => {
      setRequestedReports(current => 
        current.map(r => r.id === newReport.id ? { ...r, status: 'Ready', downloadUrl: '#' } : r)
      );
    }, 5000);
  };

  const readyReportsCount = requestedReports.filter(r => r.status === 'Ready').length;

  const handleSaveCampaign = (newCampaign: Campaign) => {
    setCampaigns(prev => [newCampaign, ...prev]);
    setIsWizardOpen(false);
  };

  const handleUpdateCampaign = (updatedCampaign: Campaign) => {
    setCampaigns(prev => prev.map(c => c.id === updatedCampaign.id ? updatedCampaign : c));
  };

  const handleDeleteCampaign = (campaignId: string) => {
    setCampaigns(prev => prev.filter(c => c.id !== campaignId));
  };

  if (!user) {
    return <LoginView onLogin={setUser} />;
  }

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 88 }}
        className="bg-[#111827] text-white flex flex-col border-r border-white/5 shrink-0 z-30 relative"
      >
        <div className="p-4 flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-xl border border-white/10">
            <img 
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB4PSI4IiB5PSIzMiIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiByeD0iNCIgZmlsbD0iIzAwNDdBQiIvPgogIDxyZWN0IHg9IjMyIiB5PSI4IiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHJ4PSI0IiBmaWxsPSIjRkY1NzIyIi8+Cjwvc3ZnPg==" 
              alt="Digitral Logo" 
              className="w-6 h-6 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          {isSidebarOpen && (
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tighter leading-none">DIGITRAL</span>
              <span className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Enterprise ECM</span>
            </div>
          )}
        </div>

        <nav className="flex-1 px-3 space-y-0.5">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')}
            collapsed={!isSidebarOpen}
            color="bg-blue-600 shadow-lg shadow-blue-600/30"
          />
          <NavItem 
            icon={<Megaphone size={20} />} 
            label="Campaigns" 
            active={activeTab === 'campaigns'} 
            onClick={() => setActiveTab('campaigns')}
            collapsed={!isSidebarOpen}
            color="bg-orange-600 shadow-lg shadow-orange-600/30"
          />
          <NavItem 
            icon={<MessageSquare size={20} />} 
            label="In-app campaigns" 
            active={activeTab === 'inApp'} 
            onClick={() => setActiveTab('inApp')}
            collapsed={!isSidebarOpen}
            color="bg-purple-600 shadow-lg shadow-purple-600/30"
          />
          {/* 
          <NavItem 
            icon={<Users size={20} />} 
            label="Segments" 
            active={activeTab === 'segments'} 
            onClick={() => setActiveTab('segments')}
            collapsed={!isSidebarOpen}
            color="bg-indigo-600 shadow-lg shadow-indigo-600/30"
          />
          */}
          <NavItem 
            icon={<BarChart3 size={20} />} 
            label="Reports" 
            active={activeTab === 'analytics'} 
            onClick={() => setActiveTab('analytics')}
            collapsed={!isSidebarOpen}
            color="bg-emerald-600 shadow-lg shadow-emerald-600/30"
          />
          <NavItem 
            icon={<Shield size={20} />} 
            label="User Management" 
            active={activeTab === 'userManagement'} 
            onClick={() => setActiveTab('userManagement')}
            collapsed={!isSidebarOpen}
            color="bg-rose-600 shadow-lg shadow-rose-600/30"
          />

          <NavGroup 
            icon={<ClipboardList size={20} />} 
            label="Logs" 
            collapsed={!isSidebarOpen}
            isOpen={expandedGroups.includes('logs')}
            onToggle={() => setExpandedGroups(prev => prev.includes('logs') ? prev.filter(g => g !== 'logs') : [...prev, 'logs'])}
            color="bg-amber-600 shadow-lg shadow-amber-600/30"
          >
            <NavSubItem 
              label="Audit Logs" 
              active={activeTab === 'auditLogs'} 
              onClick={() => setActiveTab('auditLogs')}
            />
            <NavSubItem 
              label="WhatsApp Logs" 
              active={activeTab === 'whatsappLogs'} 
              onClick={() => setActiveTab('whatsappLogs')}
            />
            <NavSubItem 
              label="FCM Integration Logs" 
              active={activeTab === 'fcmLogs'} 
              onClick={() => setActiveTab('fcmLogs')}
            />
          </NavGroup>
        </nav>

        <div className="p-2 border-t border-white/5 space-y-0.5">
          <NavItem 
            icon={<User size={20} />} 
            label="Profile" 
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')}
            collapsed={!isSidebarOpen}
            color="bg-gray-600 shadow-lg shadow-gray-600/30"
          />
          <NavItem 
            icon={<Settings size={20} />} 
            label="Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
            collapsed={!isSidebarOpen}
            color="bg-slate-600 shadow-lg shadow-slate-600/30"
          />
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative bg-[#F3F4F6]">
        {/* Header */}
        {!isWizardOpen && (
          <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 shrink-0 z-20">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="p-2 hover:bg-gray-50 rounded-lg transition-all text-gray-400 hover:text-gray-900"
                >
                  <ChevronRight className={cn("transition-transform duration-300", isSidebarOpen && "rotate-180")} size={20} />
                </button>
                <div className="hidden md:flex items-center gap-2 text-gray-400 bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">
                  <Building size={12} className="text-blue-600" />
                  <span className="text-[10px] font-bold tracking-tight uppercase">{user.tenantName}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="w-9 h-9 flex items-center justify-center bg-[#004e64] text-white rounded-full shadow-lg shadow-[#004e64]/20 hover:scale-105 transition-transform relative">
                <Bell size={18} />
                {readyReportsCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-digitral-orange rounded-full border-2 border-white flex items-center justify-center text-[7px] font-bold">
                    {readyReportsCount}
                  </span>
                )}
              </button>

              <div className="flex items-center gap-3 group cursor-pointer pl-2">
                <div className="w-9 h-9 bg-white rounded-full overflow-hidden border border-gray-100 shadow-sm group-hover:border-blue-500 transition-colors">
                  <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-xs font-bold text-gray-900 flex items-center gap-1">
                    Hi, {user.name.split(' ')[0]}
                    <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center ml-1 group-hover:bg-gray-200 transition-colors">
                      <ChevronDown size={12} className="text-gray-500" />
                    </div>
                  </div>
                  <div className="text-[10px] text-gray-400 font-medium leading-none">{user.role} Personal</div>
                </div>
              </div>

              <button 
                onClick={() => setUser(null)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all ml-2"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          </header>
        )}

        {/* Viewport */}
        <div className={cn(
          "flex-1 overflow-y-auto transition-all duration-300",
          isWizardOpen ? "p-0" : "p-6 md:p-8"
        )}>
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && <DashboardView key="dashboard" campaigns={campaigns} />}
            {activeTab === 'campaigns' && (
              <CampaignsView 
                key="campaigns" 
                isCreating={isWizardOpen} 
                setIsCreating={setIsWizardOpen} 
                segments={segments}
                campaigns={campaigns.filter(c => c.notificationType !== 'In-App')}
                onSave={handleSaveCampaign}
                onUpdate={handleUpdateCampaign}
                onDelete={handleDeleteCampaign}
              />
            )}
            {activeTab === 'inApp' && (
              <InAppCampaignsView 
                key="inApp" 
                isCreating={isWizardOpen} 
                setIsCreating={setIsWizardOpen} 
                segments={segments}
                campaigns={campaigns.filter(c => c.notificationType === 'In-App')}
                onSave={handleSaveCampaign}
                onUpdate={handleUpdateCampaign}
                onDelete={handleDeleteCampaign}
              />
            )}
            {/* {activeTab === 'segments' && <SegmentsView key="segments" />} */}
            {activeTab === 'analytics' && (
              <AnalyticsView 
                key="analytics" 
                campaigns={campaigns}
                requestedReports={requestedReports} 
                requestReport={requestReport} 
              />
            )}
            {activeTab === 'userManagement' && (
              <UserManagementView 
                key="userManagement" 
                users={users} 
                setUsers={setUsers} 
                roles={roles} 
                setRoles={setRoles} 
              />
            )}
            {activeTab === 'profile' && <ProfileView user={user} key="profile" />}
            {activeTab === 'settings' && <SettingsView key="settings" segments={segments} setSegments={setSegments} popupSettings={globalPopupSettings} setPopupSettings={setGlobalPopupSettings} />}
            {activeTab === 'auditLogs' && <AuditLogsView key="auditLogs" />}
            {activeTab === 'whatsappLogs' && <WhatsAppLogsView key="whatsappLogs" />}
            {activeTab === 'fcmLogs' && <FCMIntegrationLogsView key="fcmLogs" />}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, collapsed, color = "bg-gray-100/10" }: { 
  icon: React.ReactNode, 
  label: string, 
  active?: boolean, 
  onClick: () => void,
  collapsed: boolean,
  color?: string
}) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-2.5 px-2.5 py-1 rounded-xl transition-all group relative",
        active ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
      )}
    >
      <div className={cn(
        "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all",
        active ? color : "bg-white/5 group-hover:bg-white/10"
      )}>
        {icon}
      </div>
      {!collapsed && <span className="font-semibold text-sm tracking-tight">{label}</span>}
      {collapsed && (
        <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
          {label}
        </div>
      )}
    </button>
  );
}

function NavGroup({ icon, label, collapsed, isOpen, onToggle, children, color = "bg-gray-100/10" }: { 
  icon: React.ReactNode, 
  label: string, 
  collapsed: boolean,
  isOpen: boolean,
  onToggle: () => void,
  children: React.ReactNode,
  color?: string
}) {
  return (
    <div className="space-y-1">
      <button 
        onClick={onToggle}
        className={cn(
          "w-full flex items-center gap-2.5 px-2.5 py-1 rounded-xl transition-all group relative",
          isOpen ? "text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
        )}
      >
        <div className={cn(
          "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all",
          isOpen ? color : "bg-white/5 group-hover:bg-white/10"
        )}>
          {icon}
        </div>
        {!collapsed && (
          <>
            <span className="font-semibold text-sm tracking-tight flex-1 text-left">{label}</span>
            <ChevronDown size={14} className={cn("transition-transform duration-200", isOpen && "rotate-180")} />
          </>
        )}
        {collapsed && (
          <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
            {label}
          </div>
        )}
      </button>
      {!collapsed && isOpen && (
        <div className="pl-10 space-y-1">
          {children}
        </div>
      )}
    </div>
  );
}

function NavSubItem({ label, active, onClick }: { 
  label: string, 
  active?: boolean, 
  onClick: () => void
}) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all text-left",
        active ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
      )}
    >
      {label}
    </button>
  );
}

function AuditLogsView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Audit Logs</h1>
          <p className="text-gray-500 text-sm">Track all system activities and user actions</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
            <Download size={16} />
            Export CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
            <Filter size={16} />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">User</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Action</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Target</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Timestamp</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {MOCK_AUDIT_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs">
                        {log.user.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-gray-900">{log.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-gray-600">{log.action}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-gray-600">{log.target}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-500">
                      <Clock size={14} />
                      <span className="text-xs font-medium">{log.timestamp}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-mono text-gray-400 bg-gray-50 px-2 py-1 rounded border border-gray-100">{log.ip}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function WhatsAppLogsView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">WhatsApp Logs</h1>
          <p className="text-gray-500 text-sm">Monitor WhatsApp message delivery and status</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
            <Download size={16} />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
            <Filter size={16} />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Recipient</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Template</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sent At</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Provider</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {MOCK_WHATSAPP_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Phone size={14} className="text-gray-400" />
                      <span className="text-sm font-bold text-gray-900">{log.recipient}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">{log.template}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        log.status === 'Delivered' || log.status === 'Read' ? "bg-green-500" : 
                        log.status === 'Failed' ? "bg-red-500" : "bg-blue-500"
                      )} />
                      <span className="text-sm font-medium text-gray-700">{log.status}</span>
                      {log.error && <span className="text-[10px] text-red-500 italic">({log.error})</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-gray-500 font-medium">{log.sentAt}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">{log.provider}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function FCMIntegrationLogsView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">FCM Integration Logs</h1>
          <p className="text-gray-500 text-sm">Track Firebase Cloud Messaging push notifications</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
            <Download size={16} />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
            <Filter size={16} />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Message ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Title / Body</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sent At</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Device Token</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {MOCK_FCM_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="text-xs font-mono text-gray-500">{log.messageId || 'N/A'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-gray-900">{log.title}</span>
                      <span className="text-xs text-gray-500 line-clamp-1">{log.body}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        log.status === 'Success' ? "bg-green-500" : "bg-red-500"
                      )} />
                      <span className={cn(
                        "text-sm font-medium",
                        log.status === 'Success' ? "text-green-600" : "text-red-600"
                      )}>{log.status}</span>
                      {log.error && <span className="text-[10px] text-red-400">({log.error})</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-gray-500 font-medium">{log.sentAt}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-mono text-gray-400 bg-gray-50 px-2 py-1 rounded border border-gray-100 max-w-[150px] truncate block" title={log.deviceToken}>
                      {log.deviceToken}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function DashboardView({ campaigns }: { campaigns: Campaign[], key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8 p-8"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Performance Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Real-time overview of your campaign performance and engagement</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Sent" value="1.2M" change="+12.5%" trend="up" />
        <StatCard label="Avg. Open Rate" value="24.8%" change="+2.4%" trend="up" />
        <StatCard label="Avg. Click Rate" value="8.2%" change="-0.5%" trend="down" />
        <StatCard label="Active Campaigns" value="42" change="+4" trend="up" />
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Activation Funnel */}
        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm relative">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-extrabold text-xl tracking-tight text-gray-900">Activation Funnel</h3>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">User conversion journey</p>
            </div>
            <div className="flex items-center gap-2">
              <select className="text-[10px] font-bold uppercase tracking-widest bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-blue-500/20">
                <option>This Week</option>
                <option>Last Week</option>
              </select>
              <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                <RefreshCcw size={16} />
              </button>
            </div>
          </div>
          
          <div className="space-y-6">
            {[
              { label: 'Total Registrations', value: '12,402', percentage: 100, color: 'bg-blue-600' },
              { label: 'Email Verified', value: '10,120', percentage: 82, color: 'bg-indigo-600' },
              { label: 'First Campaign', value: '6,240', percentage: 50, color: 'bg-purple-600' },
              { label: 'Active Monthly', value: '3,120', percentage: 25, color: 'bg-emerald-600' },
            ].map((step, i) => (
              <div key={step.label} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">{step.label}</span>
                  <span className="text-sm font-extrabold text-gray-900">{step.value}</span>
                </div>
                <div className="h-3 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${step.percentage}%` }}
                    transition={{ delay: i * 0.1, duration: 1 }}
                    className={cn("h-full rounded-full shadow-sm", step.color)}
                  />
                </div>
              </div>
            ))}
          </div>

          <button className="absolute bottom-8 right-8 w-12 h-12 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-600/30 flex items-center justify-center hover:scale-110 transition-transform group">
            <Plus size={24} className="group-hover:rotate-90 transition-transform" />
          </button>
        </div>

        {/* Registration by Source */}
        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-extrabold text-xl tracking-tight text-gray-900">Registration Source</h3>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">User acquisition channels</p>
            </div>
            <button className="p-2.5 bg-gray-50 text-gray-400 hover:text-blue-600 rounded-xl border border-gray-100 transition-all">
              <RefreshCcw size={18} />
            </button>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="w-1/2 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={PIE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {PIE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/2 space-y-4">
              {PIE_DATA.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: COLORS[i] }}></div>
                    <span className="text-xs font-bold text-gray-500 group-hover:text-gray-900 transition-colors">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-gray-900">{item.value}%</span>
                    <TrendingUp size={12} className="text-emerald-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-xl tracking-tight text-gray-900">Recent Campaigns</h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Latest marketing activities</p>
          </div>
          <button className="bg-gray-50 text-gray-900 px-6 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-widest hover:bg-gray-100 transition-all border border-gray-200">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] font-extrabold uppercase tracking-[0.2em] text-gray-400">
                <th className="px-8 py-4">Campaign Name</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Type</th>
                <th className="px-8 py-4">Delivery</th>
                <th className="px-8 py-4">Engagement</th>
                <th className="px-8 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {campaigns.filter(c => c.notificationType !== 'In-App').slice(0, 4).map(campaign => (
                <tr key={campaign.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="font-extrabold text-sm text-gray-900 tracking-tight">{campaign.name}</div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">ID: {campaign.id}</div>
                  </td>
                  <td className="px-8 py-6">
                    <StatusBadge status={campaign.status} />
                  </td>
                  <td className="px-8 py-6 text-xs font-bold text-gray-500 uppercase tracking-widest">{campaign.type}</td>
                  <td className="px-8 py-6">
                    <div className="text-sm font-extrabold text-gray-900 tracking-tight">{campaign.metrics.delivered.toLocaleString()}</div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Delivered</div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-extrabold text-blue-600 tracking-tight">
                        {campaign.metrics.delivered > 0 ? ((campaign.metrics.opened / campaign.metrics.delivered) * 100).toFixed(1) : '0.0'}%
                      </div>
                      <TrendingUp size={12} className="text-emerald-500" />
                    </div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Open Rate</div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 hover:bg-white rounded-xl text-gray-400 hover:text-gray-900 transition-all border border-transparent hover:border-gray-200 hover:shadow-sm">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function CampaignTable({ 
  campaigns, 
  onUpdate, 
  onDelete, 
  type = 'push' 
}: { 
  campaigns: Campaign[], 
  onUpdate: (c: Campaign) => void, 
  onDelete: (id: string) => void,
  type?: 'push' | 'in-app'
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(10);

  const totalEntries = campaigns.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = Math.min(startIndex + entriesPerPage, totalEntries);
  const currentCampaigns = campaigns.slice(startIndex, endIndex);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  Status
                  <ChevronsUpDown size={14} className="text-gray-400" />
                </div>
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  Display Name
                  <ChevronsUpDown size={14} className="text-gray-400" />
                </div>
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  Audience
                  <ChevronsUpDown size={14} className="text-gray-400" />
                </div>
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  Type
                  <ChevronsUpDown size={14} className="text-gray-400" />
                </div>
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  {type === 'push' ? 'Sent' : 'Views'}
                  <ChevronsUpDown size={14} className="text-gray-400" />
                </div>
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  CTR
                  <ChevronsUpDown size={14} className="text-gray-400" />
                </div>
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {currentCampaigns.map((campaign) => (
              <tr key={campaign.id} className="hover:bg-gray-50/50 transition-colors group">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "w-2 h-2 rounded-full ring-4 ring-opacity-20",
                    campaign.status === 'Live' ? "bg-green-500 ring-green-500" :
                    campaign.status === 'Draft' ? "bg-gray-400 ring-gray-400" :
                    campaign.status === 'Paused' ? "bg-digitral-orange ring-digitral-orange" :
                    campaign.status === 'Scheduled' ? "bg-blue-500 ring-blue-500" : "bg-purple-500 ring-purple-500"
                  )} />
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{campaign.status}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900 group-hover:text-digitral-blue transition-colors">{campaign.name}</span>
                  <span className="text-[10px] text-gray-400 font-medium uppercase tracking-tight">ID: {campaign.id}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
                    <Users size={12} />
                  </div>
                  <span className="text-xs font-bold text-gray-600">{campaign.audience}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded text-[9px] font-bold uppercase tracking-widest border border-gray-200">
                  {type === 'push' ? campaign.type : campaign.popupType}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-900 font-mono">
                    {type === 'push' ? (campaign.metrics.sent || 0).toLocaleString() : (campaign.metrics.views || 0).toLocaleString()}
                  </span>
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{type === 'push' ? 'SENT' : 'VIEWS'}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex flex-col">
                  <span className="text-sm font-extrabold text-digitral-blue">
                    {type === 'push' 
                      ? (campaign.metrics.sent && campaign.metrics.sent > 0 ? (((campaign.metrics.clicked || 0) / (campaign.metrics.opened || 1)) * 100).toFixed(1) : 0)
                      : (campaign.metrics.views && campaign.metrics.views > 0 ? (((campaign.metrics.clicks || 0) / (campaign.metrics.views || 1)) * 100).toFixed(1) : 0)}%
                  </span>
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">CTR</span>
                </div>
              </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <button className="p-1.5 text-digitral-blue hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                      <FileText size={18} />
                    </button>
                    <button className="p-1.5 text-digitral-blue hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                      <Edit3 size={18} />
                    </button>
                    <button 
                      onClick={() => onDelete(campaign.id)}
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" 
                      title="Remove"
                    >
                      <Ban size={18} />
                    </button>
                    {campaign.status === 'Draft' && (
                      <button 
                        onClick={() => onUpdate({ ...campaign, status: 'Live' })}
                        className="p-1.5 text-green-500 hover:bg-green-50 rounded-lg transition-colors" 
                        title="Approve & Launch"
                      >
                        <Check size={18} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Showing <span className="font-bold text-gray-900">{startIndex + 1}</span> to <span className="font-bold text-gray-900">{endIndex}</span> of <span className="font-bold text-gray-900">{totalEntries}</span> entries
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Show</span>
            <select 
              value={entriesPerPage} 
              onChange={(e) => setEntriesPerPage(Number(e.target.value))}
              className="bg-white border border-gray-200 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-digitral-blue/20"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <span className="text-sm text-gray-500">entries</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 hover:bg-gray-200 disabled:opacity-30 disabled:hover:bg-transparent rounded-lg transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 hover:bg-gray-200 disabled:opacity-30 disabled:hover:bg-transparent rounded-lg transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CampaignsView({ isCreating, setIsCreating, segments, campaigns, onSave, onUpdate, onDelete }: { isCreating: boolean, setIsCreating: (v: boolean) => void, segments: ProfileSegment[], campaigns: Campaign[], onSave: (c: Campaign) => void, onUpdate: (c: Campaign) => void, onDelete: (id: string) => void, key?: string }) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  if (isCreating) {
    return <CampaignCreator onCancel={() => setIsCreating(false)} segments={segments} onSave={onSave} />;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Campaigns</h1>
          <p className="text-gray-500 text-sm mt-1">Manage and monitor your notification campaigns</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-digitral-orange hover:bg-digitral-orange/90 text-white px-6 py-3 rounded-2xl font-extrabold flex items-center gap-2 shadow-xl shadow-digitral-orange/20 transition-all hover:scale-105 active:scale-95"
        >
          <Plus size={20} />
          Create Campaign
        </button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-[#E4E3E0]">
        <div className="flex-1 flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg">
          <Search size={16} className="text-gray-400" />
          <input type="text" placeholder="Filter by name..." className="bg-transparent text-sm focus:outline-none w-full" />
        </div>
        <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium">
          <Filter size={16} />
          Status
        </button>
        <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium">
          <Calendar size={16} />
          Date Range
        </button>
      </div>

      <CampaignTable 
        campaigns={campaigns} 
        onUpdate={onUpdate} 
        onDelete={onDelete} 
        type="push" 
      />
    </motion.div>
  );
}

function CampaignCreator({ onCancel, segments, onSave }: { onCancel: () => void, segments: ProfileSegment[], onSave: (c: Campaign) => void }) {
  const [campaignPurpose, setCampaignPurpose] = useState<'promotional' | 'transactional' | 'notification'>('promotional');
  const [eventName, setEventName] = useState('');
  const [step, setStep] = useState(1);
  const [campaignName, setCampaignName] = useState('');
  const [campaignChannel, setCampaignChannel] = useState<'push' | 'whatsapp'>('push');
  const [notificationType, setNotificationType] = useState<'push' | 'silent' | 'hybrid'>('push');
  const [audienceType, setAudienceType] = useState<'segment' | 'list' | 'topic' | 'all'>('segment');
  const [audienceFilters, setAudienceFilters] = useState([{ id: Date.now(), parameter: 'Age', operator: '=', value: '' }]);
  const [deviceFilters, setDeviceFilters] = useState([{ id: Date.now() + 1, parameter: 'Platform', operator: '=', value: '' }]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedLocale, setSelectedLocale] = useState('en');
  const [isRTL, setIsRTL] = useState(false);
  const [carouselItems, setCarouselItems] = useState([
    { id: 1, title: 'Flash Sale is Live! ⚡', body: 'Get 50% off on all summer collections.', image: 'https://picsum.photos/seed/food/400/225' }
  ]);
  const [actionButtons, setActionButtons] = useState([
    { id: 1, label: 'Accept', actionType: 'open_app', openType: 'deep_link', value: 'app://orders/accept' },
    { id: 2, label: 'Decline', actionType: 'dismiss', openType: 'deep_link', value: '' }
  ]);

  const [whatsappMessage, setWhatsappMessage] = useState('');
  const [whatsappImage, setWhatsappImage] = useState('');
  const [richMediaUrl, setRichMediaUrl] = useState('');
  const [isAssetSelectorOpen, setIsAssetSelectorOpen] = useState(false);
  const [assetTarget, setAssetTarget] = useState<{ type: 'whatsapp' | 'carousel' | 'rich', id?: number } | null>(null);
  const [whatsappActionButtons, setWhatsappActionButtons] = useState([
    { id: 1, label: 'Visit Website', actionType: 'link', value: 'https://example.com' }
  ]);
  const [campaignType, setCampaignType] = useState<'One-time' | 'Scheduled' | 'Recurring' | 'Trigger-based'>('One-time');
  const [scheduleMode, setScheduleMode] = useState<'immediate' | 'later'>('immediate');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [recurringType, setRecurringType] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [selectedDates, setSelectedDates] = useState<number[]>([]);
  const [previewDevice, setPreviewDevice] = useState<'ios' | 'android'>('ios');
  const totalSteps = 5;

  const steps = [
    { id: 1, title: 'Basic Info', icon: <Megaphone size={18} /> },
    { id: 2, title: 'Audience', icon: <Users size={18} /> },
    { id: 3, title: 'Content', icon: <Bell size={18} /> },
    { id: 4, title: 'Delivery', icon: <Calendar size={18} /> },
    { id: 5, title: 'Review', icon: <ShieldCheck size={18} /> },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full h-full bg-[#F3F4F6] flex flex-col overflow-hidden"
    >
      {/* Wizard Header */}
      <div className="px-8 py-6 flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create New</h1>
          <div className="flex items-center gap-2 mt-1 text-xs font-medium">
            <span className="text-blue-600 cursor-pointer hover:underline">Home</span>
            <span className="text-gray-400">/</span>
            <span className="text-blue-600 cursor-pointer hover:underline">Campaigns</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-400">Create New</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <button className="bg-white border border-gray-200 px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-8 shadow-sm hover:border-gray-300 transition-all">
              Create Campaign
              <ChevronDown size={16} className="text-gray-400" />
            </button>
          </div>
          <button onClick={onCancel} className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all shadow-sm">
            <X size={20} className="text-gray-500" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 pb-12">
        <div className="max-w-6xl mx-auto bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden min-h-[600px] flex flex-col">
          {/* Step Progress Bar */}
          <div className="flex border-b border-gray-100">
            {steps.map((s) => (
              <div 
                key={s.id}
                className={cn(
                  "flex-1 py-4 px-6 flex items-center gap-3 border-b-2 transition-all",
                  step === s.id ? "border-blue-600 bg-blue-50/30" : "border-transparent text-gray-400"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold",
                  step === s.id ? "bg-blue-600 text-white" : 
                  step > s.id ? "bg-green-500 text-white" : "bg-gray-100 text-gray-400"
                )}>
                  {step > s.id ? <Check size={16} /> : s.id}
                </div>
                <span className={cn("text-sm font-bold", step === s.id ? "text-gray-900" : "text-gray-400")}>
                  {s.title}
                </span>
              </div>
            ))}
          </div>

          <div className="flex-1 p-10">
            <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              <div className="lg:col-span-7 space-y-10">
                <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                  <div>
                    <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Campaign Info</h2>
                    <p className="text-gray-500 text-sm mt-1">Create a new campaign by adding relevant information.</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:text-blue-700">
                      <PlusCircle size={18} />
                      Campaign Attributes
                    </button>
                    <button className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:text-blue-700">
                      <Settings size={18} />
                      Campaign Spec
                    </button>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-900">Campaign Purpose *</label>
                    <div className="relative">
                      <select 
                        value={campaignPurpose}
                        onChange={(e) => setCampaignPurpose(e.target.value as any)}
                        className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium appearance-none"
                      >
                        <option value="promotional">Promotional</option>
                        <option value="transactional">Transactional</option>
                        <option value="notification">Notification</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                    {campaignPurpose === 'promotional' && (
                      <div className="flex items-center gap-2 p-3 bg-orange-50 border border-orange-100 rounded-xl text-orange-700 text-xs font-bold">
                        <AlertCircle size={14} />
                        DND rules will be applied
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-900">Campaign Name *</label>
                    <input 
                      type="text" 
                      placeholder="Enter Campaign Name" 
                      className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium"
                      value={campaignName}
                      onChange={(e) => setCampaignName(e.target.value)}
                    />
                    <div className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium">
                      <Info size={12} />
                      Please enter campaign name.
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-900">Channel *</label>
                      <div className="relative">
                        <select 
                          value={campaignChannel}
                          onChange={(e) => setCampaignChannel(e.target.value as any)}
                          className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium appearance-none"
                        >
                          <option value="push">Push Notification</option>
                          <option value="whatsapp">WhatsApp Business</option>
                        </select>
                        <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-gray-900">Type *</label>
                      <div className="relative">
                        <select 
                          value={notificationType}
                          onChange={(e) => setNotificationType(e.target.value as any)}
                          className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium appearance-none"
                        >
                          <option value="push">Standard Push</option>
                          <option value="silent">Silent Push</option>
                          <option value="hybrid">Hybrid (Push + In-App)</option>
                        </select>
                        <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-900">Target Audience *</label>
                    <div className="relative">
                      <select 
                        value={audienceType}
                        onChange={(e) => setAudienceType(e.target.value as any)}
                        className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium appearance-none"
                      >
                        <option value="segment">User Segments</option>
                        <option value="list">Upload User List</option>
                        <option value="topic">Topic Subscription</option>
                        <option value="all">All Users</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-8">
                <div className="bg-blue-50/30 border border-blue-100 rounded-[32px] p-8 flex flex-col items-center justify-center min-h-[340px] relative group cursor-pointer hover:bg-blue-50/50 transition-all">
                  <div className="w-full h-full border-2 border-dashed border-blue-200 rounded-[24px] flex flex-col items-center justify-center p-8">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <UploadCloud size={32} />
                    </div>
                    <h3 className="text-lg font-extrabold text-gray-900">Upload Campaign Image</h3>
                    <p className="text-gray-400 text-sm mt-1">Maximum image size 1 MB</p>
                    <input 
                      type="file" 
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                      onChange={(e) => setUploadedFile(e.target.files?.[0] || null)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-gray-900">Or upload from a URL</h4>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Add the file URL" 
                      className="flex-1 px-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium"
                    />
                    <button className="bg-digitral-orange hover:bg-digitral-orange/90 text-white px-8 py-3.5 rounded-xl font-extrabold text-sm transition-all shadow-lg shadow-digitral-orange/20">
                      Fetch
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-10"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Target Audience</h2>
                  <p className="text-gray-500 text-sm mt-1">Select who will receive this campaign.</p>
                </div>
              </div>

              {campaignPurpose === 'transactional' ? (
                <div className="space-y-6 bg-gray-50/50 p-8 rounded-[32px] border border-gray-100">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-900">Trigger Event Name *</label>
                    <input 
                      type="text" 
                      placeholder="Enter Eventname (e.g., order_completed)" 
                      className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-sm font-medium"
                      value={eventName}
                      onChange={(e) => setEventName(e.target.value)}
                    />
                    <p className="text-[11px] text-gray-400 font-medium">Transactional messages require a specific event to trigger.</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-4 gap-6 bg-gray-50 p-2 rounded-[24px]">
                    {[
                      { id: 'segment', label: 'Dynamic Segment', icon: <Zap size={24} /> },
                      { id: 'list', label: 'User List', icon: <Users size={24} /> },
                      { id: 'topic', label: 'Topic Subscription', icon: <Hash size={24} /> },
                      { id: 'all', label: 'All Users', icon: <Globe size={24} /> }
                    ].map((type) => (
                      <button 
                        key={type.id}
                        onClick={() => setAudienceType(type.id as any)}
                        className={cn(
                          "flex flex-col items-center gap-3 py-8 rounded-[20px] transition-all",
                          audienceType === type.id ? "bg-white shadow-xl shadow-blue-500/10 text-blue-600 scale-[1.02]" : "text-gray-400 hover:bg-gray-100"
                        )}
                      >
                        <div className={cn(
                          "w-12 h-12 rounded-2xl flex items-center justify-center",
                          audienceType === type.id ? "bg-blue-50" : "bg-gray-100"
                        )}>
                          {type.icon}
                        </div>
                        <span className="text-sm font-extrabold">{type.label}</span>
                      </button>
                    ))}
                  </div>

                  {audienceType === 'segment' && (
                    <div className="space-y-6 bg-gray-50/50 p-8 rounded-[32px] border border-gray-100">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-extrabold text-gray-900">Segment Filters</h3>
                        <button 
                          onClick={() => setAudienceFilters([...audienceFilters, { id: Date.now(), parameter: 'Age', operator: '=', value: '' }])}
                          className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:underline"
                        >
                          <PlusCircle size={18} /> Add Filter
                        </button>
                      </div>
                      <div className="space-y-4">
                        {audienceFilters.map((filter, index) => (
                          <div key={filter.id} className="grid grid-cols-12 gap-4 items-center bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                            <div className="col-span-4">
                              <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium outline-none">
                                <option>Age</option>
                                <option>Gender</option>
                                <option>Location</option>
                                <option>Last Active</option>
                              </select>
                            </div>
                            <div className="col-span-3">
                              <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium outline-none">
                                <option>=</option>
                                <option>&gt;</option>
                                <option>&lt;</option>
                                <option>contains</option>
                              </select>
                            </div>
                            <div className="col-span-4">
                              <input type="text" placeholder="Value" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium outline-none" />
                            </div>
                            <div className="col-span-1 flex justify-end">
                              <button 
                                onClick={() => setAudienceFilters(audienceFilters.filter(f => f.id !== filter.id))}
                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                              >
                                <X size={18} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              {/* Notification Type Selection (Only for Push) */}
              {campaignChannel === 'push' && (
                <div className="grid grid-cols-3 gap-4 bg-gray-100 p-1.5 rounded-2xl max-w-3xl mx-auto">
                <button 
                  onClick={() => setNotificationType('push')}
                  className={cn(
                    "flex flex-col items-center gap-2 py-4 rounded-xl transition-all",
                    notificationType === 'push' ? "bg-white shadow-sm text-digitral-orange" : "text-gray-500 hover:bg-gray-200"
                  )}
                >
                  <Bell size={20} />
                  <span className="text-sm font-bold">Push Notification</span>
                </button>
                <button 
                  onClick={() => setNotificationType('silent')}
                  className={cn(
                    "flex flex-col items-center gap-2 py-4 rounded-xl transition-all",
                    notificationType === 'silent' ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:bg-gray-200"
                  )}
                >
                  <Zap size={20} />
                  <span className="text-sm font-bold">Silent Message</span>
                </button>
                <button 
                  onClick={() => setNotificationType('hybrid')}
                  className={cn(
                    "flex flex-col items-center gap-2 py-4 rounded-xl transition-all",
                    notificationType === 'hybrid' ? "bg-white shadow-sm text-purple-600" : "text-gray-500 hover:bg-gray-200"
                  )}
                >
                  <RefreshCcw size={20} />
                  <span className="text-sm font-bold">Hybrid</span>
                </button>
              </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Editor */}
              <div className="lg:col-span-7 space-y-8">
                {/* Localization Tabs */}
                <div className="flex items-center gap-2 border-b border-gray-100 pb-2 overflow-x-auto">
                  {[
                    { code: 'en', name: 'English (Default)', rtl: false },
                    { code: 'es', name: 'Spanish', rtl: false },
                    { code: 'fr', name: 'French', rtl: false },
                    { code: 'ar', name: 'Arabic (RTL)', rtl: true },
                  ].map((loc) => (
                    <button 
                      key={loc.code}
                      onClick={() => {
                        setSelectedLocale(loc.code);
                        setIsRTL(loc.rtl);
                      }}
                      className={cn(
                        "px-4 py-2 text-sm font-bold whitespace-nowrap transition-all",
                        selectedLocale === loc.code ? "border-b-2 border-digitral-orange text-digitral-orange" : "text-gray-400 hover:text-gray-600"
                      )}
                    >
                      {loc.name}
                    </button>
                  ))}
                  <button className="p-2 text-gray-400 hover:text-blue-500"><Plus size={16} /></button>
                </div>

                {campaignChannel === 'whatsapp' ? (
                  <div className="space-y-8">
                    {/* Whatsapp Sender ID Selection */}
                    <div className="space-y-4">
                      <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Sender ID</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                          <Hash size={18} />
                        </div>
                        <select className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all appearance-none font-bold text-sm">
                          <option value="">Select a Sender ID</option>
                          <option value="105678901234567">105678901234567 (Official)</option>
                          <option value="209876543210987">209876543210987 (Support)</option>
                          <option value="301234567890123">301234567890123 (Marketing)</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                          <ChevronDown size={18} />
                        </div>
                      </div>
                    </div>

                    {/* Whatsapp Editor */}
                    <div className="space-y-4">
                      <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Compose Message</label>
                      <div className="border border-gray-200 rounded-2xl bg-white shadow-sm overflow-visible">
                        {/* Toolbar */}
                        <div className="flex items-center gap-1 p-2 border-b border-gray-100 bg-gray-50/50 rounded-t-2xl">
                          <button 
                            onClick={() => setWhatsappMessage(prev => prev + '*bold*')}
                            className="p-2 hover:bg-white rounded-lg text-gray-600 transition-colors"
                          >
                            <Bold size={16} />
                          </button>
                          <button 
                            onClick={() => setWhatsappMessage(prev => prev + '_italic_')}
                            className="p-2 hover:bg-white rounded-lg text-gray-600 transition-colors"
                          >
                            <Italic size={16} />
                          </button>
                          <button 
                            onClick={() => setWhatsappMessage(prev => prev + '\n- ')}
                            className="p-2 hover:bg-white rounded-lg text-gray-600 transition-colors"
                          >
                            <List size={16} />
                          </button>
                          <div className="w-px h-4 bg-gray-200 mx-1"></div>
                          <EmojiPicker onSelect={(e) => setWhatsappMessage(prev => prev + e)} />
                          <div className="ml-auto">
                            <VariablePicker onSelect={(v) => setWhatsappMessage(prev => prev + ` {{${v}}}`)} />
                          </div>
                        </div>
                        <textarea 
                          rows={6}
                          className="w-full px-4 py-4 text-sm outline-none resize-none"
                          placeholder="Type your Whatsapp message here..."
                          value={whatsappMessage}
                          onChange={(e) => setWhatsappMessage(e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Whatsapp Image Attachment */}
                    <div className="space-y-4">
                      <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Image Attachment (Optional)</label>
                      <div className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-2xl shadow-sm">
                        <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 shrink-0 border border-gray-100">
                          {whatsappImage ? (
                            <img src={whatsappImage} alt="Preview" className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
                          ) : (
                            <Image size={24} />
                          )}
                        </div>
                        <div className="flex-1 flex items-center gap-2">
                          <input 
                            type="text" 
                            className="flex-1 bg-gray-50 px-4 py-2 text-sm border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-green-500/20" 
                            placeholder="Image URL (e.g. https://...)"
                            value={whatsappImage}
                            onChange={(e) => setWhatsappImage(e.target.value)}
                          />
                          <button 
                            onClick={() => {
                              setAssetTarget({ type: 'whatsapp' });
                              setIsAssetSelectorOpen(true);
                            }}
                            className="p-2 bg-white border border-gray-200 rounded-lg text-gray-400 hover:text-blue-600 hover:border-blue-200 transition-colors"
                            title="Select from Assets"
                          >
                            <Image size={18} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Whatsapp Action Buttons */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Action Buttons</label>
                        <span className="text-[10px] font-bold text-gray-400">Max 3 buttons</span>
                      </div>
                      <div className="space-y-3">
                        {whatsappActionButtons.map((btn, idx) => (
                          <div key={btn.id} className="p-4 bg-white border border-gray-200 rounded-2xl space-y-4 shadow-sm">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center text-green-600 font-bold text-xs shrink-0">{idx + 1}</div>
                              <input 
                                type="text" 
                                className="flex-1 bg-gray-50 px-3 py-1.5 text-sm font-bold border border-gray-100 rounded-lg outline-none focus:border-green-300 transition-colors" 
                                placeholder="Button Label"
                                value={btn.label}
                                onChange={(e) => {
                                  const newBtns = [...whatsappActionButtons];
                                  newBtns[idx].label = e.target.value;
                                  setWhatsappActionButtons(newBtns);
                                }}
                              />
                              <button 
                                onClick={() => setWhatsappActionButtons(whatsappActionButtons.filter(b => b.id !== btn.id))}
                                className="text-gray-300 hover:text-red-500 transition-colors"
                              >
                                <Plus size={14} className="rotate-45" />
                              </button>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Action Type</label>
                                <select 
                                  className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-gray-50/50 outline-none focus:border-green-300 transition-colors"
                                  value={btn.actionType}
                                  onChange={(e) => {
                                    const newBtns = [...whatsappActionButtons];
                                    newBtns[idx].actionType = e.target.value as any;
                                    setWhatsappActionButtons(newBtns);
                                  }}
                                >
                                  <option value="phone">Phone Number</option>
                                  <option value="link">External Link</option>
                                  <option value="unsubscribe">Unsubscribe</option>
                                </select>
                              </div>

                              {btn.actionType !== 'unsubscribe' && (
                                <div className="space-y-1.5">
                                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                    {btn.actionType === 'phone' ? 'Phone Number' : 'Website URL'}
                                  </label>
                                  <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                      {btn.actionType === 'phone' ? <Phone size={12} /> : <Link size={12} />}
                                    </div>
                                    <input 
                                      type="text" 
                                      className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-gray-50/50 outline-none focus:border-green-300 transition-colors"
                                      placeholder={btn.actionType === 'phone' ? '+1 234 567 890' : 'https://...'}
                                      value={btn.value}
                                      onChange={(e) => {
                                        const newBtns = [...whatsappActionButtons];
                                        newBtns[idx].value = e.target.value;
                                        setWhatsappActionButtons(newBtns);
                                      }}
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                        {whatsappActionButtons.length < 3 && (
                          <button 
                            onClick={() => setWhatsappActionButtons([...whatsappActionButtons, { id: Date.now(), label: 'New Button', actionType: 'link', value: '' }])}
                            className="w-full py-3 border-2 border-dashed border-gray-100 rounded-2xl text-xs font-bold text-gray-400 hover:text-green-500 hover:border-green-200 transition-all bg-gray-50/30"
                          >
                            + Add Whatsapp Action Button
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={cn("space-y-6", notificationType === 'silent' && "opacity-50 pointer-events-none grayscale")} dir={isRTL ? 'rtl' : 'ltr'}>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Notification Title</label>
                      <div className="flex items-center gap-2">
                        <VariablePicker onSelect={(v) => console.log(v)} />
                      </div>
                    </div>
                    <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-digitral-orange/20 outline-none" defaultValue="Hi {{firstName}}, your {{orderType}} is ready!" disabled={notificationType === 'silent'} />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Message Body</label>
                      <div className="flex items-center gap-3">
                        <VariablePicker onSelect={(v) => console.log(v)} />
                        <RelativeTimePicker onSelect={(v) => console.log(v)} />
                      </div>
                    </div>
                    <textarea rows={4} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-digitral-orange/20 outline-none" defaultValue="Hi {{firstName}}, your {{orderType}} from {{merchant}} is ready for pickup! It will be held for {{expiryTime}}." disabled={notificationType === 'silent'} />
                  </div>

                  {/* Locale Formatting */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Currency Format</label>
                      <select className="w-full px-2 py-1 text-xs border border-gray-200 rounded bg-white">
                        <option>USD ($1,234.56)</option>
                        <option>EUR (€1.234,56)</option>
                        <option>GBP (£1,234.56)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Number Format</label>
                      <select className="w-full px-2 py-1 text-xs border border-gray-200 rounded bg-white">
                        <option>1,234.56 (US)</option>
                        <option>1.234,56 (EU)</option>
                        <option>1 234,56 (FR)</option>
                      </select>
                    </div>
                  </div>

                  {/* Carousel Editor */}
                  <div className={cn("space-y-4", notificationType === 'silent' && "opacity-50 pointer-events-none grayscale")}>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Carousel Items (Slides)</label>
                      <span className="text-[10px] font-bold text-gray-400">{carouselItems.length} / 5 Slides</span>
                    </div>
                    <div className="space-y-3">
                      {carouselItems.map((item, idx) => (
                        <div key={item.id} className="p-4 bg-white border border-gray-200 rounded-2xl shadow-sm space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-gray-400">Slide {idx + 1}</span>
                            <button 
                              onClick={() => setCarouselItems(carouselItems.filter(i => i.id !== item.id))}
                              className="text-gray-300 hover:text-red-500"
                            >
                              <Plus size={14} className="rotate-45" />
                            </button>
                          </div>
                          <input type="text" className="w-full px-3 py-1.5 text-sm border border-gray-100 rounded-lg" placeholder="Slide Title" defaultValue={item.title} />
                          <textarea className="w-full px-3 py-1.5 text-xs border border-gray-100 rounded-lg" placeholder="Slide Body" defaultValue={item.body} />
                          <div className="flex items-center gap-2">
                            <input 
                              type="text" 
                              className="flex-1 px-3 py-1.5 text-xs border border-gray-100 rounded-lg" 
                              placeholder="Image URL" 
                              value={item.image} 
                              onChange={(e) => {
                                const newItems = [...carouselItems];
                                newItems[idx].image = e.target.value;
                                setCarouselItems(newItems);
                              }}
                            />
                            <button 
                              onClick={() => {
                                setAssetTarget({ type: 'carousel', id: item.id });
                                setIsAssetSelectorOpen(true);
                              }}
                              className="p-1.5 bg-gray-50 border border-gray-100 rounded text-gray-400 hover:text-blue-600 transition-colors"
                            >
                              <Image size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                      {carouselItems.length < 5 && (
                        <button 
                          onClick={() => setCarouselItems([...carouselItems, { id: Date.now(), title: '', body: '', image: '' }])}
                          className="w-full py-3 border-2 border-dashed border-gray-100 rounded-2xl text-xs font-bold text-gray-400 hover:text-digitral-orange hover:border-digitral-orange/20 transition-all"
                        >
                          + Add Carousel Slide
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Rich Media Section */}
                  <div className={cn("space-y-4 p-6 bg-gray-50 rounded-2xl border border-gray-100", notificationType === 'silent' && "opacity-50 pointer-events-none grayscale")}>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                      <Zap size={14} className="text-digitral-orange" /> Rich Media & Assets
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-500">Image/Video URL</label>
                        <div className="flex items-center gap-2">
                          <input 
                            type="text" 
                            className="flex-1 px-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-white" 
                            placeholder="https://..." 
                            value={richMediaUrl}
                            onChange={(e) => setRichMediaUrl(e.target.value)}
                          />
                          <button 
                            onClick={() => {
                              setAssetTarget({ type: 'rich' });
                              setIsAssetSelectorOpen(true);
                            }}
                            className="p-1.5 bg-white border border-gray-200 rounded-lg text-gray-400 hover:text-blue-600 transition-colors"
                          >
                            <Image size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-500">App Icon/Badge</label>
                        <select className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-white">
                          <option>Default App Icon</option>
                          <option>Promotional Badge</option>
                          <option>Alert Icon</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-500">Sound Pattern</label>
                        <select className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-white">
                          <option>Standard Ping</option>
                          <option>Urgent Alert</option>
                          <option>Subtle Whisper</option>
                          <option>Custom Upload...</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-500">Vibration</label>
                        <select className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-white">
                          <option>Default</option>
                          <option>Double Pulse</option>
                          <option>Long Continuous</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Elements */}
                  <div className={cn("space-y-4", notificationType === 'silent' && "opacity-50 pointer-events-none grayscale")}>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Action Buttons</label>
                      <span className="text-[10px] font-bold text-gray-400">Max 4 (iOS) / 3 (Android)</span>
                    </div>
                    <div className="space-y-3">
                      {actionButtons.map((btn, idx) => (
                        <div key={btn.id} className="p-4 bg-white border border-gray-200 rounded-2xl space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-gray-400 font-bold text-xs shrink-0">{idx + 1}</div>
                            <input 
                              type="text" 
                              className="flex-1 bg-transparent text-sm font-bold outline-none" 
                              placeholder="Button Label"
                              value={btn.label} 
                              onChange={(e) => {
                                const newBtns = [...actionButtons];
                                newBtns[idx].label = e.target.value;
                                setActionButtons(newBtns);
                              }}
                            />
                            <button 
                              onClick={() => setActionButtons(actionButtons.filter(b => b.id !== btn.id))}
                              className="text-gray-300 hover:text-red-500 shrink-0"
                            >
                              <Plus size={14} className="rotate-45" />
                            </button>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Possible Action</label>
                              <select 
                                className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-gray-50/50 outline-none focus:border-blue-300 transition-colors"
                                value={btn.actionType}
                                onChange={(e) => {
                                  const newBtns = [...actionButtons];
                                  newBtns[idx].actionType = e.target.value as any;
                                  setActionButtons(newBtns);
                                }}
                              >
                                <option value="open_app">Open App</option>
                                <option value="dismiss">Dismiss</option>
                              </select>
                            </div>

                            {btn.actionType === 'open_app' && (
                              <div className="space-y-1.5">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Open Type</label>
                                <select 
                                  className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-gray-50/50 outline-none focus:border-blue-300 transition-colors"
                                  value={btn.openType}
                                  onChange={(e) => {
                                    const newBtns = [...actionButtons];
                                    newBtns[idx].openType = e.target.value as any;
                                    setActionButtons(newBtns);
                                  }}
                                >
                                  <option value="deep_link">Deep Link</option>
                                  <option value="url">URL</option>
                                  <option value="custom">Custom Action</option>
                                </select>
                              </div>
                            )}
                          </div>

                          {btn.actionType === 'open_app' && (
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                {btn.openType === 'deep_link' ? 'Deep Link URL' : btn.openType === 'url' ? 'External URL' : 'Custom Action Name'}
                              </label>
                              <input 
                                type="text" 
                                className="w-full bg-gray-50/50 px-3 py-2 text-xs border border-gray-200 rounded-lg outline-none focus:border-blue-300 transition-colors"
                                placeholder={btn.openType === 'deep_link' ? 'app://screen/...' : btn.openType === 'url' ? 'https://...' : 'trigger_event_name'}
                                value={btn.value} 
                                onChange={(e) => {
                                  const newBtns = [...actionButtons];
                                  newBtns[idx].value = e.target.value;
                                  setActionButtons(newBtns);
                                }}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                      {actionButtons.length < 4 && (
                        <button 
                          onClick={() => setActionButtons([...actionButtons, { id: Date.now(), label: 'New Button', actionType: 'open_app', openType: 'deep_link', value: 'app://' }])}
                          className="w-full py-3 border-2 border-dashed border-gray-100 rounded-2xl text-xs font-bold text-gray-400 hover:text-blue-500 hover:border-blue-200 transition-all bg-gray-50/30"
                        >
                          + Add Action Button
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Deep Link & Payload Section */}
                  <div className="space-y-6">
                    <div className={cn("space-y-4 p-6 bg-blue-50/30 rounded-2xl border border-blue-100", notificationType === 'push' && "opacity-50 pointer-events-none grayscale")}>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-blue-600 flex items-center gap-2">
                        <MousePointer2 size={14} /> Deep Link Configuration
                      </h4>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Destination URL / Deep Link</label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-500/20" 
                          placeholder="app://screen/profile or https://example.com/promo"
                          disabled={notificationType === 'push'}
                        />
                        <p className="text-[10px] text-gray-400 italic">This URL will be opened when the user taps the notification.</p>
                      </div>
                    </div>

                    <div className={cn("space-y-4 p-6 bg-purple-50/30 rounded-2xl border border-purple-100", notificationType === 'push' && "opacity-50 pointer-events-none grayscale")}>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-purple-600 flex items-center gap-2">
                        <Code size={14} /> Custom Data Payload (JSON)
                      </h4>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Key-Value Pairs</label>
                        <textarea 
                          rows={4}
                          className="w-full px-4 py-3 text-xs font-mono border border-gray-200 rounded-lg bg-white outline-none focus:ring-2 focus:ring-purple-500/20" 
                          placeholder='{ "campaign_id": "summer_2024", "discount_code": "SAVE50" }'
                          disabled={notificationType === 'push'}
                        />
                        <p className="text-[10px] text-gray-400 italic">Additional data sent to the app for custom handling.</p>
                      </div>
                    </div>
                  </div>

                  <div className={cn("flex items-center gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100", notificationType === 'silent' && "opacity-50 pointer-events-none grayscale")}>
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shrink-0">
                      <RefreshCcw size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-blue-900">In-App Message Overlay</p>
                      <p className="text-xs text-blue-700">Display a rich HTML popup when the user opens the app from this notification.</p>
                    </div>
                    <button className="ml-auto px-4 py-1.5 bg-white border border-blue-200 rounded-lg text-xs font-bold text-blue-600" disabled={notificationType === 'silent'}>Configure</button>
                  </div>
                </div>
                )}
              </div>

              {/* Right Column: Live Preview */}
              <div className="lg:col-span-5 bg-gray-100 rounded-3xl p-8 flex flex-col items-center justify-start sticky top-0">
                <div className="flex items-center justify-between w-full mb-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Live Preview</p>
                  <div className="flex bg-white p-1 rounded-lg shadow-sm">
                    <button 
                      onClick={() => setPreviewDevice('ios')}
                      className={cn(
                        "px-3 py-1 text-[10px] font-bold transition-all rounded",
                        previewDevice === 'ios' ? "bg-gray-100 text-digitral-orange shadow-sm" : "text-gray-400 hover:text-gray-600"
                      )}
                    >
                      iOS
                    </button>
                    <button 
                      onClick={() => setPreviewDevice('android')}
                      className={cn(
                        "px-3 py-1 text-[10px] font-bold transition-all rounded",
                        previewDevice === 'android' ? "bg-gray-100 text-digitral-orange shadow-sm" : "text-gray-400 hover:text-gray-600"
                      )}
                    >
                      Android
                    </button>
                  </div>
                </div>

                {/* Device Frame */}
                <div className={cn(
                  "w-72 h-[560px] bg-black relative overflow-hidden shadow-2xl transition-all duration-500",
                  previewDevice === 'ios' ? "rounded-[48px] border-[8px] border-gray-800" : "rounded-3xl border-[10px] border-gray-900"
                )}>
                  {/* Notch / Camera Hole */}
                  {previewDevice === 'ios' ? (
                    <div className="absolute top-0 w-full h-8 bg-transparent flex justify-center pt-2 z-50">
                      <div className="w-24 h-5 bg-gray-800 rounded-full"></div>
                    </div>
                  ) : (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-gray-900 rounded-full z-50 border-2 border-gray-800"></div>
                  )}

                  {/* Wallpaper Background */}
                  <div className={cn(
                    "absolute inset-0 opacity-80 transition-all duration-500",
                    campaignChannel === 'whatsapp' ? "bg-[#E5DDD5]" : "bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500"
                  )}>
                    {campaignChannel === 'whatsapp' && (
                      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
                    )}
                  </div>

                {/* Notification Center / Chat View */}
                <div className={cn("relative mt-16 px-4 space-y-4", isRTL && "text-right")} dir={isRTL ? 'rtl' : 'ltr'}>
                  {campaignChannel === 'whatsapp' ? (
                    <div className="space-y-4">
                      {/* Whatsapp Header */}
                      <div className="bg-[#075E54] -mx-4 -mt-16 p-4 pt-10 flex items-center gap-3 text-white">
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600">
                          <User size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold">Business Account</p>
                          <p className="text-[10px] opacity-80">Online</p>
                        </div>
                      </div>

                      {/* Message Bubble */}
                      <div className="bg-white rounded-2xl p-3 shadow-sm relative max-w-[90%] mr-auto">
                        {whatsappImage && (
                          <div className="mb-2 -mx-1 -mt-1 overflow-hidden rounded-xl border border-gray-100">
                            <img src={whatsappImage} alt="Attachment" className="w-full h-auto max-h-48 object-cover" referrerPolicy="no-referrer" />
                          </div>
                        )}
                        <div className="text-[13px] text-gray-800 whitespace-pre-wrap">
                          {whatsappMessage || "Hi Sarah, your catering order is ready! ⚡"}
                        </div>
                        <div className="text-[10px] text-gray-400 text-right mt-1">
                          12:30 PM
                        </div>
                        {/* Tail */}
                        <div className="absolute top-0 -left-1.5 w-3 h-3 bg-white rotate-45 rounded-sm"></div>
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-2 max-w-[90%] mr-auto">
                        {whatsappActionButtons.map((btn) => (
                          <div key={btn.id} className="bg-white rounded-xl py-2.5 px-4 shadow-sm flex items-center justify-center gap-2 text-blue-500 text-[13px] font-medium border border-gray-100">
                            {btn.actionType === 'phone' && <Phone size={14} />}
                            {btn.actionType === 'link' && <Link size={14} />}
                            {btn.actionType === 'unsubscribe' && <UserMinus size={14} />}
                            {btn.label}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : notificationType === 'silent' ? (
                    <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col items-center justify-center text-center space-y-3">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
                        <Zap size={24} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">Silent Data Message</p>
                        <p className="text-[10px] text-gray-300">This message will be processed by the app in the background without showing a notification.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-4 shadow-xl border border-white/20">
                      <div className={cn("flex items-center gap-2 mb-2", isRTL && "flex-row-reverse")}>
                        <div className="w-5 h-5 bg-digitral-orange rounded-lg flex items-center justify-center">
                          <Zap size={12} className="text-white fill-current" />
                        </div>
                        <span className="text-[11px] font-bold text-gray-900 uppercase tracking-tight">Digitral ECM</span>
                        <span className={cn("text-[11px] text-gray-500", isRTL ? "mr-auto" : "ml-auto")}>now</span>
                      </div>
                      
                      <h4 className="text-[13px] font-bold text-gray-900 mb-1">
                        {isRTL ? 'مرحباً سارة، طلبك جاهز! ⚡' : 'Hi Sarah, your catering order is ready! ⚡'}
                      </h4>
                      <p className="text-[12px] text-gray-700 leading-snug mb-3">
                        {isRTL 
                          ? 'مرحباً سارة، طلبك من جو ديلي جاهز للاستلام! سيتم الاحتفاظ به لمدة 3 ساعات.'
                          : 'Hi Sarah, your catering order from Joe\'s Deli is ready for pickup! It will be held for 3 hours.'
                        }
                      </p>

                      {/* Rich Media Preview */}
                      <div className="w-full aspect-video bg-gray-200 rounded-xl mb-3 overflow-hidden border border-black/5">
                        <img src={carouselItems[0]?.image || "https://picsum.photos/seed/food/400/225"} alt="Order Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>

                      {/* Action Buttons Preview */}
                      <div className={cn("grid gap-2", actionButtons.length > 1 ? "grid-cols-2" : "grid-cols-1")}>
                        {actionButtons.map((btn) => (
                          <button key={btn.id} className="py-2.5 bg-white/50 hover:bg-white/80 rounded-xl text-[12px] font-bold text-blue-600 transition-colors truncate px-2">
                            {btn.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                    {/* Carousel Preview Hint */}
                    <div className="flex justify-center gap-1">
                      {carouselItems.map((_, i) => (
                        <div key={i} className={cn("w-1.5 h-1.5 rounded-full", i === 0 ? "bg-white" : "bg-white/30")}></div>
                      ))}
                    </div>
                  </div>

                  {/* Home Bar */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/50 rounded-full"></div>
                </div>


              </div>
            </div>
          </motion.div>
        )}

          {step === 4 && (
            <motion.div 
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 max-w-2xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-gray-900">Schedule</h4>
                  <div className="space-y-3">
                    <label className={cn(
                      "flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all",
                      scheduleMode === 'immediate' ? "border-blue-100 bg-blue-50" : "border-gray-100 hover:bg-gray-50"
                    )}>
                      <input 
                        type="radio" 
                        name="schedule" 
                        checked={scheduleMode === 'immediate'} 
                        onChange={() => setScheduleMode('immediate')}
                        className="text-blue-600" 
                      />
                      <div>
                        <p className="text-sm font-bold">Send Immediately</p>
                        <p className="text-xs text-gray-500">Campaign will start as soon as it's approved</p>
                      </div>
                    </label>
                    <label className={cn(
                      "flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all",
                      scheduleMode === 'later' ? "border-blue-100 bg-blue-50" : "border-gray-100 hover:bg-gray-50"
                    )}>
                      <input 
                        type="radio" 
                        name="schedule" 
                        checked={scheduleMode === 'later'} 
                        onChange={() => setScheduleMode('later')}
                        className="text-blue-600" 
                      />
                      <div>
                        <p className="text-sm font-bold">Schedule for later</p>
                        <p className="text-xs text-gray-500">Pick a specific date and time</p>
                      </div>
                    </label>
                  </div>

                  {scheduleMode === 'later' && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4 p-4 bg-gray-50 rounded-xl border border-gray-200 mt-4 overflow-hidden"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Start Date</label>
                          <input 
                            type="date" 
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">End Date</label>
                          <input 
                            type="date" 
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Start Time</label>
                          <input 
                            type="time" 
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">End Time</label>
                          <input 
                            type="time" 
                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm outline-none"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                          />
                        </div>
                      </div>

                      {campaignType === 'Recurring' && (
                        <div className="space-y-4 pt-4 border-t border-gray-200">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Repeating Schedule</label>
                            <div className="flex gap-2 p-1 bg-white border border-gray-200 rounded-lg">
                              {(['daily', 'weekly', 'monthly'] as const).map((type) => (
                                <button
                                  key={type}
                                  onClick={() => setRecurringType(type)}
                                  className={cn(
                                    "flex-1 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all",
                                    recurringType === type ? "bg-blue-600 text-white" : "text-gray-500 hover:bg-gray-50"
                                  )}
                                >
                                  {type}
                                </button>
                              ))}
                            </div>
                          </div>

                          {recurringType === 'weekly' && (
                            <div className="space-y-2">
                              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Select Days</label>
                              <div className="flex justify-between">
                                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                                  <button
                                    key={day}
                                    onClick={() => {
                                      if (selectedDays.includes(day)) {
                                        setSelectedDays(selectedDays.filter(d => d !== day));
                                      } else {
                                        setSelectedDays([...selectedDays, day]);
                                      }
                                    }}
                                    className={cn(
                                      "w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all",
                                      selectedDays.includes(day) ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-gray-200 text-gray-500"
                                    )}
                                  >
                                    {day[0]}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {recurringType === 'monthly' && (
                            <div className="space-y-2">
                              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Select Dates</label>
                              <div className="grid grid-cols-7 gap-1">
                                {Array.from({ length: 31 }, (_, i) => i + 1).map((date) => (
                                  <button
                                    key={date}
                                    onClick={() => {
                                      if (selectedDates.includes(date)) {
                                        setSelectedDates(selectedDates.filter(d => d !== date));
                                      } else {
                                        setSelectedDates([...selectedDates, date]);
                                      }
                                    }}
                                    className={cn(
                                      "w-6 h-6 rounded flex items-center justify-center text-[8px] font-bold border transition-all",
                                      selectedDates.includes(date) ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-gray-200 text-gray-500"
                                    )}
                                  >
                                    {date}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-gray-900">Optimization</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl">
                      <div className="flex items-center gap-3">
                        <Zap size={18} className="text-digitral-orange" />
                        <div>
                          <p className="text-sm font-bold">Intelligent Delivery</p>
                          <p className="text-xs text-gray-500">Send when users are most active</p>
                        </div>
                      </div>
                      <button className="w-10 h-5 bg-blue-600 rounded-full relative">
                        <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl">
                      <div className="flex items-center gap-3">
                        <Clock size={18} className="text-blue-500" />
                        <div>
                          <p className="text-sm font-bold">Timezone Sync</p>
                          <p className="text-xs text-gray-500">Deliver at local time for each user</p>
                        </div>
                      </div>
                      <button className="w-10 h-5 bg-gray-200 rounded-full relative">
                        <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <h4 className="font-bold text-sm mb-2">Frequency Capping</h4>
                <p className="text-xs text-gray-500 mb-4">This campaign will respect the global limit of 3 notifications per day.</p>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="bypass" className="rounded border-gray-300" />
                  <label htmlFor="bypass" className="text-xs font-bold text-gray-700">Bypass frequency capping for this campaign (Critical only)</label>
                </div>
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div 
              key="step5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 max-w-3xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ReviewCard label="Campaign Name" value={campaignName || 'Untitled Campaign'} />
                <ReviewCard label="Target Audience" value={audienceType === 'segment' ? (audienceFilters[0]?.parameter || 'Dynamic Segment') : audienceType === 'list' ? 'Static List' : audienceType === 'topic' ? 'Topic Subscription' : 'All Subscribers'} />
                <ReviewCard label="Channel" value={campaignChannel === 'whatsapp' ? 'Whatsapp' : 'Push Notification'} />
                <ReviewCard label="Schedule" value={scheduleMode === 'immediate' ? 'Send Immediately' : `${startDate} ${startTime}`} />
                <ReviewCard label="Status" value="Draft" />
                <ReviewCard label="Goal" value="Conversion (Purchase)" />
              </div>
              
              <div className="bg-green-50 border border-green-100 p-6 rounded-2xl flex items-start gap-4">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white shrink-0">
                  <Check size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-green-900">Ready to Launch</h4>
                  <p className="text-sm text-green-700 mt-1">
                    All checks passed. Your campaign is optimized for maximum delivery. 
                    Estimated reach: 124,500 users.
                  </p>
                </div>
              </div>


            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>

    <div className="p-4 md:px-8 border-t border-[#E4E3E0] bg-gray-50/50 flex items-center justify-between shrink-0">
        <button 
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step === 1}
          className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-900 disabled:opacity-30 transition-colors"
        >
          Back
        </button>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              onSave({
                id: Date.now().toString(),
                name: campaignName || 'Untitled Campaign',
                status: 'Draft',
                type: 'One-time',
                notificationType: campaignChannel === 'whatsapp' ? 'Hybrid' : 'Push',
                createdAt: new Date().toISOString(),
                audience: audienceType === 'segment' ? 'Dynamic Segment' : audienceType === 'list' ? 'Static List' : audienceType === 'topic' ? 'Topic Subscription' : 'All Subscribers',
                metrics: { sent: 0, delivered: 0, opened: 0, clicked: 0 }
              });
            }}
            className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
          >
            Save as Draft
          </button>
          <button 
            onClick={() => {
              if (step < totalSteps) {
                setStep(step + 1);
              } else {
                onSave({
                  id: Date.now().toString(),
                  name: campaignName || 'Untitled Campaign',
                  status: scheduleMode === 'immediate' ? 'Live' : 'Scheduled',
                  type: campaignType as any,
                  notificationType: campaignChannel === 'whatsapp' ? 'Hybrid' : 'Push',
                  createdAt: new Date().toISOString(),
                  scheduledAt: scheduleMode === 'later' ? `${startDate}T${startTime}:00Z` : undefined,
                  audience: audienceType === 'segment' ? 'Dynamic Segment' : audienceType === 'list' ? 'Static List' : audienceType === 'topic' ? 'Topic Subscription' : 'All Subscribers',
                  metrics: { sent: 0, delivered: 0, opened: 0, clicked: 0 }
                });
              }
            }}
            className="bg-digitral-orange hover:bg-digitral-orange/90 text-white px-8 py-2.5 rounded-xl font-bold shadow-lg shadow-digitral-orange/20 transition-all"
          >
            {step === totalSteps ? 'Launch Campaign' : 'Continue'}
          </button>
        </div>
      </div>
    </div>

      {isAssetSelectorOpen && (
        <AssetSelectorModal 
          onCancel={() => setIsAssetSelectorOpen(false)}
          onSelect={(url) => {
            if (assetTarget?.type === 'whatsapp') {
              setWhatsappImage(url);
            } else if (assetTarget?.type === 'carousel' && assetTarget.id) {
              setCarouselItems(prev => prev.map(item => item.id === assetTarget.id ? { ...item, image: url } : item));
            } else if (assetTarget?.type === 'rich') {
              setRichMediaUrl(url);
            }
            setIsAssetSelectorOpen(false);
            setAssetTarget(null);
          }}
        />
      )}
    </motion.div>
  );
}

function InAppCampaignsView({ isCreating, setIsCreating, segments, campaigns, onSave, onUpdate, onDelete }: { isCreating: boolean, setIsCreating: (v: boolean) => void, segments: ProfileSegment[], campaigns: Campaign[], onSave: (c: Campaign) => void, onUpdate: (c: Campaign) => void, onDelete: (id: string) => void, key?: string }) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  if (isCreating) {
    return <InAppCampaignCreator onCancel={() => setIsCreating(false)} segments={segments} onSave={onSave} />;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">In-app Campaigns</h1>
          <p className="text-gray-500 text-sm mt-1">Create engaging popups and banners within your app</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-digitral-orange hover:bg-digitral-orange/90 text-white px-6 py-3 rounded-2xl font-extrabold flex items-center gap-2 shadow-xl shadow-digitral-orange/20 transition-all hover:scale-105 active:scale-95"
        >
          <Plus size={20} />
          Create In-app Campaign
        </button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-[#E4E3E0]">
        <div className="flex-1 flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg">
          <Search size={16} className="text-gray-400" />
          <input type="text" placeholder="Filter by name..." className="bg-transparent text-sm focus:outline-none w-full" />
        </div>
        <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium">
          <Filter size={16} />
          Type
        </button>
        <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium">
          <Calendar size={16} />
          Date Range
        </button>
      </div>

      <CampaignTable 
        campaigns={campaigns} 
        onUpdate={onUpdate} 
        onDelete={onDelete} 
        type="in-app" 
      />
    </motion.div>
  );
}

function InAppCampaignCreator({ onCancel, segments, onSave }: { onCancel: () => void, segments: ProfileSegment[], onSave: (c: Campaign) => void }) {
  const [step, setStep] = useState(1);
  const [campaignName, setCampaignName] = useState('');
  const [campaignDescription, setCampaignDescription] = useState('');
  const [popupType, setPopupType] = useState<'modal' | 'fullscreen' | 'banner' | 'image'>('modal');
  const [title, setTitle] = useState('Welcome Back! 👋');
  const [message, setMessage] = useState('Check out our latest collections and get 20% off your next purchase.');
  const [isAssetSelectorOpen, setIsAssetSelectorOpen] = useState(false);
  
  // Button Section States
  const [buttons, setButtons] = useState([
    { id: '1', label: 'Shop Now', actionType: 'url', actionValue: 'https://example.com' },
    { id: '2', label: 'Maybe Later', actionType: 'dismiss', actionValue: '' }
  ]);
  const [buttonAppearance, setButtonAppearance] = useState({
    style: 'filled', // filled, ghost, text, custom
    bgColor: '#2563eb',
    textColor: '#ffffff',
    hoverColor: '#1d4ed8',
    size: 'medium', // small, medium, large
    alignment: 'center' // left, center, right
  });

  // Title and Message Style States
  const [titleStyle, setTitleStyle] = useState({
    fontFamily: 'Inter',
    fontSize: '18px',
    color: '#111827',
    fontWeight: 'bold',
    fontStyle: 'normal',
    textDecoration: 'none',
    backgroundColor: 'transparent',
    textAlign: 'center'
  });
  const [messageStyle, setMessageStyle] = useState({
    fontFamily: 'Inter',
    fontSize: '14px',
    color: '#4B5563',
    fontWeight: 'normal',
    fontStyle: 'normal',
    textDecoration: 'none',
    backgroundColor: 'transparent',
    textAlign: 'center'
  });

  // Popup Appearance States
  const [popupAppearance, setPopupAppearance] = useState({
    bgImage: '',
    bgColor: '#ffffff',
    borderStyle: 'none',
    borderColor: '#E5E7EB',
    shadow: 'medium', // none, small, medium, large
    padding: '24px'
  });

  // Media Config States
  const [mediaConfig, setMediaConfig] = useState({
    type: 'image', // icon, image
    url: 'https://picsum.photos/seed/shop/800/600',
    width: '100%',
    height: 'auto',
    style: 'rounded', // rounded, circle, square
    altText: 'Campaign Image'
  });

  const [triggerType, setTriggerType] = useState<'app_open' | 'screen_view' | 'event'>('app_open');
  const [triggerValue, setTriggerValue] = useState('');
  const [audienceType, setAudienceType] = useState<'segment' | 'list' | 'all'>('all');
  const [audienceFilters, setAudienceFilters] = useState([{ id: Date.now(), parameter: 'Age', operator: '=', value: '' }]);
  const [deviceFilters, setDeviceFilters] = useState([{ id: Date.now() + 1, parameter: 'Platform', operator: '=', value: '' }]);
  const [selectedSegment, setSelectedSegment] = useState('');
  const [campaignType, setCampaignType] = useState<'One-time' | 'Scheduled' | 'Recurring' | 'Trigger-based'>('One-time');
  const [scheduleMode, setScheduleMode] = useState<'immediate' | 'later'>('immediate');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('18:00');
  const [recurringType, setRecurringType] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [selectedDates, setSelectedDates] = useState<number[]>([]);
  const [previewDevice, setPreviewDevice] = useState<'ios' | 'android'>('ios');
  
  // Scheduling Step States
  const [displayFrequency, setDisplayFrequency] = useState<'every_time' | 'once_per_session' | 'once_per_day' | 'once_per_user' | 'specific_event'>('every_time');
  const [schedulingEventName, setSchedulingEventName] = useState('app_open');
  const [schedulingEventParam, setSchedulingEventParam] = useState('');
  const [includeTimeRange, setIncludeTimeRange] = useState(false);
  const [timezone, setTimezone] = useState('UTC');
  const [capMaxPerUserEnabled, setCapMaxPerUserEnabled] = useState(false);
  const [capMaxPerUser, setCapMaxPerUser] = useState(1);
  const [capMaxPerDayEnabled, setCapMaxPerDayEnabled] = useState(false);
  const [capMaxPerDay, setCapMaxPerDay] = useState(5);
  const [capWaitHoursEnabled, setCapWaitHoursEnabled] = useState(false);
  const [capWaitHours, setCapWaitHours] = useState(24);
  
  const totalSteps = 6;

  const renderMedia = () => {
    if (!mediaConfig.url) return null;
    
    const style = {
      width: mediaConfig.width,
      borderRadius: mediaConfig.style === 'circle' ? '9999px' : mediaConfig.style === 'rounded' ? '12px' : '0'
    };

    if (mediaConfig.type === 'icon') {
      return (
        <div className="flex justify-center py-4">
          <div style={style} className="flex items-center justify-center aspect-square bg-blue-50 text-blue-600">
            <Zap size={40} />
          </div>
        </div>
      );
    }

    return (
      <img 
        src={mediaConfig.url} 
        alt={mediaConfig.altText} 
        style={style}
        className="mx-auto object-cover"
        referrerPolicy="no-referrer"
      />
    );
  };

  const renderButtons = () => {
    const alignmentClass = buttonAppearance.alignment === 'center' ? 'justify-center' : buttonAppearance.alignment === 'right' ? 'justify-end' : 'justify-start';
    
    return (
      <div className={cn("flex flex-wrap gap-2 pt-4 w-full", alignmentClass)}>
        {buttons.map(btn => {
          const isFilled = buttonAppearance.style === 'filled';
          const isGhost = buttonAppearance.style === 'ghost';
          const isText = buttonAppearance.style === 'text';
          
          const btnStyle = {
            backgroundColor: isFilled ? buttonAppearance.bgColor : 'transparent',
            color: isFilled ? buttonAppearance.textColor : buttonAppearance.bgColor,
            borderColor: isGhost ? buttonAppearance.bgColor : 'transparent',
            borderWidth: isGhost ? '1px' : '0',
            padding: buttonAppearance.size === 'small' ? '6px 12px' : buttonAppearance.size === 'large' ? '12px 24px' : '8px 16px',
            fontSize: buttonAppearance.size === 'small' ? '10px' : buttonAppearance.size === 'large' ? '14px' : '12px',
          };

          return (
            <button 
              key={btn.id}
              style={btnStyle}
              className={cn(
                "rounded-xl font-bold transition-all shadow-sm",
                isText && "shadow-none hover:underline"
              )}
            >
              {btn.label}
            </button>
          );
        })}
      </div>
    );
  };

  const steps = [
    { id: 1, title: 'Basic Info', icon: <Megaphone size={18} /> },
    { id: 2, title: 'Trigger', icon: <MousePointerClick size={18} />, hidden: campaignType !== 'Trigger-based' },
    { id: 3, title: 'Audience', icon: <Users size={18} /> },
    { id: 4, title: 'Design', icon: <Layout size={18} /> },
    { id: 5, title: 'Scheduling', icon: <Clock size={18} /> },
    { id: 6, title: 'Review', icon: <ShieldCheck size={18} /> },
  ].filter(s => !s.hidden);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full h-full bg-[#F3F4F6] flex flex-col overflow-hidden"
    >
      {/* Wizard Header */}
      <div className="px-8 py-6 flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create In-app</h1>
          <div className="flex items-center gap-2 mt-1 text-xs font-medium">
            <span className="text-blue-600 cursor-pointer hover:underline">Home</span>
            <span className="text-gray-400">/</span>
            <span className="text-blue-600 cursor-pointer hover:underline">In-app Campaigns</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-400">Create New</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <button className="bg-white border border-gray-200 px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-8 shadow-sm hover:border-gray-300 transition-all">
              Create In-app Campaign
              <ChevronDown size={16} className="text-gray-400" />
            </button>
          </div>
          <button onClick={onCancel} className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all shadow-sm">
            <X size={20} className="text-gray-500" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 pb-12">
        <div className="max-w-6xl mx-auto bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden min-h-[600px] flex flex-col">
          {/* Step Progress Bar */}
          <div className="flex border-b border-gray-100">
            {steps.map((s, index) => (
              <div 
                key={s.id}
                className={cn(
                  "flex-1 py-4 px-6 flex items-center gap-3 border-b-2 transition-all",
                  step === s.id ? "border-blue-600 bg-blue-50/30" : "border-transparent text-gray-400"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold",
                  step === s.id ? "bg-blue-600 text-white" : 
                  step > s.id ? "bg-green-500 text-white" : "bg-gray-100 text-gray-400"
                )}>
                  {step > s.id ? <Check size={16} /> : index + 1}
                </div>
                <span className={cn("text-sm font-bold", step === s.id ? "text-gray-900" : "text-gray-400")}>
                  {s.title}
                </span>
              </div>
            ))}
          </div>

          <div className="flex-1 p-10">
            <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10 max-w-2xl mx-auto py-4"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Type size={16} className="text-digitral-blue" />
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Campaign Name</label>
                  </div>
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl text-lg font-bold focus:ring-4 focus:ring-digitral-blue/5 focus:border-digitral-blue outline-none transition-all shadow-sm" 
                    placeholder="e.g. Summer Sale Popup" 
                    value={campaignName}
                    onChange={(e) => setCampaignName(e.target.value)}
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Layers size={16} className="text-digitral-blue" />
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Campaign Type</label>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'One-time', label: 'One-time', icon: <Zap size={16} /> },
                      { id: 'Scheduled', label: 'Scheduled', icon: <Calendar size={16} /> },
                      { id: 'Recurring', label: 'Recurring', icon: <RefreshCcw size={16} /> },
                      { id: 'Trigger-based', label: 'Trigger-based', icon: <MousePointerClick size={16} /> },
                    ].map(type => (
                      <button
                        key={type.id}
                        onClick={() => setCampaignType(type.id as any)}
                        className={cn(
                          "flex items-center gap-3 p-4 border-2 rounded-2xl transition-all text-left",
                          campaignType === type.id 
                            ? "border-digitral-blue bg-digitral-blue/5 text-digitral-blue shadow-md" 
                            : "border-gray-100 hover:border-gray-200 hover:bg-gray-50 text-gray-500"
                        )}
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-xl flex items-center justify-center shrink-0",
                          campaignType === type.id ? "bg-digitral-blue text-white" : "bg-gray-100 text-gray-400"
                        )}>
                          {type.icon}
                        </div>
                        <span className="text-sm font-bold">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <AlignLeft size={16} className="text-digitral-blue" />
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Campaign Description (Optional)</label>
                  </div>
                  <textarea 
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl text-sm focus:ring-4 focus:ring-digitral-blue/5 focus:border-digitral-blue outline-none min-h-[120px] transition-all shadow-sm" 
                    placeholder="Internal notes about this campaign..."
                    value={campaignDescription}
                    onChange={(e) => setCampaignDescription(e.target.value)}
                  />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10 max-w-2xl mx-auto py-4"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <MousePointerClick size={16} className="text-digitral-blue" />
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Display Trigger</label>
                  </div>
                  <div className="space-y-4">
                    {[
                      { id: 'app_open', label: 'On App Open', desc: 'Show as soon as the user opens the app', icon: <Smartphone size={20} /> },
                      { id: 'screen_view', label: 'On Screen View', desc: 'Show when user navigates to a specific screen', icon: <Layout size={20} /> },
                      { id: 'event', label: 'On Custom Event', desc: 'Show when a specific analytics event is triggered', icon: <Zap size={20} /> },
                    ].map(trigger => (
                      <label key={trigger.id} className={cn(
                        "flex items-center gap-5 p-6 border-2 rounded-[2rem] cursor-pointer transition-all shadow-sm",
                        triggerType === trigger.id 
                          ? "border-digitral-blue bg-digitral-blue/5 shadow-md" 
                          : "border-gray-100 hover:border-gray-200 hover:bg-gray-50"
                      )}>
                        <div className={cn(
                          "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all",
                          triggerType === trigger.id ? "bg-digitral-blue text-white" : "bg-gray-100 text-gray-400"
                        )}>
                          {trigger.icon}
                        </div>
                        <div className="flex-1">
                          <p className="text-base font-bold text-gray-900">{trigger.label}</p>
                          <p className="text-sm text-gray-500">{trigger.desc}</p>
                        </div>
                        <div className={cn(
                          "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                          triggerType === trigger.id ? "border-digitral-blue bg-digitral-blue" : "border-gray-200"
                        )}>
                          {triggerType === trigger.id && <Check size={14} className="text-white" />}
                        </div>
                        <input 
                          type="radio" 
                          name="trigger" 
                          className="hidden" 
                          checked={triggerType === trigger.id}
                          onChange={() => setTriggerType(trigger.id as any)}
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {triggerType !== 'app_open' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 p-6 bg-gray-50 rounded-3xl border border-gray-100"
                  >
                    <div className="flex items-center gap-2">
                      <Hash size={16} className="text-digitral-blue" />
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-500">
                        {triggerType === 'screen_view' ? 'Screen Name' : 'Event Name'}
                      </label>
                    </div>
                    <input 
                      type="text" 
                      className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl text-sm font-bold outline-none focus:ring-4 focus:ring-digitral-blue/5 focus:border-digitral-blue transition-all shadow-sm" 
                      placeholder={triggerType === 'screen_view' ? "e.g. checkout_screen" : "e.g. add_to_cart"}
                      value={triggerValue}
                      onChange={(e) => setTriggerValue(e.target.value)}
                    />
                  </motion.div>
                )}
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8 max-w-4xl mx-auto py-4"
              >
                <div className="flex justify-center mb-10">
                  <div className="flex p-1.5 bg-gray-100 rounded-[2rem] shadow-inner">
                    {[
                      { id: 'segment', label: 'Dynamic Segment', icon: <Users size={16} /> },
                      { id: 'list', label: 'Static List', icon: <List size={16} /> },
                      { id: 'all', label: 'All Subscribers', icon: <Globe size={16} /> },
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setAudienceType(tab.id as any)}
                        className={cn(
                          "flex items-center gap-2 px-8 py-3 rounded-[1.5rem] text-sm font-bold transition-all",
                          audienceType === tab.id 
                            ? "bg-white text-digitral-blue shadow-lg" 
                            : "text-gray-500 hover:text-gray-700"
                        )}
                      >
                        {tab.icon}
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/50 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-digitral-blue/10 flex items-center justify-center text-digitral-blue">
                            <Filter size={20} />
                          </div>
                          <h3 className="text-lg font-bold text-gray-900">Audience Filters</h3>
                        </div>
                        <button 
                          onClick={() => setAudienceFilters([...audienceFilters, { id: Date.now(), parameter: 'Age', operator: '=', value: '' }])}
                          className="text-xs font-bold text-digitral-blue hover:underline"
                        >
                          + Add Filter
                        </button>
                      </div>
                      
                      {audienceType === 'segment' ? (
                        <div className="space-y-4">
                          <div className="space-y-3">
                            {audienceFilters.map((filter, index) => (
                              <div key={filter.id} className="flex items-center gap-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
                                <select 
                                  value={filter.parameter}
                                  onChange={(e) => {
                                    const newFilters = [...audienceFilters];
                                    newFilters[index].parameter = e.target.value;
                                    setAudienceFilters(newFilters);
                                  }}
                                  className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold outline-none flex-1"
                                >
                                  {Array.from(new Set(segments.filter(s => s.allowFilter === 'Y').map(s => s.segmentName))).map(group => (
                                    <optgroup key={group} label={group}>
                                      {segments.filter(s => s.segmentName === group && s.allowFilter === 'Y').map(s => (
                                        <option key={s.fieldName} value={s.fieldName}>{s.fieldName}</option>
                                      ))}
                                    </optgroup>
                                  ))}
                                </select>
                                <input 
                                  type="text"
                                  value={filter.value}
                                  onChange={(e) => {
                                    const newFilters = [...audienceFilters];
                                    newFilters[index].value = e.target.value;
                                    setAudienceFilters(newFilters);
                                  }}
                                  className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold outline-none flex-1"
                                  placeholder="Value..."
                                />
                                {audienceFilters.length > 1 && (
                                  <button 
                                    onClick={() => setAudienceFilters(audienceFilters.filter(f => f.id !== filter.id))}
                                    className="p-2 text-gray-400 hover:text-red-500"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : audienceType === 'list' ? (
                        <div className="space-y-4">
                          <div className="border-2 border-dashed border-gray-200 rounded-3xl p-10 flex flex-col items-center justify-center text-center space-y-3 hover:border-digitral-blue/30 transition-colors cursor-pointer group">
                            <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-digitral-blue/5 group-hover:text-digitral-blue transition-all">
                              <Upload size={24} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-gray-900">Upload CSV List</p>
                              <p className="text-xs text-gray-500">Max 50MB, .csv or .txt</p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="p-8 bg-digitral-blue/5 rounded-3xl border border-digitral-blue/10 text-center">
                          <Globe size={32} className="mx-auto text-digitral-blue mb-3 opacity-50" />
                          <p className="text-sm font-bold text-digitral-blue">Campaign will be shown to all active subscribers.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/50 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-digitral-orange/10 flex items-center justify-center text-digitral-orange">
                            <Smartphone size={20} />
                          </div>
                          <h3 className="text-lg font-bold text-gray-900">Device & App Targeting</h3>
                        </div>
                        <button 
                          onClick={() => setDeviceFilters([...deviceFilters, { id: Date.now(), parameter: 'Platform', operator: '=', value: '' }])}
                          className="text-xs font-bold text-digitral-orange hover:underline"
                        >
                          + Add Target
                        </button>
                      </div>
                      
                      <div className="space-y-3">
                        {deviceFilters.map((filter, index) => (
                          <div key={filter.id} className="flex items-center gap-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
                            <select 
                              value={filter.parameter}
                              onChange={(e) => {
                                const newFilters = [...deviceFilters];
                                newFilters[index].parameter = e.target.value;
                                setDeviceFilters(newFilters);
                              }}
                              className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold outline-none flex-1"
                            >
                              <option>Platform</option>
                              <option>App Version</option>
                              <option>Manufacturer</option>
                            </select>
                            <input 
                              type="text"
                              value={filter.value}
                              onChange={(e) => {
                                const newFilters = [...deviceFilters];
                                newFilters[index].value = e.target.value;
                                setDeviceFilters(newFilters);
                              }}
                              className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold outline-none flex-1"
                              placeholder="Value..."
                            />
                            {deviceFilters.length > 1 && (
                              <button 
                                onClick={() => setDeviceFilters(deviceFilters.filter(f => f.id !== filter.id))}
                                className="p-2 text-gray-400 hover:text-red-500"
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-[1400px] mx-auto py-4"
              >
                {/* Configuration Panel */}
                <div className="lg:col-span-7 space-y-8">
                  {/* Popup Type Selection */}
                  <div className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/50 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-digitral-blue/10 flex items-center justify-center text-digitral-blue">
                        <Layout size={20} />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">Popup Layout</h3>
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                      {[
                        { id: 'modal', label: 'Modal', icon: <Square size={20} /> },
                        { id: 'fullscreen', label: 'Full Screen', icon: <Maximize size={20} /> },
                        { id: 'banner', label: 'Banner', icon: <CreditCard size={20} /> },
                        { id: 'image', label: 'Image Only', icon: <Image size={20} /> },
                      ].map(type => (
                        <button
                          key={type.id}
                          onClick={() => setPopupType(type.id as any)}
                          className={cn(
                            "flex flex-col items-center gap-3 p-5 border-2 rounded-3xl transition-all",
                            popupType === type.id 
                              ? "border-digitral-blue bg-digitral-blue/5 text-digitral-blue shadow-md" 
                              : "border-gray-100 hover:border-gray-200 hover:bg-gray-50 text-gray-500"
                          )}
                        >
                          <div className={cn(
                            "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                            popupType === type.id ? "bg-digitral-blue text-white shadow-lg shadow-digitral-blue/20" : "bg-gray-100 text-gray-400"
                          )}>
                            {type.icon}
                          </div>
                          <span className="text-xs font-bold">{type.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Media & Content */}
                  <div className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/50 space-y-8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-digitral-orange/10 flex items-center justify-center text-digitral-orange">
                        <Palette size={20} />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">Media & Content</h3>
                    </div>

                    <div className="space-y-8">
                      {/* Media Section */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Media Asset</label>
                          <button className="text-xs font-bold text-digitral-blue hover:underline" onClick={() => setIsAssetSelectorOpen(true)}>Open Library</button>
                        </div>
                        <div className="flex gap-4">
                          <div className="w-24 h-24 rounded-3xl bg-gray-100 border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden group hover:border-digitral-blue/30 transition-all cursor-pointer">
                            {mediaConfig.url ? (
                              <img src={mediaConfig.url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              <Image size={24} className="text-gray-300 group-hover:text-digitral-blue transition-colors" />
                            )}
                          </div>
                          <div className="flex-1 space-y-3">
                            <input 
                              type="text" 
                              placeholder="Image or Icon URL" 
                              className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-bold outline-none focus:ring-4 focus:ring-digitral-blue/5 focus:border-digitral-blue transition-all"
                              value={mediaConfig.url}
                              onChange={(e) => setMediaConfig({ ...mediaConfig, url: e.target.value })}
                            />
                            <div className="flex gap-2">
                              <select 
                                className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold outline-none"
                                value={mediaConfig.width}
                                onChange={(e) => setMediaConfig({ ...mediaConfig, width: e.target.value })}
                              >
                                <option value="100%">Large (Full Width)</option>
                                <option value="50%">Medium</option>
                                <option value="40px">Small Icon</option>
                              </select>
                              <select 
                                className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold outline-none"
                                value={mediaConfig.style}
                                onChange={(e) => setMediaConfig({ ...mediaConfig, style: e.target.value as any })}
                              >
                                <option value="rounded">Rounded Corners</option>
                                <option value="circle">Circular</option>
                                <option value="square">Sharp Edges</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Text Content Section */}
                      {popupType !== 'image' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Title Text</label>
                              <div className="flex gap-1">
                                <button 
                                  onClick={() => setTitleStyle({ ...titleStyle, fontWeight: titleStyle.fontWeight === 'bold' ? 'normal' : 'bold' })}
                                  className={cn("w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center text-[10px] font-bold", titleStyle.fontWeight === 'bold' && "bg-digitral-blue text-white")}
                                >B</button>
                                <button 
                                  onClick={() => setTitleStyle({ ...titleStyle, fontStyle: titleStyle.fontStyle === 'italic' ? 'normal' : 'italic' })}
                                  className={cn("w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center text-[10px] italic", titleStyle.fontStyle === 'italic' && "bg-digitral-blue text-white")}
                                >I</button>
                              </div>
                            </div>
                            <input 
                              type="text" 
                              className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-bold outline-none focus:ring-4 focus:ring-digitral-blue/5 focus:border-digitral-blue transition-all"
                              value={title}
                              onChange={(e) => setTitle(e.target.value)}
                            />
                            <div className="flex items-center gap-3">
                              <input type="color" className="w-8 h-8 rounded-lg border-none p-0 bg-transparent cursor-pointer" value={titleStyle.color} onChange={(e) => setTitleStyle({...titleStyle, color: e.target.value})} />
                              <span className="text-[10px] font-bold text-gray-400 uppercase">{titleStyle.color}</span>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Message Body</label>
                            <textarea 
                              className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm outline-none focus:ring-4 focus:ring-digitral-blue/5 focus:border-digitral-blue transition-all min-h-[80px]"
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                            />
                            <div className="flex items-center gap-3">
                              <input type="color" className="w-8 h-8 rounded-lg border-none p-0 bg-transparent cursor-pointer" value={messageStyle.color} onChange={(e) => setMessageStyle({...messageStyle, color: e.target.value})} />
                              <span className="text-[10px] font-bold text-gray-400 uppercase">{messageStyle.color}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Buttons Configuration */}
                  <div className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/50 space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-digitral-blue/10 flex items-center justify-center text-digitral-blue">
                          <MousePointer2 size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">Action Buttons</h3>
                      </div>
                      <button 
                        onClick={() => setButtons([...buttons, { id: Date.now().toString(), label: 'New Button', actionType: 'dismiss', actionValue: '' }])}
                        className="px-4 py-2 bg-digitral-blue/5 text-digitral-blue rounded-xl text-xs font-bold hover:bg-digitral-blue/10 transition-colors"
                      >
                        + Add Button
                      </button>
                    </div>

                    <div className="space-y-4">
                      {buttons.map((btn, idx) => (
                        <div key={btn.id} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 space-y-6 relative group">
                          <button 
                            onClick={() => setButtons(buttons.filter(b => b.id !== btn.id))}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Button Label</label>
                              <input 
                                type="text" 
                                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-bold outline-none" 
                                value={btn.label}
                                onChange={(e) => {
                                  const newBtns = [...buttons];
                                  newBtns[idx].label = e.target.value;
                                  setButtons(newBtns);
                                }}
                              />
                            </div>
                            <div className="space-y-3">
                              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Action Type</label>
                              <select 
                                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-bold outline-none"
                                value={btn.actionType}
                                onChange={(e) => {
                                  const newBtns = [...buttons];
                                  newBtns[idx].actionType = e.target.value as any;
                                  setButtons(newBtns);
                                }}
                              >
                                <option value="dismiss">Close Popup</option>
                                <option value="url">Open URL</option>
                                <option value="deeplink">Deep Link</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Preview Panel */}
                <div className="lg:col-span-5">
                  <div className="sticky top-8 space-y-6">
                    <div className="flex items-center justify-between px-4">
                      <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Live Preview</h3>
                      <div className="flex gap-2">
                        <button className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-digitral-blue transition-colors shadow-sm">
                          <Smartphone size={16} />
                        </button>
                        <button className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-digitral-blue transition-colors shadow-sm">
                          <Tablet size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="relative aspect-[9/19] max-w-[320px] mx-auto bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden">
                      {/* Notch */}
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl z-20" />
                      
                      {/* App Content Mockup */}
                      <div className="absolute inset-0 bg-white p-6 space-y-6 opacity-40">
                        <div className="h-4 w-2/3 bg-gray-100 rounded-full" />
                        <div className="grid grid-cols-2 gap-3">
                          <div className="aspect-square bg-gray-50 rounded-2xl" />
                          <div className="aspect-square bg-gray-50 rounded-2xl" />
                        </div>
                        <div className="space-y-3">
                          <div className="h-3 w-full bg-gray-50 rounded-full" />
                          <div className="h-3 w-5/6 bg-gray-50 rounded-full" />
                          <div className="h-3 w-4/6 bg-gray-50 rounded-full" />
                        </div>
                      </div>

                      {/* Popup Overlay */}
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-6 z-30">
                        <motion.div 
                          layoutId="popup"
                          className={cn(
                            "bg-white shadow-2xl overflow-hidden relative",
                            popupType === 'modal' ? "rounded-[2rem] w-full max-w-[280px]" :
                            popupType === 'fullscreen' ? "absolute inset-0" :
                            popupType === 'banner' ? "absolute top-12 left-4 right-4 rounded-2xl" :
                            "rounded-[2rem] w-full max-w-[280px] p-0"
                          )}
                        >
                          <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-gray-500 hover:bg-black/10 transition-colors z-10">
                            <X size={14} />
                          </button>

                          {popupType !== 'image' && (
                            <div className="flex flex-col">
                              {mediaConfig.url && (
                                <div className="w-full aspect-video bg-gray-100 overflow-hidden">
                                  <img src={mediaConfig.url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                </div>
                              )}
                              <div className="p-6 space-y-3 text-center">
                                <h4 className="text-lg font-bold leading-tight" style={{ ...titleStyle }}>{title || 'Your Title Here'}</h4>
                                <p className="text-sm leading-relaxed" style={{ ...messageStyle }}>{message || 'Your message content will appear here. Make it catchy!'}</p>
                                <div className="pt-4 space-y-2">
                                  {buttons.map(btn => (
                                    <button 
                                      key={btn.id}
                                      className="w-full py-3 bg-digitral-blue text-white rounded-2xl text-sm font-bold shadow-lg shadow-digitral-blue/20"
                                      style={{ backgroundColor: buttonAppearance.bgColor, color: buttonAppearance.textColor }}
                                    >
                                      {btn.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          {popupType === 'image' && mediaConfig.url && (
                            <img src={mediaConfig.url} className="w-full h-auto block" referrerPolicy="no-referrer" />
                          )}
                        </motion.div>
                      </div>
                    </div>

                    {/* Pro Tip Box Removed */}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div 
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10 max-w-3xl mx-auto pb-12"
              >
                {/* When to Show */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                      <Zap size={18} />
                    </div>
                    <h3 className="text-lg font-bold">When to Show</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      { id: 'every_time', label: 'Every time condition met', desc: 'Show whenever the trigger occurs' },
                      { id: 'once_per_session', label: 'Once per session', desc: 'Limit to once per app session' },
                      { id: 'once_per_day', label: 'Once per day', desc: 'Limit to once every 24 hours' },
                      { id: 'once_per_user', label: 'Once per user (ever)', desc: 'Show only once to each user' },
                      { id: 'specific_event', label: 'On specific event', desc: 'Show when a custom event occurs' },
                    ].map(freq => (
                      <label key={freq.id} className={cn(
                        "flex items-start gap-3 p-4 border-2 rounded-2xl cursor-pointer transition-all",
                        displayFrequency === freq.id ? "border-blue-600 bg-blue-50" : "border-gray-100 hover:bg-gray-50"
                      )}>
                        <input 
                          type="radio" 
                          name="frequency" 
                          className="mt-1 text-blue-600 focus:ring-blue-500" 
                          checked={displayFrequency === freq.id}
                          onChange={() => setDisplayFrequency(freq.id as any)}
                        />
                        <div>
                          <p className="text-sm font-bold">{freq.label}</p>
                          <p className="text-[10px] text-gray-500">{freq.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>

                  {displayFrequency === 'specific_event' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 bg-gray-50 rounded-2xl border border-gray-100 space-y-4"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Event Name</label>
                          <select 
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                            value={schedulingEventName}
                            onChange={(e) => setSchedulingEventName(e.target.value)}
                          >
                            <option value="app_open">app_open</option>
                            <option value="purchase">purchase</option>
                            <option value="add_to_cart">add_to_cart</option>
                            <option value="screen_view">screen_view</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Event Parameter</label>
                          <input 
                            type="text" 
                            placeholder="e.g. category=electronics"
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                            value={schedulingEventParam}
                            onChange={(e) => setSchedulingEventParam(e.target.value)}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Timing */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600">
                      <Calendar size={18} />
                    </div>
                    <h3 className="text-lg font-bold">Timing</h3>
                  </div>
                  <div className="p-6 bg-white border-2 border-gray-100 rounded-3xl space-y-6 shadow-sm">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Start Date</label>
                        <input 
                          type="date" 
                          className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">End Date</label>
                        <input 
                          type="date" 
                          className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-gray-50">
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input 
                          type="checkbox" 
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          checked={includeTimeRange}
                          onChange={(e) => setIncludeTimeRange(e.target.checked)}
                        />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">Include specific time range</span>
                      </label>
                      
                      {includeTimeRange && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="flex items-center gap-4 pl-7"
                        >
                          <input 
                            type="time" 
                            className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                          />
                          <span className="text-gray-400">to</span>
                          <input 
                            type="time" 
                            className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                          />
                        </motion.div>
                      )}

                      <div className="flex items-center gap-3 pl-7">
                        <label className="flex items-center gap-3 cursor-pointer group">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            checked={true}
                            readOnly
                          />
                          <span className="text-sm font-medium text-gray-700">Timezone-aware</span>
                        </label>
                        <select 
                          className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none"
                          value={timezone}
                          onChange={(e) => setTimezone(e.target.value)}
                        >
                          <option value="UTC">UTC</option>
                          <option value="EST">EST (New York)</option>
                          <option value="PST">PST (Los Angeles)</option>
                          <option value="GMT">GMT (London)</option>
                          <option value="IST">IST (India)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Frequency Cap */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
                      <ShieldCheck size={18} />
                    </div>
                    <h3 className="text-lg font-bold">Frequency Cap</h3>
                  </div>
                  <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100 space-y-6">
                    <div className="flex items-center justify-between group">
                      <label className="flex items-center gap-4 cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="w-5 h-5 rounded-lg border-gray-300 text-emerald-600 focus:ring-emerald-500"
                          checked={capMaxPerUserEnabled}
                          onChange={(e) => setCapMaxPerUserEnabled(e.target.checked)}
                        />
                        <span className="text-sm font-bold text-gray-700">Show max times per user</span>
                      </label>
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          className="w-16 px-3 py-2 bg-white border border-gray-200 rounded-xl text-center text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500/20"
                          value={capMaxPerUser}
                          onChange={(e) => setCapMaxPerUser(parseInt(e.target.value) || 1)}
                          disabled={!capMaxPerUserEnabled}
                        />
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">Times</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between group">
                      <label className="flex items-center gap-4 cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="w-5 h-5 rounded-lg border-gray-300 text-emerald-600 focus:ring-emerald-500"
                          checked={capMaxPerDayEnabled}
                          onChange={(e) => setCapMaxPerDayEnabled(e.target.checked)}
                        />
                        <span className="text-sm font-bold text-gray-700">Show max times per day</span>
                      </label>
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          className="w-16 px-3 py-2 bg-white border border-gray-200 rounded-xl text-center text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500/20"
                          value={capMaxPerDay}
                          onChange={(e) => setCapMaxPerDay(parseInt(e.target.value) || 1)}
                          disabled={!capMaxPerDayEnabled}
                        />
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">Times</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between group pt-4 border-t border-gray-200/50">
                      <label className="flex items-center gap-4 cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="w-5 h-5 rounded-lg border-gray-300 text-emerald-600 focus:ring-emerald-500"
                          checked={capWaitHoursEnabled}
                          onChange={(e) => setCapWaitHoursEnabled(e.target.checked)}
                        />
                        <span className="text-sm font-bold text-gray-700">Wait before showing again</span>
                      </label>
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          className="w-16 px-3 py-2 bg-white border border-gray-200 rounded-xl text-center text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500/20"
                          value={capWaitHours}
                          onChange={(e) => setCapWaitHours(parseInt(e.target.value) || 1)}
                          disabled={!capWaitHoursEnabled}
                        />
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">Hours</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div 
                key="step6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-12 max-w-5xl mx-auto py-8"
              >
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-600 mx-auto border border-green-100 shadow-sm">
                    <Check size={40} />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Review & Launch</h2>
                  <p className="text-gray-500 max-w-lg mx-auto">
                    Double check your campaign settings before publishing. Once launched, it will be delivered to your target audience.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  <div className="lg:col-span-7 space-y-8">
                    <section className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm space-y-8">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-900">Campaign Details</h3>
                        <button onClick={() => setStep(1)} className="text-xs font-bold text-digitral-blue hover:underline">Edit</button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-8">
                        <ReviewCard label="Campaign Name" value={campaignName || 'Untitled Campaign'} icon={<Tag size={16} />} />
                        <ReviewCard label="Type" value={campaignType.toUpperCase()} icon={<Layout size={16} />} />
                        <ReviewCard label="Trigger" value={triggerType === 'app_open' ? 'App Open' : triggerType === 'screen_view' ? `Screen: ${triggerValue}` : `Event: ${triggerValue}`} icon={<Zap size={16} />} />
                        <ReviewCard label="Audience" value={audienceType.replace(/_/g, ' ').toUpperCase()} icon={<Users size={16} />} />
                      </div>

                      <div className="pt-8 border-t border-gray-50">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Scheduling</h4>
                        <div className="grid grid-cols-2 gap-8">
                          <ReviewCard label="Frequency" value={displayFrequency.replace(/_/g, ' ').toUpperCase()} />
                          <ReviewCard label="Duration" value={`${startDate || 'Immediate'} - ${endDate || 'No End'}`} />
                        </div>
                      </div>
                    </section>

                    <div className="bg-digitral-blue/5 border border-digitral-blue/10 p-8 rounded-[2rem] flex items-start gap-6">
                      <div className="w-12 h-12 bg-digitral-blue rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-digitral-blue/20">
                        <Info size={24} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-digitral-blue">Ready to go live?</h4>
                        <p className="text-sm text-digitral-blue/70 leading-relaxed">
                          Your campaign will start delivering immediately after you click "Launch Campaign". You can pause or edit it anytime from the dashboard.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-6">
                    <div className="bg-gray-900 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden aspect-[9/16]">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-800 rounded-b-3xl z-10" />
                      
                      <div className="absolute inset-0 bg-white flex items-center justify-center p-8 z-20">
                        <div className={cn(
                          "bg-white shadow-2xl overflow-hidden relative",
                          popupType === 'modal' ? "rounded-[2.5rem] w-full" :
                          popupType === 'fullscreen' ? "absolute inset-0" :
                          popupType === 'banner' ? "absolute top-12 left-4 right-4 rounded-2xl" :
                          "rounded-[2.5rem] w-full"
                        )}>
                          {popupType !== 'image' && (
                            <div className="flex flex-col">
                              {mediaConfig.url && (
                                <div className="w-full aspect-video bg-gray-100 overflow-hidden">
                                  <img src={mediaConfig.url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                </div>
                              )}
                              <div className="p-8 space-y-4 text-center">
                                <h4 className="text-xl font-bold leading-tight" style={{ ...titleStyle }}>{title || 'Your Title'}</h4>
                                <p className="text-sm text-gray-500 leading-relaxed" style={{ ...messageStyle }}>{message || 'Your message content will appear here.'}</p>
                                <div className="pt-6 space-y-3">
                                  {buttons.map(btn => (
                                    <button 
                                      key={btn.id}
                                      className="w-full py-4 bg-digitral-blue text-white rounded-2xl text-sm font-bold shadow-lg shadow-digitral-blue/20"
                                      style={{ backgroundColor: buttonAppearance.bgColor, color: buttonAppearance.textColor }}
                                    >
                                      {btn.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                          {popupType === 'image' && mediaConfig.url && (
                            <img src={mediaConfig.url} className="w-full h-auto block" referrerPolicy="no-referrer" />
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">Final Preview</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Live Preview */}
        {step !== 1 && step !== 6 && (
          <div className="hidden xl:flex bg-gray-50 border-l border-gray-100 p-12 flex-col items-center justify-start sticky top-0 w-[500px] shrink-0 overflow-y-auto z-50">
            <div className="w-full max-w-[320px] space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Live Preview</h3>
                  <p className="text-[10px] text-gray-400 font-medium">Real-time visualization of your campaign.</p>
                </div>
                <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100">
                  <button 
                    onClick={() => setPreviewDevice('ios')}
                    className={cn(
                      "px-4 py-1.5 text-[10px] font-bold transition-all rounded-lg flex items-center gap-2",
                      previewDevice === 'ios' ? "bg-digitral-blue text-white shadow-lg shadow-digitral-blue/20" : "text-gray-400 hover:text-gray-600"
                    )}
                  >
                    <Smartphone size={14} />
                    iOS
                  </button>
                  <button 
                    onClick={() => setPreviewDevice('android')}
                    className={cn(
                      "px-4 py-1.5 text-[10px] font-bold transition-all rounded-lg flex items-center gap-2",
                      previewDevice === 'android' ? "bg-digitral-blue text-white shadow-lg shadow-digitral-blue/20" : "text-gray-400 hover:text-gray-600"
                    )}
                  >
                    <Smartphone size={14} />
                    Android
                  </button>
                </div>
              </div>

              {/* Device Frame */}
              <div className={cn(
                "relative aspect-[9/19] w-full bg-gray-900 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] transition-all duration-700 mx-auto",
                previewDevice === 'ios' ? "rounded-[3.5rem] border-[10px] border-gray-800" : "rounded-[2.5rem] border-[12px] border-gray-900"
              )}>
                {/* Notch / Camera Hole */}
                {previewDevice === 'ios' ? (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-800 rounded-b-3xl z-50" />
                ) : (
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-gray-900 rounded-full z-50 border-2 border-gray-800" />
                )}

                {/* App Mock Background */}
                <div className="absolute inset-0 bg-white overflow-hidden">
                  <div className="p-8 pt-16 space-y-8 opacity-30">
                    <div className="h-6 w-2/3 bg-gray-100 rounded-full" />
                    <div className="grid grid-cols-2 gap-4">
                      <div className="aspect-square bg-gray-50 rounded-3xl" />
                      <div className="aspect-square bg-gray-50 rounded-3xl" />
                    </div>
                    <div className="space-y-4">
                      <div className="h-4 w-full bg-gray-50 rounded-full" />
                      <div className="h-4 w-5/6 bg-gray-50 rounded-full" />
                      <div className="h-4 w-4/6 bg-gray-50 rounded-full" />
                    </div>
                  </div>

                  {/* In-app Popup Overlay */}
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-6 z-60">
                    <motion.div 
                      layoutId="preview-popup"
                      className={cn(
                        "bg-white shadow-2xl overflow-hidden relative",
                        popupType === 'modal' ? "rounded-[2.5rem] w-full" :
                        popupType === 'fullscreen' ? "absolute inset-0" :
                        popupType === 'banner' ? "absolute top-12 left-4 right-4 rounded-2xl" :
                        "rounded-[2.5rem] w-full p-0"
                      )}
                    >
                      <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-gray-500 z-10">
                        <X size={14} />
                      </button>

                      {popupType !== 'image' && (
                        <div className="flex flex-col">
                          {mediaConfig.url && (
                            <div className="w-full aspect-video bg-gray-100 overflow-hidden">
                              <img src={mediaConfig.url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                          )}
                          <div className="p-6 space-y-3 text-center">
                            <h4 className="text-lg font-bold leading-tight" style={{ ...titleStyle }}>{title || 'Your Title'}</h4>
                            <p className="text-xs text-gray-500 leading-relaxed" style={{ ...messageStyle }}>{message || 'Your message content will appear here.'}</p>
                            <div className="pt-4 space-y-2">
                              {buttons.map(btn => (
                                <button 
                                  key={btn.id}
                                  className="w-full py-3 bg-digitral-blue text-white rounded-2xl text-xs font-bold shadow-lg shadow-digitral-blue/20"
                                  style={{ backgroundColor: buttonAppearance.bgColor, color: buttonAppearance.textColor }}
                                >
                                  {btn.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {popupType === 'image' && mediaConfig.url && (
                        <img src={mediaConfig.url} className="w-full h-auto block" referrerPolicy="no-referrer" />
                      )}
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Pro Tip Box Removed */}
            </div>
          </div>
        )}
      </div>
    </div>

    {/* Footer */}
    <div className="p-4 md:px-8 border-t border-[#E4E3E0] bg-gray-50/50 flex items-center justify-between shrink-0">
        <button 
          onClick={() => {
            let prevStep = step - 1;
            if (step === 3 && campaignType !== 'Trigger-based') {
              prevStep = 1;
            }
            setStep(Math.max(1, prevStep));
          }}
          disabled={step === 1}
          className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-900 disabled:opacity-30 transition-colors"
        >
          Back
        </button>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              onSave({
                id: Date.now().toString(),
                name: campaignName || 'Untitled In-App',
                status: 'Draft',
                type: campaignType as any,
                notificationType: 'In-App',
                popupType: popupType === 'fullscreen' ? 'Full Screen' : popupType.charAt(0).toUpperCase() + popupType.slice(1) as any,
                createdAt: new Date().toISOString(),
                audience: audienceType === 'all' ? 'All Users' : audienceType === 'segment' ? `${audienceFilters.length} Filters` : 'Static List',
                displayFrequency,
                schedulingEventName: displayFrequency === 'specific_event' ? schedulingEventName : undefined,
                schedulingEventParam: displayFrequency === 'specific_event' ? schedulingEventParam : undefined,
                startDate,
                endDate,
                startTime: includeTimeRange ? startTime : undefined,
                endTime: includeTimeRange ? endTime : undefined,
                timezone,
                capMaxPerUser: capMaxPerUserEnabled ? capMaxPerUser : undefined,
                capMaxPerDay: capMaxPerDayEnabled ? capMaxPerDay : undefined,
                capWaitHours: capWaitHoursEnabled ? capWaitHours : undefined,
                buttons,
                buttonAppearance,
                titleStyle,
                messageStyle,
                popupAppearance,
                mediaConfig,
                metrics: { views: 0, clicks: 0, dismissals: 0 }
              });
            }}
            className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
          >
            Save as Draft
          </button>
          <button 
            onClick={() => {
              if (step < totalSteps) {
                let nextStep = step + 1;
                if (step === 1 && campaignType !== 'Trigger-based') {
                  nextStep = 3;
                }
                setStep(nextStep);
              } else {
                onSave({
                  id: Date.now().toString(),
                  name: campaignName || 'Untitled In-App',
                  status: scheduleMode === 'immediate' ? 'Live' : 'Scheduled',
                  type: campaignType as any,
                  notificationType: 'In-App',
                  popupType: popupType === 'fullscreen' ? 'Full Screen' : popupType.charAt(0).toUpperCase() + popupType.slice(1) as any,
                  createdAt: new Date().toISOString(),
                  scheduledAt: scheduleMode === 'later' ? `${startDate}T${startTime}:00Z` : undefined,
                  audience: audienceType === 'all' ? 'All Users' : audienceType === 'segment' ? `${audienceFilters.length} Filters` : 'Static List',
                  displayFrequency,
                  schedulingEventName: displayFrequency === 'specific_event' ? schedulingEventName : undefined,
                  schedulingEventParam: displayFrequency === 'specific_event' ? schedulingEventParam : undefined,
                  startDate,
                  endDate,
                  startTime: includeTimeRange ? startTime : undefined,
                  endTime: includeTimeRange ? endTime : undefined,
                  timezone,
                  capMaxPerUser: capMaxPerUserEnabled ? capMaxPerUser : undefined,
                  capMaxPerDay: capMaxPerDayEnabled ? capMaxPerDay : undefined,
                  capWaitHours: capWaitHoursEnabled ? capWaitHours : undefined,
                  buttons,
                  buttonAppearance,
                  titleStyle,
                  messageStyle,
                  popupAppearance,
                  mediaConfig,
                  metrics: { views: 0, clicks: 0, dismissals: 0 }
                });
              }
            }}
            className="bg-digitral-orange hover:bg-digitral-orange/90 text-white px-8 py-3.5 rounded-xl font-extrabold text-sm transition-all shadow-lg shadow-digitral-orange/20"
          >
            {step === totalSteps ? 'Launch Campaign' : 'Continue'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function SegmentsView() {
  const [isBuilding, setIsBuilding] = useState(false);

  if (isBuilding) {
    return <SegmentBuilder onCancel={() => setIsBuilding(false)} />;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Audience Segments</h2>
          <p className="text-gray-500 text-sm">Create and manage dynamic user groups</p>
        </div>
        <button 
          onClick={() => setIsBuilding(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all"
        >
          <Plus size={20} />
          New Segment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SegmentCard name="Power Users" type="Dynamic" count="12,450" lastUpdated="2h ago" />
        <SegmentCard name="Churn Risk" type="Dynamic" count="3,120" lastUpdated="1d ago" />
        <SegmentCard name="New Signups (7d)" type="Dynamic" count="850" lastUpdated="30m ago" />
        <SegmentCard name="Beta Testers" type="Static" count="120" lastUpdated="1w ago" />
        <SegmentCard name="iOS Users" type="Dynamic" count="45,000" lastUpdated="4h ago" />
        <div 
          onClick={() => setIsBuilding(true)}
          className="border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-8 gap-4 hover:bg-gray-50 transition-colors cursor-pointer group"
        >
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
            <Plus className="text-gray-400" />
          </div>
          <p className="font-bold text-gray-500">Create New Segment</p>
        </div>
      </div>
    </motion.div>
  );
}

function SegmentBuilder({ onCancel }: { onCancel: () => void }) {
  const [rules, setRules] = useState([
    { id: 1, attribute: 'Last Active', operator: 'is less than', value: '7 days ago' }
  ]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-6xl mx-auto bg-white rounded-3xl border border-[#E4E3E0] shadow-2xl overflow-hidden flex flex-col h-full max-h-[85vh]"
    >
      <div className="p-6 border-b border-[#E4E3E0] flex items-center justify-between bg-gray-50/50">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <ChevronRight className="rotate-180" size={20} />
          </button>
          <div>
            <h2 className="text-xl font-bold">Dynamic Segment Builder</h2>
            <p className="text-xs text-gray-500">Define rules to target specific user behaviors</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right mr-4">
            <div className="text-lg font-bold font-mono">42,850</div>
            <div className="text-[10px] text-gray-400 uppercase font-bold">Estimated Audience</div>
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all">
            Save Segment
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Rule Canvas */}
        <div className="flex-1 overflow-y-auto p-10 bg-gray-50/30">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Segment Name</label>
              <input type="text" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-lg font-bold focus:ring-2 focus:ring-blue-500/20 outline-none" placeholder="e.g. High Value Churn Risk" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Rules Configuration</label>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-gray-500">
                  <span>Match</span>
                  <select className="bg-white border border-gray-200 rounded px-1 py-0.5">
                    <option>ALL</option>
                    <option>ANY</option>
                  </select>
                  <span>of the following</span>
                </div>
              </div>

              <div className="space-y-3">
                {rules.map((rule, i) => (
                  <motion.div 
                    key={rule.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-2xl shadow-sm group"
                  >
                    <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-mono text-xs font-bold">
                      {i + 1}
                    </div>
                    <select className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium">
                      <option>{rule.attribute}</option>
                      <option>Total Spend</option>
                      <option>Device Type</option>
                      <option>App Version</option>
                    </select>
                    <select className="w-40 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium">
                      <option>{rule.operator}</option>
                      <option>is greater than</option>
                      <option>is exactly</option>
                      <option>contains</option>
                    </select>
                    <input 
                      type="text" 
                      className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm" 
                      defaultValue={rule.value} 
                    />
                    <button 
                      onClick={() => setRules(rules.filter(r => r.id !== rule.id))}
                      className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                    >
                      <Plus className="rotate-45" size={18} />
                    </button>
                  </motion.div>
                ))}
              </div>

              <button 
                onClick={() => setRules([...rules, { id: Date.now(), attribute: 'Attribute', operator: 'Operator', value: 'Value' }])}
                className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 hover:text-blue-500 hover:border-blue-200 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 font-bold text-sm"
              >
                <Plus size={18} />
                Add Condition
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Preview */}
        <div className="w-80 border-l border-[#E4E3E0] bg-white p-8 space-y-8">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Audience Breakdown</h4>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">iOS Users</span>
                <span className="font-bold">65%</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[65%]"></div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Android Users</span>
                <span className="font-bold">35%</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-digitral-orange w-[35%]"></div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Top Regions</h4>
            <div className="space-y-3">
              <RegionItem name="United States" count="15.2k" />
              <RegionItem name="United Kingdom" count="8.4k" />
              <RegionItem name="Germany" count="5.1k" />
              <RegionItem name="India" count="4.2k" />
            </div>
          </div>

          <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
            <div className="flex items-center gap-2 mb-2 text-blue-600">
              <Zap size={14} className="fill-current" />
              <span className="text-[10px] font-bold uppercase tracking-widest">AI Prediction</span>
            </div>
            <p className="text-xs text-blue-800 leading-relaxed">
              This segment is predicted to have a <strong>22% higher</strong> conversion rate for discount-based campaigns.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const ReportsInbox: React.FC<{ reports: RequestedReport[] }> = ({ reports }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-white rounded-2xl border border-[#E4E3E0] shadow-sm overflow-hidden"
    >
      <div className="p-6 border-b border-[#E4E3E0]">
        <h3 className="font-bold text-lg">Reports Inbox</h3>
        <p className="text-xs text-gray-500">Track and download your requested reports</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-[11px] uppercase tracking-wider text-gray-500 font-mono">
              <th className="px-6 py-3 font-medium">Report Name</th>
              <th className="px-6 py-3 font-medium">Requested At</th>
              <th className="px-6 py-3 font-medium">Filters</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {reports.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-500 italic">
                  No reports requested yet.
                </td>
              </tr>
            ) : (
              reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-sm">{report.name}</div>
                    <div className="text-[10px] text-gray-400 font-mono">ID: {report.id}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(report.requestedAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-gray-500 max-w-xs truncate" title={report.filters}>
                      {report.filters}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight",
                      report.status === 'Ready' ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700 animate-pulse"
                    )}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {report.status === 'Ready' ? (
                      <a 
                        href={report.downloadUrl} 
                        className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-bold"
                      >
                        <Download size={14} />
                        Download
                      </a>
                    ) : (
                      <span className="text-gray-400 text-sm italic">Processing...</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

const AnalyticsView: React.FC<{ requestedReports: RequestedReport[], requestReport: (name: string, filters: string) => void, campaigns: Campaign[], key?: string }> = ({ requestedReports, requestReport, campaigns }) => {
  const [activeReport, setActiveReport] = useState<ReportType>('summary');
  const [selectedCampaign, setSelectedCampaign] = useState('All Campaigns');
  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [selectedChannel, setSelectedChannel] = useState('All Channels');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [selectedActionType, setSelectedActionType] = useState('All Actions');
  const [selectedSegment, setSelectedSegment] = useState('All Segments');
  const [selectedPlatform, setSelectedPlatform] = useState('All Platforms');
  const [selectedFailureType, setSelectedFailureType] = useState('All Failures');

  const reports = [
    { id: 'summary', label: 'Summary', icon: BarChart3 },
    { id: 'funnel', label: 'Funnel', icon: Activity },
    { id: 'actions', label: 'Actions', icon: Target },
    { id: 'segments', label: 'Segments', icon: Layers },
    { id: 'timeline', label: 'Timeline', icon: Clock },
    { id: 'platform', label: 'Platform', icon: SmartphoneIcon },
    { id: 'channel', label: 'Channel Deep Dive', icon: MessageSquare },
    { id: 'failures', label: 'Failures', icon: AlertCircle },
    { id: 'inbox', label: 'Reports Inbox', icon: Inbox },
  ] as const;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8"
    >
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Campaign Reports</h1>
        <p className="text-gray-500 text-sm mt-1">Detailed performance analysis for your campaigns</p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <select 
              value={selectedCampaign}
              onChange={(e) => setSelectedCampaign(e.target.value)}
              className="pl-10 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold appearance-none focus:ring-2 focus:ring-blue-500/20 outline-none cursor-pointer min-w-[180px]"
            >
              <option value="All Campaigns">All Campaigns</option>
              {campaigns.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
          </div>
          <div className="relative">
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="pl-10 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold appearance-none focus:ring-2 focus:ring-blue-500/20 outline-none cursor-pointer min-w-[150px]"
            >
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
              <option>Custom Range</option>
            </select>
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
          </div>
          <div className="relative">
            <select 
              value={selectedChannel}
              onChange={(e) => setSelectedChannel(e.target.value)}
              className="pl-10 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold appearance-none focus:ring-2 focus:ring-blue-500/20 outline-none cursor-pointer min-w-[140px]"
            >
              <option>All Channels</option>
              <option>In-App</option>
              <option>WhatsApp</option>
              <option>Popup</option>
            </select>
            <MessageSquare className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
          </div>
          <div className="relative">
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="pl-10 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold appearance-none focus:ring-2 focus:ring-blue-500/20 outline-none cursor-pointer min-w-[140px]"
            >
              <option>All Status</option>
              <option>Active</option>
              <option>Completed</option>
            </select>
            <Activity className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
          </div>

          {activeReport === 'actions' && (
            <div className="relative">
              <select 
                value={selectedActionType}
                onChange={(e) => setSelectedActionType(e.target.value)}
                className="pl-10 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold appearance-none focus:ring-2 focus:ring-blue-500/20 outline-none cursor-pointer min-w-[140px]"
              >
                <option>All Actions</option>
                <option>CTA 1</option>
                <option>CTA 2</option>
                <option>Dismiss</option>
                <option>Custom Action</option>
              </select>
              <Target className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          )}

          {activeReport === 'segments' && (
            <div className="relative">
              <select 
                value={selectedSegment}
                onChange={(e) => setSelectedSegment(e.target.value)}
                className="pl-10 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold appearance-none focus:ring-2 focus:ring-blue-500/20 outline-none cursor-pointer min-w-[140px]"
              >
                <option>All Segments</option>
                <option>Power Users</option>
                <option>Churn Risk</option>
                <option>New Signups</option>
              </select>
              <Layers className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          )}

          {activeReport === 'platform' && (
            <div className="relative">
              <select 
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                className="pl-10 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold appearance-none focus:ring-2 focus:ring-blue-500/20 outline-none cursor-pointer min-w-[140px]"
              >
                <option>All Platforms</option>
                <option>Android</option>
                <option>iOS</option>
                <option>Web</option>
              </select>
              <SmartphoneIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          )}

          {activeReport === 'failures' && (
            <div className="relative">
              <select 
                value={selectedFailureType}
                onChange={(e) => setSelectedFailureType(e.target.value)}
                className="pl-10 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold appearance-none focus:ring-2 focus:ring-blue-500/20 outline-none cursor-pointer min-w-[140px]"
              >
                <option>All Failures</option>
                <option>Invalid Token</option>
                <option>User Opt-out</option>
                <option>Delivery Failure</option>
                <option>Template Error</option>
              </select>
              <AlertCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          )}

          <button 
            onClick={() => {
              const filterDesc = `Campaign: ${selectedCampaign}, Range: ${dateRange}, Channel: ${selectedChannel}, Status: ${selectedStatus}`;
              requestReport(`${activeReport.charAt(0).toUpperCase() + activeReport.slice(1)} Report`, filterDesc);
              setActiveReport('inbox');
            }}
            className="flex items-center gap-2 px-4 py-2 bg-digitral-orange text-white rounded-xl text-sm font-bold hover:bg-digitral-orange/90 transition-all shadow-lg shadow-digitral-orange/20 ml-auto md:ml-0"
          >
            <Download size={18} />
            Request Download
          </button>
        </div>
      </div>

      {/* Report Navigation */}
      <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-2xl w-fit overflow-x-auto no-scrollbar">
        {reports.map((report) => (
          <button
            key={report.id}
            onClick={() => setActiveReport(report.id as ReportType)}
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all",
              activeReport === report.id 
                ? "bg-white text-digitral-blue shadow-sm" 
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"
            )}
          >
            <report.icon size={16} />
            {report.label}
          </button>
        ))}
      </div>

      {/* Report Content */}
      <div className="min-h-[500px]">
        <AnimatePresence mode="wait">
          {activeReport === 'summary' && (
            <SummaryReport 
              key="summary" 
              campaign={selectedCampaign} 
              dateRange={dateRange}
              channel={selectedChannel}
              status={selectedStatus}
            />
          )}
          {activeReport === 'funnel' && (
            <FunnelReport 
              key="funnel" 
              campaign={selectedCampaign} 
              dateRange={dateRange}
              channel={selectedChannel}
            />
          )}
          {activeReport === 'actions' && (
            <ActionsReport 
              key="actions" 
              campaign={selectedCampaign} 
              dateRange={dateRange}
              channel={selectedChannel}
              actionType={selectedActionType}
            />
          )}
          {activeReport === 'segments' && (
            <SegmentsReport 
              key="segments" 
              campaign={selectedCampaign} 
              dateRange={dateRange}
              channel={selectedChannel}
              segment={selectedSegment}
            />
          )}
          {activeReport === 'timeline' && (
            <TimelineReport 
              key="timeline" 
              campaign={selectedCampaign} 
              dateRange={dateRange}
              channel={selectedChannel}
            />
          )}
          {activeReport === 'platform' && (
            <PlatformReport 
              key="platform" 
              campaign={selectedCampaign} 
              dateRange={dateRange}
              channel={selectedChannel}
              platform={selectedPlatform}
            />
          )}
          {activeReport === 'channel' && (
            <ChannelReport 
              key="channel" 
              campaign={selectedCampaign} 
              dateRange={dateRange}
            />
          )}
          {activeReport === 'failures' && (
            <FailuresReport 
              key="failures" 
              campaign={selectedCampaign} 
              dateRange={dateRange}
              channel={selectedChannel}
              failureType={selectedFailureType}
            />
          )}
          {activeReport === 'inbox' && (
            <ReportsInbox key="inbox" reports={requestedReports} />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function RegionItem({ name, count }: { name: string, count: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-gray-500">{name}</span>
      <span className="font-bold">{count}</span>
    </div>
  );
}

function AnalyticsStatCard({ label, value, trend }: { label: string, value: string, trend: string }) {
  const isPositive = trend.startsWith('+');
  return (
    <div className="bg-white p-6 rounded-3xl border border-[#E4E3E0] shadow-sm space-y-2">
      <div className="text-xs font-bold uppercase tracking-widest text-gray-400">{label}</div>
      <div className="flex items-end justify-between">
        <div className="text-2xl font-bold font-mono">{value}</div>
        <div className={cn(
          "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg",
          isPositive ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
        )}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trend}
        </div>
      </div>
    </div>
  );
}

function SummaryReport({ campaign, key, dateRange, channel, status }: { campaign: string, key?: string, dateRange: string, channel: string, status: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <AnalyticsStatCard label="Targeted Users" value="0" trend="0%" />
        <AnalyticsStatCard label="Messages Sent" value="0" trend="0%" />
        <AnalyticsStatCard label="Delivered" value="0" trend="0%" />
        <AnalyticsStatCard label="Converted" value="0" trend="0%" />
      </div>

      <div className="bg-white rounded-3xl border border-[#E4E3E0] overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[#E4E3E0] flex items-center justify-between">
          <h3 className="font-bold">Performance Overview</h3>
          <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span>CTR: 0%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Conv. Rate: 0%</span>
            </div>
          </div>
        </div>
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100">
                <th className="pb-4">Campaign Name</th>
                <th className="pb-4">Channel</th>
                <th className="pb-4 text-right">Targeted</th>
                <th className="pb-4 text-right">Sent</th>
                <th className="pb-4 text-right">Delivered</th>
                <th className="pb-4 text-right">Viewed</th>
                <th className="pb-4 text-right">Clicked</th>
                <th className="pb-4 text-right">Converted</th>
                <th className="pb-4 text-right">CTR</th>
                <th className="pb-4 text-right">Conv. Rate</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-gray-50 group hover:bg-gray-50/50 transition-colors">
                <td className="py-4 font-bold">{campaign}</td>
                <td className="py-4">
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-bold uppercase">-</span>
                </td>
                <td className="py-4 text-right font-mono">0</td>
                <td className="py-4 text-right font-mono">0</td>
                <td className="py-4 text-right font-mono">0</td>
                <td className="py-4 text-right font-mono">0</td>
                <td className="py-4 text-right font-mono">0</td>
                <td className="py-4 text-right font-mono">0</td>
                <td className="py-4 text-right font-bold text-blue-600">0%</td>
                <td className="py-4 text-right font-bold text-green-600">0%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function FunnelReport({ campaign, key, dateRange, channel }: { campaign: string, key?: string, dateRange: string, channel: string }) {
  const funnelData = [
    { stage: 'Targeted', count: 0, percentage: 0, dropoff: 0 },
    { stage: 'Sent', count: 0, percentage: 0, dropoff: 0 },
    { stage: 'Delivered', count: 0, percentage: 0, dropoff: 0 },
    { stage: 'Viewed', count: 0, percentage: 0, dropoff: 0 },
    { stage: 'Clicked', count: 0, percentage: 0, dropoff: 0 },
    { stage: 'Converted', count: 0, percentage: 0, dropoff: 0 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="bg-white p-8 rounded-3xl border border-[#E4E3E0] shadow-sm">
        <h3 className="font-bold mb-8">Campaign Conversion Funnel - {campaign}</h3>
        <div className="space-y-4 mb-12">
          {funnelData.map((step, i) => (
            <div key={step.stage} className="relative">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-500">
                    {i + 1}
                  </div>
                  <span className="font-bold text-gray-700">{step.stage}</span>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <div className="text-sm font-bold font-mono">{step.count.toLocaleString()}</div>
                    <div className="text-[10px] text-gray-400 uppercase font-bold">Users</div>
                  </div>
                  {i > 0 && (
                    <div className="text-right w-24">
                      <div className="text-sm font-bold text-blue-600">{step.percentage}%</div>
                      <div className="text-[10px] text-gray-400 uppercase font-bold">From Prev</div>
                    </div>
                  )}
                  {i > 0 && (
                    <div className="text-right w-24">
                      <div className="text-sm font-bold text-red-500">{step.dropoff}%</div>
                      <div className="text-[10px] text-gray-400 uppercase font-bold">Drop-off</div>
                    </div>
                  )}
                </div>
              </div>
              <div className="h-3 bg-gray-50 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(step.count / funnelData[0].count) * 100}%` }}
                  className={cn(
                    "h-full rounded-full transition-all",
                    i === 0 ? "bg-gray-300" : i === 1 ? "bg-digitral-blue/30" : i === 2 ? "bg-digitral-blue/40" : i === 3 ? "bg-digitral-orange/40" : i === 4 ? "bg-green-400" : "bg-purple-500"
                  )}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100">
                <th className="pb-4">Stage</th>
                <th className="pb-4 text-right">User Count</th>
                <th className="pb-4 text-right">Conv. % from Previous</th>
                <th className="pb-4 text-right">Drop-off %</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {funnelData.map((step, i) => (
                <tr key={step.stage} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 font-bold">{step.stage}</td>
                  <td className="py-4 text-right font-mono">{step.count.toLocaleString()}</td>
                  <td className="py-4 text-right font-bold text-blue-600">{i === 0 ? '-' : `${step.percentage}%`}</td>
                  <td className="py-4 text-right font-bold text-red-500">{i === 0 ? '-' : `${step.dropoff}%`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function ActionsReport({ campaign, key, dateRange, channel, actionType }: { campaign: string, key?: string, dateRange: string, channel: string, actionType: string }) {
  const actions = [
    { type: 'CTA 1', events: 0, unique: 0, conv: '0%' },
    { type: 'CTA 2', events: 0, unique: 0, conv: '0%' },
    { type: 'Dismiss', events: 0, unique: 0, conv: '0%' },
    { type: 'Custom Action', events: 0, unique: 0, conv: '0%' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="bg-white rounded-3xl border border-[#E4E3E0] overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[#E4E3E0]">
          <h3 className="font-bold">Action-Level Performance - {campaign}</h3>
        </div>
        <div className="p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100">
                <th className="pb-4">Campaign Name</th>
                <th className="pb-4">Action Type</th>
                <th className="pb-4 text-right">Total Events</th>
                <th className="pb-4 text-right">Unique Users</th>
                <th className="pb-4 text-right">Action Conversion Rate</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {actions.map((action) => (
                <tr key={action.type} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 font-bold text-gray-400">{campaign}</td>
                  <td className="py-4 font-bold">{action.type}</td>
                  <td className="py-4 text-right font-mono">{action.events.toLocaleString()}</td>
                  <td className="py-4 text-right font-mono">{action.unique.toLocaleString()}</td>
                  <td className="py-4 text-right font-bold text-blue-600">{action.conv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function SegmentsReport({ campaign, key, dateRange, channel, segment }: { campaign: string, key?: string, dateRange: string, channel: string, segment: string }) {
  const segments = [
    { name: 'Segment A', targeted: 0, delivered: 0, clicked: 0, converted: 0, ctr: '0%', conv: '0%' },
    { name: 'Segment B', targeted: 0, delivered: 0, clicked: 0, converted: 0, ctr: '0%', conv: '0%' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="bg-white rounded-3xl border border-[#E4E3E0] overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[#E4E3E0]">
          <h3 className="font-bold">Segment Performance - {campaign}</h3>
        </div>
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100">
                <th className="pb-4">Campaign Name</th>
                <th className="pb-4">Segment Name</th>
                <th className="pb-4 text-right">Targeted</th>
                <th className="pb-4 text-right">Delivered</th>
                <th className="pb-4 text-right">Clicked</th>
                <th className="pb-4 text-right">Converted</th>
                <th className="pb-4 text-right">CTR</th>
                <th className="pb-4 text-right">Conv. Rate</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {segments.map((segment) => (
                <tr key={segment.name} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 font-bold text-gray-400">{campaign}</td>
                  <td className="py-4 font-bold">{segment.name}</td>
                  <td className="py-4 text-right font-mono">{segment.targeted.toLocaleString()}</td>
                  <td className="py-4 text-right font-mono">{segment.delivered.toLocaleString()}</td>
                  <td className="py-4 text-right font-mono">{segment.clicked.toLocaleString()}</td>
                  <td className="py-4 text-right font-mono">{segment.converted.toLocaleString()}</td>
                  <td className="py-4 text-right font-bold text-blue-600">{segment.ctr}</td>
                  <td className="py-4 text-right font-bold text-green-600">{segment.conv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function TimelineReport({ campaign, key, dateRange, channel }: { campaign: string, key?: string, dateRange: string, channel: string }) {
  const timelineData = [
    { time: '00:00', sent: 0, delivered: 0, clicked: 0, converted: 0 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="bg-white p-6 rounded-3xl border border-[#E4E3E0] shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-bold">Time-Based Performance - {campaign}</h3>
          <select className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs font-bold outline-none">
            <option>Hourly</option>
            <option>Daily</option>
          </select>
        </div>
        <div className="h-80 w-full mb-12">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={timelineData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="sent" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="clicked" fill="#F97316" radius={[4, 4, 0, 0]} />
              <Bar dataKey="converted" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100">
                <th className="pb-4">Campaign Name</th>
                <th className="pb-4">Date/Hour</th>
                <th className="pb-4 text-right">Sent</th>
                <th className="pb-4 text-right">Delivered</th>
                <th className="pb-4 text-right">Clicked</th>
                <th className="pb-4 text-right">Converted</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {timelineData.map((data) => (
                <tr key={data.time} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 font-bold text-gray-400">{campaign}</td>
                  <td className="py-4 font-bold">{data.time}</td>
                  <td className="py-4 text-right font-mono">{data.sent.toLocaleString()}</td>
                  <td className="py-4 text-right font-mono">{data.delivered.toLocaleString()}</td>
                  <td className="py-4 text-right font-mono">{data.clicked.toLocaleString()}</td>
                  <td className="py-4 text-right font-mono">{data.converted.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function PlatformReport({ campaign, key, dateRange, channel, platform }: { campaign: string, key?: string, dateRange: string, channel: string, platform: string }) {
  const platforms = [
    { name: 'Android', delivered: 0, viewed: 0, clicked: 0, converted: 0, ctr: '0%' },
    { name: 'iOS', delivered: 0, viewed: 0, clicked: 0, converted: 0, ctr: '0%' },
    { name: 'Web', delivered: 0, viewed: 0, clicked: 0, converted: 0, ctr: '0%' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-[#E4E3E0] overflow-hidden shadow-sm">
          <div className="p-6 border-b border-[#E4E3E0]">
            <h3 className="font-bold">Platform / Device Breakdown - {campaign}</h3>
          </div>
          <div className="p-6">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100">
                  <th className="pb-4">Campaign Name</th>
                  <th className="pb-4">Platform</th>
                  <th className="pb-4 text-right">Targeted</th>
                  <th className="pb-4 text-right">Delivered</th>
                  <th className="pb-4 text-right">Viewed</th>
                  <th className="pb-4 text-right">Clicked</th>
                  <th className="pb-4 text-right">Converted</th>
                  <th className="pb-4 text-right">CTR</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {platforms.map((p) => (
                  <tr key={p.name} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 font-bold text-gray-400">{campaign}</td>
                    <td className="py-4 flex items-center gap-2">
                      {p.name === 'Android' ? <SmartphoneIcon size={14} className="text-green-500" /> : p.name === 'iOS' ? <SmartphoneIcon size={14} className="text-gray-400" /> : <Globe size={14} className="text-blue-500" />}
                      <span className="font-bold">{p.name}</span>
                    </td>
                    <td className="py-4 text-right font-mono">{(p.delivered * 1.05).toLocaleString()}</td>
                    <td className="py-4 text-right font-mono">{p.delivered.toLocaleString()}</td>
                    <td className="py-4 text-right font-mono">{p.viewed.toLocaleString()}</td>
                    <td className="py-4 text-right font-mono">{p.clicked.toLocaleString()}</td>
                    <td className="py-4 text-right font-mono">{p.converted.toLocaleString()}</td>
                    <td className="py-4 text-right font-bold text-blue-600">{p.ctr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-[#E4E3E0] shadow-sm flex flex-col items-center justify-center">
          <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Delivery Share</h4>
          <div className="w-48 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Android', value: 0, fill: '#10B981' },
                    { name: 'iOS', value: 0, fill: '#94A3B8' },
                    { name: 'Web', value: 0, fill: '#3B82F6' },
                  ]}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell key="cell-0" fill="#10B981" />
                  <Cell key="cell-1" fill="#94A3B8" />
                  <Cell key="cell-2" fill="#3B82F6" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 space-y-2 w-full">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-gray-500">Android</span>
              </div>
              <span className="font-bold">0%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                <span className="text-gray-500">iOS</span>
              </div>
              <span className="font-bold">0%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-gray-500">Web</span>
              </div>
              <span className="font-bold">0%</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ChannelReport({ campaign, key, dateRange }: { campaign: string, key?: string, dateRange: string }) {
  const isWhatsApp = campaign.includes('WhatsApp') || campaign === 'Summer Sale 2024';

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      {isWhatsApp ? (
        <div className="bg-white rounded-3xl border border-[#E4E3E0] overflow-hidden shadow-sm">
          <div className="p-6 border-b border-[#E4E3E0] flex items-center justify-between">
            <h3 className="font-bold">WhatsApp Deep Dive - {campaign}</h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-bold uppercase">Template:</span>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">summer_promo_v2</span>
            </div>
          </div>
          <div className="p-6">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100">
                  <th className="pb-4">Campaign Name</th>
                  <th className="pb-4 text-right">Sent</th>
                  <th className="pb-4 text-right">Delivered</th>
                  <th className="pb-4 text-right">Read</th>
                  <th className="pb-4 text-right">Replied</th>
                  <th className="pb-4 text-right">Failed</th>
                  <th className="pb-4 text-right">Read Rate</th>
                  <th className="pb-4 text-right">Reply Rate</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 font-bold">{campaign}</td>
                  <td className="py-4 text-right font-mono">0</td>
                  <td className="py-4 text-right font-mono">0</td>
                  <td className="py-4 text-right font-mono">0</td>
                  <td className="py-4 text-right font-mono">0</td>
                  <td className="py-4 text-right font-mono text-red-500">0</td>
                  <td className="py-4 text-right font-bold text-blue-600">0%</td>
                  <td className="py-4 text-right font-bold text-green-600">0%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#E4E3E0] overflow-hidden shadow-sm">
          <div className="p-6 border-b border-[#E4E3E0] flex items-center justify-between">
            <h3 className="font-bold">In-App / Popup Deep Dive - {campaign}</h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-bold uppercase">Trigger:</span>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">On App Open</span>
            </div>
          </div>
          <div className="p-6">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100">
                  <th className="pb-4">Campaign Name</th>
                  <th className="pb-4 text-right">Impressions</th>
                  <th className="pb-4 text-right">Clicks</th>
                  <th className="pb-4 text-right">Dismissals</th>
                  <th className="pb-4 text-right">Ignored</th>
                  <th className="pb-4 text-right">CTR</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 font-bold">{campaign}</td>
                  <td className="py-4 text-right font-mono">0</td>
                  <td className="py-4 text-right font-mono">0</td>
                  <td className="py-4 text-right font-mono">0</td>
                  <td className="py-4 text-right font-mono">0</td>
                  <td className="py-4 text-right font-bold text-blue-600">0%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function FailuresReport({ campaign, key, dateRange, channel, failureType }: { campaign: string, key?: string, dateRange: string, channel: string, failureType: string }) {
  const failures = [
    { type: 'Failure Type A', count: 0, percentage: '0%' },
    { type: 'Failure Type B', count: 0, percentage: '0%' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="bg-white rounded-3xl border border-[#E4E3E0] overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[#E4E3E0]">
          <h3 className="font-bold">Failure Analysis - {campaign}</h3>
        </div>
        <div className="p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100">
                <th className="pb-4">Campaign Name</th>
                <th className="pb-4">Failure Type</th>
                <th className="pb-4 text-right">Count</th>
                <th className="pb-4 text-right">% of Total Failures</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {failures.map((f) => (
                <tr key={f.type} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 font-bold text-gray-400">{campaign}</td>
                  <td className="py-4 font-bold text-red-600">{f.type}</td>
                  <td className="py-4 text-right font-mono">{f.count.toLocaleString()}</td>
                  <td className="py-4 text-right font-bold text-gray-500">{f.percentage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function SettingsView({ segments, setSegments, popupSettings, setPopupSettings, key }: { segments: ProfileSegment[], setSegments: React.Dispatch<React.SetStateAction<ProfileSegment[]>>, popupSettings: PopupSettings, setPopupSettings: React.Dispatch<React.SetStateAction<PopupSettings>>, key?: string }) {
  const [activeSubTab, setActiveSubTab] = useState<'general' | 'assets' | 'segments' | 'firebase' | 'whatsapp' | 'popup'>('general');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-6xl space-y-8"
    >
      <div className="flex flex-col space-y-6">
        <div className="mb-4">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Platform Settings</h1>
          <p className="text-gray-500 text-sm mt-1">Configure global rules, compliance, and manage assets</p>
        </div>

        {/* Submenu Tabs */}
        <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-2xl w-fit">
          <button 
            onClick={() => setActiveSubTab('general')}
            className={cn(
              "px-6 py-2.5 text-sm font-bold transition-all rounded-xl",
              activeSubTab === 'general' ? "bg-white text-digitral-blue shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"
            )}
          >
            General Settings
          </button>
          <button 
            onClick={() => setActiveSubTab('assets')}
            className={cn(
              "px-6 py-2.5 text-sm font-bold transition-all rounded-xl",
              activeSubTab === 'assets' ? "bg-white text-digitral-blue shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"
            )}
          >
            Assets Library
          </button>
          <button 
            onClick={() => setActiveSubTab('segments')}
            className={cn(
              "px-6 py-2.5 text-sm font-bold transition-all rounded-xl",
              activeSubTab === 'segments' ? "bg-white text-digitral-blue shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"
            )}
          >
            Segments
          </button>
          <button 
            onClick={() => setActiveSubTab('firebase')}
            className={cn(
              "px-6 py-2.5 text-sm font-bold transition-all rounded-xl",
              activeSubTab === 'firebase' ? "bg-white text-digitral-blue shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"
            )}
          >
            Firebase
          </button>
          <button 
            onClick={() => setActiveSubTab('whatsapp')}
            className={cn(
              "px-6 py-2.5 text-sm font-bold transition-all rounded-xl",
              activeSubTab === 'whatsapp' ? "bg-white text-digitral-blue shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"
            )}
          >
            WhatsApp
          </button>
          <button 
            onClick={() => setActiveSubTab('popup')}
            className={cn(
              "px-6 py-2.5 text-sm font-bold transition-all rounded-xl",
              activeSubTab === 'popup' ? "bg-white text-digitral-blue shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"
            )}
          >
            Popup Settings
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeSubTab === 'general' && (
            <motion.div 
              key="general"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <section className="bg-white p-8 rounded-2xl border border-[#E4E3E0] shadow-sm space-y-6">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <RefreshCcw className="text-digitral-orange" size={20} />
                  <h3 className="font-bold">Frequency & Fatigue Management</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Max Notifications per User</label>
                    <div className="flex items-center gap-3">
                      <input type="number" defaultValue={3} className="w-20 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg" />
                      <span className="text-sm text-gray-500">per day</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Quiet Hours (DND)</label>
                    <div className="flex items-center gap-3">
                      <input type="time" defaultValue="22:00" className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg" />
                      <span className="text-sm text-gray-500">to</span>
                      <input type="time" defaultValue="08:00" className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-digitral-orange/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Zap className="text-digitral-orange" size={18} />
                    <div className="text-sm">
                      <p className="font-bold text-digitral-blue">Smart Throttling</p>
                      <p className="text-digitral-orange text-xs">Automatically stagger large campaigns to prevent gateway overload</p>
                    </div>
                  </div>
                  <button className="w-12 h-6 bg-digitral-orange rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </button>
                </div>
              </section>

              <section className="bg-white p-8 rounded-2xl border border-[#E4E3E0] shadow-sm space-y-6">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <ShieldCheck className="text-blue-500" size={20} />
                  <h3 className="font-bold">Compliance & Preferences</h3>
                </div>
                <div className="space-y-4">
                  <ToggleItem label="Enforce Opt-in Check" desc="Verify user consent before sending any marketing campaign" active />
                  <ToggleItem label="Global Unsubscribe Link" desc="Automatically append unsubscribe link to all rich notifications" active />
                  <ToggleItem label="PII Masking in Analytics" desc="Hide sensitive user data in delivery reports and dashboards" active />
                </div>
              </section>

              <section className="bg-white p-8 rounded-2xl border border-[#E4E3E0] shadow-sm space-y-6">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <Users className="text-purple-500" size={20} />
                  <h3 className="font-bold">Team & Access Control</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                        <img src="https://picsum.photos/seed/admin/100/100" alt="Admin" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Sarah Jenkins</p>
                        <p className="text-xs text-gray-500">Administrator</p>
                      </div>
                    </div>
                    <button className="text-xs font-bold text-gray-400 hover:text-gray-900 uppercase tracking-widest">Manage</button>
                  </div>
                  <button className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 hover:text-blue-500 hover:border-blue-200 transition-all font-bold text-sm">
                    Invite Team Member
                  </button>
                </div>
              </section>
            </motion.div>
          )}
          {activeSubTab === 'assets' && (
            <motion.div 
              key="assets"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <AssetsManager />
            </motion.div>
          )}
          {activeSubTab === 'segments' && (
            <motion.div 
              key="segments"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <CustomProfileSegments segments={segments} setSegments={setSegments} />
            </motion.div>
          )}
          {activeSubTab === 'firebase' && (
            <motion.div 
              key="firebase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <FirebaseIntegration />
            </motion.div>
          )}
          {activeSubTab === 'whatsapp' && (
            <motion.div 
              key="whatsapp"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <WhatsappIntegration />
            </motion.div>
          )}
          {activeSubTab === 'popup' && (
            <motion.div 
              key="popup"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <PopupSettingsView settings={popupSettings} setSettings={setPopupSettings} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function WhatsappIntegration() {
  const [apiKey, setApiKey] = useState('');
  const [senderIds, setSenderIds] = useState<string[]>(['']);

  const addSenderId = () => setSenderIds([...senderIds, '']);
  const removeSenderId = (index: number) => {
    const newIds = senderIds.filter((_, i) => i !== index);
    setSenderIds(newIds.length ? newIds : ['']);
  };
  const updateSenderId = (index: number, value: string) => {
    const newIds = [...senderIds];
    newIds[index] = value;
    setSenderIds(newIds);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="bg-white p-8 rounded-3xl border border-[#E4E3E0] shadow-sm space-y-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
            <MessageSquare size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold">WhatsApp Integration</h3>
            <p className="text-gray-500 text-sm">Configure your WhatsApp Business API credentials</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">WhatsApp API Key</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <Key size={18} />
              </div>
              <input 
                type="password" 
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your WhatsApp API Key"
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all font-mono text-sm"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sender IDs</label>
              <button 
                onClick={addSenderId}
                className="text-xs font-bold text-green-600 hover:text-green-700 flex items-center gap-1"
              >
                <Plus size={14} /> Add ID
              </button>
            </div>
            <div className="space-y-3">
              {senderIds.map((id, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <Hash size={16} />
                    </div>
                    <input 
                      type="text" 
                      value={id}
                      onChange={(e) => updateSenderId(index, e.target.value)}
                      placeholder="e.g. 105678901234567"
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all font-mono text-sm"
                    />
                  </div>
                  <button 
                    onClick={() => removeSenderId(index)}
                    className="p-3 text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <Plus size={20} className="rotate-45" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <button className="w-full py-4 bg-green-600 text-white rounded-2xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-200">
              Save WhatsApp Configuration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PopupSettingsView({ settings, setSettings }: { settings: PopupSettings, setSettings: React.Dispatch<React.SetStateAction<PopupSettings>> }) {
  const updateSetting = (key: keyof PopupSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const updatePadding = (side: keyof PopupSettings['padding'], value: number) => {
    setSettings(prev => ({
      ...prev,
      padding: { ...prev.padding, [side]: value }
    }));
  };

  const updateShadowOffset = (axis: keyof PopupSettings['shadowOffset'], value: number) => {
    setSettings(prev => ({
      ...prev,
      shadowOffset: { ...prev.shadowOffset, [axis]: value }
    }));
  };

  return (
    <div className="space-y-8 max-w-4xl pb-20">
      {/* Animation Section */}
      <section className="bg-white p-8 rounded-3xl border border-[#E4E3E0] shadow-sm space-y-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
            <Zap size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold">Animation & Appearance</h3>
            <p className="text-gray-500 text-sm">Configure how popups enter and exit the screen</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Entry Animation */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-gray-900 border-l-4 border-blue-500 pl-3">Entry Animation</h4>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Animation Type</label>
                <select 
                  value={settings.entryAnimation}
                  onChange={(e) => updateSetting('entryAnimation', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none"
                >
                  <option value="none">None</option>
                  <option value="fade">Fade</option>
                  <option value="slide_up">Slide Up</option>
                  <option value="slide_down">Slide Down</option>
                  <option value="slide_left">Slide Left</option>
                  <option value="slide_right">Slide Right</option>
                  <option value="scale">Scale</option>
                  <option value="bounce">Bounce</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Duration (ms)</label>
                  <input 
                    type="number" 
                    value={settings.entryDuration}
                    onChange={(e) => updateSetting('entryDuration', parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Curve</label>
                  <select 
                    value={settings.entryCurve}
                    onChange={(e) => updateSetting('entryCurve', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none"
                  >
                    <option value="ease-in">Ease-in</option>
                    <option value="ease-out">Ease-out</option>
                    <option value="linear">Linear</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Exit Animation */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-gray-900 border-l-4 border-red-500 pl-3">Exit Animation</h4>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Animation Type</label>
                <select 
                  value={settings.exitAnimation}
                  onChange={(e) => updateSetting('exitAnimation', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-red-500/20 outline-none"
                >
                  <option value="none">None</option>
                  <option value="fade">Fade</option>
                  <option value="slide_up">Slide Up</option>
                  <option value="slide_down">Slide Down</option>
                  <option value="slide_left">Slide Left</option>
                  <option value="slide_right">Slide Right</option>
                  <option value="scale">Scale</option>
                  <option value="bounce">Bounce</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Duration (ms)</label>
                <input 
                  type="number" 
                  value={settings.exitDuration}
                  onChange={(e) => updateSetting('exitDuration', parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-red-500/20 outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Background Overlay Section */}
      <section className="bg-white p-8 rounded-3xl border border-[#E4E3E0] shadow-sm space-y-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-gray-100 text-gray-600 rounded-2xl flex items-center justify-center">
            <Layers size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold">Background Overlay</h3>
            <p className="text-gray-500 text-sm">Configure the scrim behind the popup</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  settings.showOverlay ? "bg-blue-100 text-blue-600" : "bg-gray-200 text-gray-400"
                )}>
                  <Box size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">Show Overlay</p>
                  <p className="text-xs text-gray-500">Dim background when popup is active</p>
                </div>
              </div>
              <button 
                onClick={() => updateSetting('showOverlay', !settings.showOverlay)}
                className={cn(
                  "w-12 h-6 rounded-full relative transition-all",
                  settings.showOverlay ? "bg-blue-600" : "bg-gray-300"
                )}
              >
                <div className={cn(
                  "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                  settings.showOverlay ? "right-1" : "left-1"
                )} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  settings.clickToClose ? "bg-purple-100 text-purple-600" : "bg-gray-200 text-gray-400"
                )}>
                  <MousePointerClick size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">Click to Close</p>
                  <p className="text-xs text-gray-500">Dismiss popup when clicking overlay</p>
                </div>
              </div>
              <button 
                onClick={() => updateSetting('clickToClose', !settings.clickToClose)}
                className={cn(
                  "w-12 h-6 rounded-full relative transition-all",
                  settings.clickToClose ? "bg-purple-600" : "bg-gray-300"
                )}
              >
                <div className={cn(
                  "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                  settings.clickToClose ? "right-1" : "left-1"
                )} />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Overlay Color</label>
              <div className="flex items-center gap-3">
                <input 
                  type="color" 
                  value={settings.overlayColor}
                  onChange={(e) => updateSetting('overlayColor', e.target.value)}
                  className="w-12 h-12 rounded-lg cursor-pointer border-none bg-transparent"
                />
                <input 
                  type="text" 
                  value={settings.overlayColor}
                  onChange={(e) => updateSetting('overlayColor', e.target.value)}
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-mono text-sm"
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Opacity</label>
                <span className="text-xs font-bold text-blue-600">{settings.overlayOpacity}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={settings.overlayOpacity}
                onChange={(e) => updateSetting('overlayOpacity', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Position & Size Section */}
      <section className="bg-white p-8 rounded-3xl border border-[#E4E3E0] shadow-sm space-y-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center">
            <Move size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold">Position & Size</h3>
            <p className="text-gray-500 text-sm">Control placement and dimensions on screen</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Alignment</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Horizontal</label>
                  <select 
                    value={settings.horizontalPosition}
                    onChange={(e) => updateSetting('horizontalPosition', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                  >
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Vertical</label>
                  <select 
                    value={settings.verticalPosition}
                    onChange={(e) => updateSetting('verticalPosition', e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                  >
                    <option value="top">Top</option>
                    <option value="center">Center</option>
                    <option value="bottom">Bottom</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Aspect Ratio</h4>
              <div className="flex gap-2">
                <button 
                  onClick={() => updateSetting('aspectRatio', 'keep')}
                  className={cn(
                    "flex-1 py-3 px-4 rounded-xl text-sm font-bold border transition-all",
                    settings.aspectRatio === 'keep' ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100" : "bg-white text-gray-500 border-gray-100 hover:border-gray-200"
                  )}
                >
                  Keep Proportions
                </button>
                <button 
                  onClick={() => updateSetting('aspectRatio', 'auto')}
                  className={cn(
                    "flex-1 py-3 px-4 rounded-xl text-sm font-bold border transition-all",
                    settings.aspectRatio === 'auto' ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100" : "bg-white text-gray-500 border-gray-100 hover:border-gray-200"
                  )}
                >
                  Auto
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Dimensions</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Width</label>
                <select 
                  value={settings.width}
                  onChange={(e) => updateSetting('width', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                >
                  <option value="100%">100% of screen</option>
                  <option value="95%">95% of screen</option>
                  <option value="90%">90% of screen</option>
                  <option value="80%">80% of screen</option>
                  <option value="70%">70% of screen</option>
                  <option value="auto">Auto</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Max Width</label>
                <input 
                  type="text" 
                  value={settings.maxWidth}
                  onChange={(e) => updateSetting('maxWidth', e.target.value)}
                  placeholder="e.g. 500px"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Height</label>
                <select 
                  value={settings.height}
                  onChange={(e) => updateSetting('height', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                >
                  <option value="auto">Auto</option>
                  <option value="100%">100% of screen</option>
                  <option value="90%">90% of screen</option>
                  <option value="80%">80% of screen</option>
                  <option value="50%">50% of screen</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Styling Section */}
      <section className="bg-white p-8 rounded-3xl border border-[#E4E3E0] shadow-sm space-y-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
            <Square size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold">Styling & Spacing</h3>
            <p className="text-gray-500 text-sm">Fine-tune the visual appearance and padding</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Spacing (Padding)</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Top</label>
                  <input 
                    type="number" 
                    value={settings.padding.top}
                    onChange={(e) => updatePadding('top', parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Bottom</label>
                  <input 
                    type="number" 
                    value={settings.padding.bottom}
                    onChange={(e) => updatePadding('bottom', parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Left</label>
                  <input 
                    type="number" 
                    value={settings.padding.left}
                    onChange={(e) => updatePadding('left', parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Right</label>
                  <input 
                    type="number" 
                    value={settings.padding.right}
                    onChange={(e) => updatePadding('right', parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Drop Shadow</h4>
                <button 
                  onClick={() => updateSetting('dropShadow', !settings.dropShadow)}
                  className={cn(
                    "w-10 h-5 rounded-full relative transition-all",
                    settings.dropShadow ? "bg-emerald-600" : "bg-gray-300"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                    settings.dropShadow ? "right-1" : "left-1"
                  )} />
                </button>
              </div>
              {settings.dropShadow && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Blur</label>
                    <input 
                      type="number" 
                      value={settings.shadowBlur}
                      onChange={(e) => updateSetting('shadowBlur', parseInt(e.target.value) || 0)}
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Offset Y</label>
                    <input 
                      type="number" 
                      value={settings.shadowOffset.y}
                      onChange={(e) => updateShadowOffset('y', parseInt(e.target.value) || 0)}
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Corner Radius</label>
                <span className="text-xs font-bold text-emerald-600">{settings.borderRadius}px</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="40" 
                value={settings.borderRadius}
                onChange={(e) => updateSetting('borderRadius', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FirebaseIntegration() {
  const [projectId, setProjectId] = useState('');
  const [credentials, setCredentials] = useState({
    type: 'service_account',
    project_id: '',
    private_key_id: '',
    private_key: '',
    client_email: '',
    client_id: '',
    auth_uri: 'https://accounts.google.com/o/oauth2/auth',
    token_uri: 'https://oauth2.googleapis.com/token'
  });
  const [isManual, setIsManual] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const json = JSON.parse(event.target?.result as string);
          setCredentials(json);
          setProjectId(json.project_id || '');
          alert('Firebase credentials loaded successfully!');
        } catch (err) {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="bg-white p-8 rounded-3xl border border-[#E4E3E0] shadow-sm space-y-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-digitral-orange/10 text-digitral-orange rounded-2xl flex items-center justify-center">
            <Database size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold">Firebase Configuration</h3>
            <p className="text-gray-500 text-sm">Connect your Firebase project for FCM push notifications</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Firebase Project ID</label>
            <input 
              type="text" 
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              placeholder="e.g. my-firebase-project"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-digitral-orange/20 focus:border-digitral-orange outline-none transition-all font-mono text-sm"
            />
            <p className="text-[10px] text-gray-400">Used in FCM API endpoint: <code className="bg-gray-100 px-1 rounded">https://fcm.googleapis.com/v1/projects/{projectId || '{project_id}'}/messages:send</code></p>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-[#E4E3E0] shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
              <Key size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold">Service Account Credentials</h3>
              <p className="text-gray-500 text-sm">Primary authentication for Firebase Admin SDK</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-xl border border-gray-100">
            <button 
              onClick={() => setIsManual(false)}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                !isManual ? "bg-white text-blue-600 shadow-sm" : "text-gray-400 hover:text-gray-600"
              )}
            >
              JSON Upload
            </button>
            <button 
              onClick={() => setIsManual(true)}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                isManual ? "bg-white text-blue-600 shadow-sm" : "text-gray-400 hover:text-gray-600"
              )}
            >
              Manual Entry
            </button>
          </div>
        </div>

        {!isManual ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-200 rounded-3xl p-12 flex flex-col items-center justify-center gap-4 hover:border-blue-400 hover:bg-blue-50/30 transition-all cursor-pointer group"
          >
            <div className="w-16 h-16 bg-blue-50 text-blue-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileJson size={32} />
            </div>
            <div className="text-center">
              <p className="font-bold text-gray-700">Click to upload service-account.json</p>
              <p className="text-xs text-gray-400 mt-1">Recommended for security and accuracy</p>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept=".json"
              onChange={handleFileUpload}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Client Email</label>
              <input 
                type="text" 
                value={credentials.client_email}
                onChange={(e) => setCredentials({...credentials, client_email: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Client ID</label>
              <input 
                type="text" 
                value={credentials.client_id}
                onChange={(e) => setCredentials({...credentials, client_id: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Private Key ID</label>
              <input 
                type="text" 
                value={credentials.private_key_id}
                onChange={(e) => setCredentials({...credentials, private_key_id: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Private Key</label>
              <textarea 
                rows={5}
                value={credentials.private_key}
                onChange={(e) => setCredentials({...credentials, private_key: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm font-mono"
                placeholder="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
              />
            </div>
          </div>
        )}

        <div className="flex justify-end pt-4">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
            Save Integration
          </button>
        </div>
      </div>
    </div>
  );
}

function AssetsManager() {
  const [assets, setAssets] = useState<Asset[]>(MOCK_ASSETS);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    if (!newUrl) return;
    const newAsset: Asset = {
      id: Math.random().toString(36).substr(2, 9),
      url: newUrl,
      description: newDesc || 'New Asset',
      status: 'Active',
      createdAt: new Date().toISOString()
    };
    setAssets([newAsset, ...assets]);
    setNewUrl('');
    setNewDesc('');
    setIsAdding(false);
  };

  const handleBulkDelete = () => {
    setAssets(assets.filter(a => !selectedIds.includes(a.id)));
    setSelectedIds([]);
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === assets.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(assets.map(a => a.id));
    }
  };

  const handleBulkImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simulate bulk import
      const importedAssets: Asset[] = [
        { id: 'imp1', url: 'https://picsum.photos/seed/imp1/800/600', description: 'Imported Asset 1', status: 'Active', createdAt: new Date().toISOString() },
        { id: 'imp2', url: 'https://picsum.photos/seed/imp2/800/600', description: 'Imported Asset 2', status: 'Active', createdAt: new Date().toISOString() },
      ];
      setAssets([...importedAssets, ...assets]);
      alert('Successfully imported 2 assets from ' + file.name);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
          >
            <Plus size={18} />
            Add Asset
          </button>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all"
          >
            <Upload size={18} />
            Bulk Import
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept=".csv,.json"
            onChange={handleBulkImport}
          />
          {selectedIds.length > 0 && (
            <button 
              onClick={handleBulkDelete}
              className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-xl text-sm font-bold hover:bg-red-100 transition-all"
            >
              <Trash2 size={18} />
              Delete Selected ({selectedIds.length})
            </button>
          )}
        </div>
      </div>

      {isAdding && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Image URL</label>
              <input 
                type="text" 
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
              <input 
                type="text" 
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Marketing banner for summer sale"
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button onClick={() => setIsAdding(false)} className="px-4 py-2 text-sm font-bold text-gray-500 hover:text-gray-700">Cancel</button>
            <button onClick={handleAdd} className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700">Save Asset</button>
          </div>
        </motion.div>
      )}

      <div className="bg-white rounded-2xl border border-[#E4E3E0] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="p-4 w-12">
                <input 
                  type="checkbox" 
                  checked={selectedIds.length === assets.length && assets.length > 0}
                  onChange={toggleSelectAll}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
                />
              </th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Preview</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Description</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">URL</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Created</th>
              <th className="p-4 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <tr key={asset.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group">
                <td className="p-4">
                  <input 
                    type="checkbox" 
                    checked={selectedIds.includes(asset.id)}
                    onChange={() => toggleSelect(asset.id)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
                  />
                </td>
                <td className="p-4">
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-gray-100">
                    <img src={asset.url} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </td>
                <td className="p-4">
                  <p className="text-sm font-bold text-gray-900">{asset.description}</p>
                </td>
                <td className="p-4">
                  <p className="text-xs text-gray-500 font-mono truncate max-w-[200px]">{asset.url}</p>
                </td>
                <td className="p-4">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    asset.status === 'Active' ? "bg-green-50 text-green-600" : "bg-gray-50 text-gray-500"
                  )}>
                    {asset.status}
                  </span>
                </td>
                <td className="p-4">
                  <p className="text-xs text-gray-400">{new Date(asset.createdAt).toLocaleDateString()}</p>
                </td>
                <td className="p-4">
                  <button className="p-2 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-all">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {assets.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Image className="text-gray-300" size={32} />
            </div>
            <p className="text-gray-500 font-bold">No assets found</p>
            <p className="text-gray-400 text-sm mt-1">Add your first image asset to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}

function AssetSelectorModal({ onSelect, onCancel }: { onSelect: (url: string) => void, onCancel: () => void }) {
  const [search, setSearch] = useState('');
  const filteredAssets = MOCK_ASSETS.filter(a => 
    a.description.toLowerCase().includes(search.toLowerCase()) || 
    a.url.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl w-full max-w-4xl max-h-[80vh] overflow-hidden flex flex-col shadow-2xl"
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Select Asset</h3>
            <p className="text-xs text-gray-500">Choose an image from your library</p>
          </div>
          <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Plus size={20} className="rotate-45 text-gray-400" />
          </button>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search assets by name or URL..." 
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredAssets.map((asset) => (
              <button 
                key={asset.id}
                onClick={() => onSelect(asset.url)}
                className="group relative aspect-square rounded-2xl overflow-hidden border border-gray-100 hover:border-blue-500 transition-all bg-gray-50"
              >
                <img src={asset.url} alt={asset.description} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-left">
                  <p className="text-[10px] font-bold text-white truncate">{asset.description}</p>
                  <p className="text-[8px] text-white/70 truncate">{asset.url}</p>
                </div>
              </button>
            ))}
          </div>
          {filteredAssets.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 font-medium">No assets match your search</p>
            </div>
          )}
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button onClick={onCancel} className="px-6 py-2 text-sm font-bold text-gray-500 hover:text-gray-700">Cancel</button>
        </div>
      </motion.div>
    </div>
  );
}

function CustomProfileSegments({ segments, setSegments }: { segments: ProfileSegment[], setSegments: React.Dispatch<React.SetStateAction<ProfileSegment[]>> }) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddSegment = (newSegment: any) => {
    setSegments(prev => [...prev, newSegment]);
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Custom Profile Segments</h3>
          <p className="text-xs text-gray-500">Manage custom attributes and segments for targeting and personalization</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
        >
          <Plus size={18} />
          Add Segment
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#E4E3E0] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Source-type</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Segment Name</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Field name</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Type</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Possible values</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Allow as Filter?</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Insert Variable</th>
            </tr>
          </thead>
          <tbody>
            {segments.map((s, idx) => (
              <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="p-4 text-sm font-medium text-gray-900">{s.source}</td>
                <td className="p-4 text-sm text-gray-600">{s.segmentName}</td>
                <td className="p-4 text-sm font-bold text-gray-900">{s.fieldName}</td>
                <td className="p-4 text-sm text-gray-500">{s.type}</td>
                <td className="p-4 text-sm text-gray-500 italic">{s.values || '-'}</td>
                <td className="p-4 text-sm text-center">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-[10px] font-bold",
                    s.allowFilter === 'Y' ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                  )}>
                    {s.allowFilter}
                  </span>
                </td>
                <td className="p-4 text-sm text-center">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-[10px] font-bold",
                    s.insertVariable === 'Y' ? "bg-blue-50 text-blue-600" : "bg-gray-50 text-gray-500"
                  )}>
                    {s.insertVariable}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {isAddModalOpen && (
          <AddSegmentModal 
            existingSegments={Array.from(new Set(segments.map(s => s.segmentName)))}
            onSave={handleAddSegment}
            onCancel={() => setIsAddModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function AddSegmentModal({ existingSegments, onSave, onCancel }: { existingSegments: string[], onSave: (s: any) => void, onCancel: () => void }) {
  const [source, setSource] = useState('CCP');
  const [segmentName, setSegmentName] = useState('');
  const [fieldName, setFieldName] = useState('');
  const [type, setType] = useState('string');
  const [possibleValues, setPossibleValues] = useState('');
  const [allowFilter, setAllowFilter] = useState('Y');
  const [insertVariable, setInsertVariable] = useState('N');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      source,
      segmentName,
      fieldName,
      type: type.charAt(0).toUpperCase() + type.slice(1),
      values: type === 'list' ? possibleValues : '',
      allowFilter,
      insertVariable
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl"
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50">
          <h3 className="font-bold text-gray-900">Add New Segment</h3>
          <button onClick={onCancel} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Source Type</label>
            <select 
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            >
              <option value="CCP">CCP</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Segment Name</label>
            <div className="relative">
              <input 
                list="segment-names"
                value={segmentName}
                onChange={(e) => setSegmentName(e.target.value)}
                placeholder="Select or enter new segment name"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                required
              />
              <datalist id="segment-names">
                {existingSegments.map(name => <option key={name} value={name} />)}
              </datalist>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Field Name</label>
            <input 
              type="text"
              value={fieldName}
              onChange={(e) => setFieldName(e.target.value)}
              placeholder="e.g. UserAge, City, etc."
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Type</label>
              <select 
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="string">String</option>
                <option value="number">Number</option>
                <option value="latlong">LatLong</option>
                <option value="list">List</option>
              </select>
            </div>
            {type === 'list' && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Possible Values</label>
                <input 
                  type="text"
                  value={possibleValues}
                  onChange={(e) => setPossibleValues(e.target.value)}
                  placeholder="Comma separated"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  required
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Allow as Filter?</label>
              <div className="flex bg-gray-100 p-1 rounded-xl">
                <button 
                  type="button"
                  onClick={() => setAllowFilter('Y')}
                  className={cn(
                    "flex-1 py-1.5 text-xs font-bold rounded-lg transition-all",
                    allowFilter === 'Y' ? "bg-white text-blue-600 shadow-sm" : "text-gray-500"
                  )}
                >
                  Yes
                </button>
                <button 
                  type="button"
                  onClick={() => setAllowFilter('N')}
                  className={cn(
                    "flex-1 py-1.5 text-xs font-bold rounded-lg transition-all",
                    allowFilter === 'N' ? "bg-white text-red-600 shadow-sm" : "text-gray-500"
                  )}
                >
                  No
                </button>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Insert Variable?</label>
              <div className="flex bg-gray-100 p-1 rounded-xl">
                <button 
                  type="button"
                  onClick={() => setInsertVariable('Y')}
                  className={cn(
                    "flex-1 py-1.5 text-xs font-bold rounded-lg transition-all",
                    insertVariable === 'Y' ? "bg-white text-blue-600 shadow-sm" : "text-gray-500"
                  )}
                >
                  Yes
                </button>
                <button 
                  type="button"
                  onClick={() => setInsertVariable('N')}
                  className={cn(
                    "flex-1 py-1.5 text-xs font-bold rounded-lg transition-all",
                    insertVariable === 'N' ? "bg-white text-gray-500 shadow-sm" : "text-gray-500"
                  )}
                >
                  No
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button 
              type="button"
              onClick={onCancel}
              className="flex-1 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 py-3 text-sm font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
            >
              Save Segment
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function ToggleItem({ label, desc, active }: { label: string, desc: string, active?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-bold text-gray-800">{label}</p>
        <p className="text-xs text-gray-500">{desc}</p>
      </div>
      <button className={cn(
        "w-12 h-6 rounded-full relative transition-colors",
        active ? "bg-blue-600" : "bg-gray-200"
      )}>
        <div className={cn(
          "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
          active ? "right-1" : "left-1"
        )}></div>
      </button>
    </div>
  );
}

function ReviewCard({ label, value, icon }: { label: string, value: string, icon?: React.ReactNode }) {
  return (
    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-start gap-3">
      {icon && <div className="text-gray-400 shrink-0 mt-0.5">{icon}</div>}
      <div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-sm font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}

// Sub-components
function StatCard({ label, value, change, trend, icon }: { label: string, value: string, change: string, trend: 'up' | 'down' | 'neutral', icon?: React.ReactNode }) {
  return (
    <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-1">
          <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-[0.15em]">{label}</p>
          <h4 className="text-3xl font-extrabold text-gray-900 tracking-tighter">{value}</h4>
        </div>
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
          trend === 'up' ? "bg-green-50 text-green-600" : 
          trend === 'down' ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
        )}>
          {trend === 'up' ? <TrendingUp size={20} /> : trend === 'down' ? <TrendingDown size={20} /> : icon || <Activity size={20} />}
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <div className={cn(
          "flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold",
          trend === 'up' ? "bg-green-100 text-green-700" : 
          trend === 'down' ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-700"
        )}>
          {trend === 'up' && <ArrowUpRight size={10} />}
          {trend === 'down' && <ArrowDownRight size={10} />}
          {change}
        </div>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Last 7 Days Graph</span>
      </div>

      {/* Subtle background graph decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-12 opacity-10 group-hover:opacity-20 transition-opacity">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={PERFORMANCE_DATA}>
            <Area type="monotone" dataKey="sent" stroke="currentColor" fill="currentColor" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function ChannelProgress({ label, percentage, color }: { label: string, percentage: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-bold">
        <span className="text-gray-500 uppercase tracking-tight">{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          className={cn("h-full rounded-full", color)}
        />
      </div>
    </div>
  );
}

function EmojiPicker({ onSelect }: { onSelect: (emoji: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const emojis = ['😀', '😂', '😍', '👍', '🔥', '🎉', '🚀', '❤️', '✅', '⚠️'];

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-white rounded-lg text-gray-600 transition-colors"
      >
        <Smile size={16} />
      </button>
      {isOpen && (
        <div className="absolute top-full mt-2 left-0 bg-white border border-[#E4E3E0] rounded-xl shadow-xl p-2 grid grid-cols-5 gap-1 z-50">
          {emojis.map(e => (
            <button 
              key={e} 
              onClick={() => {
                onSelect(e);
                setIsOpen(false);
              }}
              className="p-2 hover:bg-gray-100 rounded-lg text-lg"
            >
              {e}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function VariablePicker({ onSelect }: { onSelect: (v: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const variables = [
    { name: 'First Name', key: '{{firstName}}', category: 'User' },
    { name: 'Last Name', key: '{{lastName}}', category: 'User' },
    { name: 'Email', key: '{{email}}', category: 'User' },
    { name: 'Company', key: '{{company}}', category: 'Organization' },
    { name: 'Order Type', key: '{{orderType}}', category: 'Order' },
    { name: 'Merchant', key: '{{merchant}}', category: 'Order' },
    { name: 'Balance', key: '{{balance}}', category: 'Financial' },
    { name: 'Score', key: '{{score}}', category: 'Engagement' },
  ];

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="text-[10px] font-bold text-blue-600 hover:underline flex items-center gap-1"
      >
        <Plus size={10} /> Insert Variable
      </button>
      {isOpen && (
        <div className="absolute right-0 top-6 w-48 bg-white border border-gray-200 rounded-xl shadow-xl z-50 p-2 overflow-hidden">
          <div className="max-h-60 overflow-y-auto">
            {['User', 'Organization', 'Order', 'Financial', 'Engagement'].map(cat => (
              <div key={cat} className="mb-2 last:mb-0">
                <p className="px-2 py-1 text-[9px] font-bold text-gray-400 uppercase tracking-widest">{cat}</p>
                {variables.filter(v => v.category === cat).map(v => (
                  <button
                    key={v.key}
                    onClick={() => {
                      onSelect(v.key);
                      setIsOpen(false);
                    }}
                    className="w-full text-left px-2 py-1.5 text-xs hover:bg-blue-50 rounded transition-colors flex items-center justify-between group"
                  >
                    <span>{v.name}</span>
                    <span className="text-[9px] text-gray-400 group-hover:text-blue-400">{v.key}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RelativeTimePicker({ onSelect }: { onSelect: (v: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const options = [
    { label: 'In 2 days', value: '{{relativeTime:2d}}' },
    { label: 'In 3 hours', value: '{{relativeTime:3h}}' },
    { label: '3 hours ago', value: '{{relativeTime:-3h}}' },
    { label: 'Tomorrow', value: '{{relativeTime:1d}}' },
    { label: 'Next Week', value: '{{relativeTime:7d}}' },
  ];

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="text-[10px] font-bold text-gray-400 hover:text-gray-600 flex items-center gap-1"
      >
        <Clock size={10} /> Relative Time
      </button>
      {isOpen && (
        <div className="absolute right-0 top-6 w-40 bg-white border border-gray-200 rounded-xl shadow-xl z-50 p-2">
          {options.map(opt => (
            <button
              key={opt.value}
              onClick={() => {
                onSelect(opt.value);
                setIsOpen(false);
              }}
              className="w-full text-left px-2 py-1.5 text-xs hover:bg-gray-50 rounded transition-colors"
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: CampaignStatus }) {
  const styles = {
    Live: "bg-green-100 text-green-700 border-green-200",
    Scheduled: "bg-blue-100 text-blue-700 border-blue-200",
    Paused: "bg-digitral-orange/10 text-digitral-orange border-digitral-orange/20",
    Draft: "bg-gray-100 text-gray-700 border-gray-200",
    Completed: "bg-purple-100 text-purple-700 border-purple-200",
    Archived: "bg-gray-200 text-gray-800 border-gray-300",
  };
  return (
    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wide", styles[status])}>
      {status}
    </span>
  );
}

function AudienceOption({ title, desc, icon, selected }: { title: string, desc: string, icon: React.ReactNode, selected?: boolean }) {
  return (
    <div className={cn(
      "p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4",
      selected ? "border-digitral-orange bg-digitral-orange/5" : "border-gray-100 hover:border-gray-200 bg-white"
    )}>
      <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-sm">{title}</h4>
        <p className="text-xs text-gray-500">{desc}</p>
      </div>
      {selected && <div className="w-5 h-5 bg-digitral-orange rounded-full flex items-center justify-center"><ChevronRight size={12} className="text-white" /></div>}
    </div>
  );
}

function SegmentCard({ name, type, count, lastUpdated }: { name: string, type: 'Static' | 'Dynamic', count: string, lastUpdated: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-[#E4E3E0] shadow-sm hover:shadow-md transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className={cn(
          "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
          type === 'Dynamic' ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
        )}>
          {type}
        </div>
        <button className="p-1 hover:bg-gray-100 rounded text-gray-400"><MoreVertical size={16} /></button>
      </div>
      <h3 className="font-bold text-lg mb-1 group-hover:text-digitral-orange transition-colors">{name}</h3>
      <div className="flex items-end justify-between mt-6">
        <div>
          <div className="text-2xl font-bold font-mono">{count}</div>
          <div className="text-[10px] text-gray-400 uppercase font-bold">Users</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-gray-400 uppercase font-bold">Updated</div>
          <div className="text-xs font-medium flex items-center gap-1 text-gray-600"><RefreshCcw size={10} /> {lastUpdated}</div>
        </div>
      </div>
    </div>
  );
}

function UserManagementView({ users, setUsers, roles, setRoles, key }: { 
  users: UserType[], 
  setUsers: React.Dispatch<React.SetStateAction<UserType[]>>, 
  roles: Role[], 
  setRoles: React.Dispatch<React.SetStateAction<Role[]>>,
  key?: string
}) {
  const [activeSubTab, setActiveSubTab] = useState<'users' | 'roles'>('users');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8"
    >
      <div className="flex flex-col space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">User Management</h2>
            <p className="text-gray-500 text-sm">Manage users, roles, and system permissions</p>
          </div>
        </div>

        <div className="flex items-center gap-8 border-b border-gray-100">
          <button 
            onClick={() => setActiveSubTab('users')}
            className={cn(
              "pb-4 text-sm font-bold transition-all relative",
              activeSubTab === 'users' ? "text-digitral-orange" : "text-gray-400 hover:text-gray-600"
            )}
          >
            Users List
            {activeSubTab === 'users' && <motion.div layoutId="userSubTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-digitral-orange" />}
          </button>
          <button 
            onClick={() => setActiveSubTab('roles')}
            className={cn(
              "pb-4 text-sm font-bold transition-all relative",
              activeSubTab === 'roles' ? "text-digitral-orange" : "text-gray-400 hover:text-gray-600"
            )}
          >
            User Roles
            {activeSubTab === 'roles' && <motion.div layoutId="userSubTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-digitral-orange" />}
          </button>
        </div>

        {activeSubTab === 'users' && (
          <UsersListView users={users} setUsers={setUsers} roles={roles} />
        )}
        {activeSubTab === 'roles' && (
          <UserRolesView roles={roles} setRoles={setRoles} />
        )}
      </div>
    </motion.div>
  );
}

function UsersListView({ users, setUsers, roles }: { users: UserType[], setUsers: React.Dispatch<React.SetStateAction<UserType[]>>, roles: Role[] }) {
  const [isAdding, setIsAdding] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', phone: '', roles: [] as string[] });

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) return;
    const user: UserType = {
      id: Math.random().toString(36).substr(2, 9),
      ...newUser,
      status: 'Active',
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [user, ...prev]);
    setIsAdding(false);
    setNewUser({ name: '', email: '', phone: '', roles: [] });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-digitral-orange hover:bg-digitral-orange/90 text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-digitral-orange/20 transition-all"
        >
          <Plus size={18} />
          Add New User
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#E4E3E0] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">User</th>
              <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Contact</th>
              <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Roles</th>
              <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-digitral-orange/10 text-digitral-orange rounded-xl flex items-center justify-center font-bold text-sm shadow-inner">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm">{user.name}</div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-gray-600 font-bold font-mono">{user.phone}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1.5">
                    {user.roles.map(role => (
                      <span key={role} className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-[9px] font-bold uppercase tracking-widest border border-gray-200">
                        {role}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border",
                    user.status === 'Active' ? "bg-green-50 text-green-600 border-green-100" : "bg-gray-50 text-gray-500 border-gray-100"
                  )}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl border border-white/20"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Add New User</h3>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">System Access</p>
                </div>
                <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={newUser.name}
                    onChange={e => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-digitral-orange/20 focus:border-digitral-orange outline-none transition-all text-sm font-bold"
                    placeholder="e.g. John Doe"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                  <input 
                    type="email" 
                    value={newUser.email}
                    onChange={e => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-digitral-orange/20 focus:border-digitral-orange outline-none transition-all text-sm font-bold"
                    placeholder="e.g. john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    value={newUser.phone}
                    onChange={e => setNewUser(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-digitral-orange/20 focus:border-digitral-orange outline-none transition-all text-sm font-bold"
                    placeholder="e.g. +1234567890"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Assign Roles</label>
                  <div className="flex flex-wrap gap-2">
                    {roles.map(role => (
                      <button
                        key={role.id}
                        onClick={() => {
                          setNewUser(prev => ({
                            ...prev,
                            roles: prev.roles.includes(role.name) 
                              ? prev.roles.filter(r => r !== role.name)
                              : [...prev.roles, role.name]
                          }))
                        }}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all border",
                          newUser.roles.includes(role.name)
                            ? "bg-digitral-orange border-digitral-orange text-white shadow-lg shadow-digitral-orange/20"
                            : "bg-gray-50 border-gray-100 text-gray-400 hover:border-digitral-orange/20"
                        )}
                      >
                        {role.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-10">
                <button 
                  onClick={() => setIsAdding(false)}
                  className="flex-1 px-4 py-3 border border-gray-100 rounded-xl font-bold text-xs uppercase tracking-widest text-gray-400 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleAddUser}
                  disabled={!newUser.name || !newUser.email}
                  className="flex-1 px-4 py-3 bg-digitral-orange text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-digitral-orange/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-digitral-orange/20"
                >
                  Create User
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function UserRolesView({ roles, setRoles }: { roles: Role[], setRoles: React.Dispatch<React.SetStateAction<Role[]>> }) {
  const [editingRoleId, setEditingRoleId] = useState<string | null>(null);

  const editingRole = roles.find(r => r.id === editingRoleId);

  const handleTogglePermission = (page: string, action: keyof Omit<Permission, 'page'>) => {
    if (!editingRoleId) return;
    setRoles(prev => prev.map(role => {
      if (role.id !== editingRoleId) return role;
      return {
        ...role,
        permissions: role.permissions.map(p => {
          if (p.page !== page) return p;
          return { ...p, [action]: !p[action] };
        })
      };
    }));
  };

  const PAGES = [
    'Dashboard',
    'Campaigns',
    'In-app campaigns',
    'Segments',
    'Analytics',
    'Settings',
    'User Management'
  ];

  return (
    <div className="space-y-6">
      {!editingRoleId ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map(role => (
            <div key={role.id} className="bg-white p-8 rounded-3xl border border-[#E4E3E0] hover:shadow-xl transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-digitral-orange/5 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:scale-110" />
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 bg-digitral-orange/10 text-digitral-orange rounded-2xl flex items-center justify-center shadow-inner">
                    <Shield size={28} />
                  </div>
                  <button 
                    onClick={() => setEditingRoleId(role.id)}
                    className="p-2 text-gray-300 hover:text-digitral-orange hover:bg-digitral-orange/5 rounded-xl transition-all"
                  >
                    <Settings size={20} />
                  </button>
                </div>
                <h3 className="font-bold text-xl mb-2 text-gray-900">{role.name}</h3>
                <p className="text-gray-400 text-xs font-medium mb-10 leading-relaxed h-12 overflow-hidden">{role.description}</p>
                <button 
                  onClick={() => setEditingRoleId(role.id)}
                  className="w-full py-4 bg-gray-50 text-gray-700 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-digitral-orange hover:text-white transition-all shadow-sm"
                >
                  Configure Access
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#E4E3E0] overflow-hidden shadow-sm">
          <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
            <div className="flex items-center gap-5">
              <button 
                onClick={() => setEditingRoleId(null)} 
                className="p-3 hover:bg-white rounded-2xl transition-all shadow-sm border border-gray-100 bg-gray-50"
              >
                <ChevronRight className="rotate-180 text-gray-400" size={20} />
              </button>
              <div>
                <h3 className="font-bold text-2xl text-gray-900">{editingRole?.name}</h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Permission Matrix</p>
              </div>
            </div>
            <button 
              onClick={() => setEditingRoleId(null)}
              className="bg-digitral-orange text-white px-8 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-digitral-orange/90 transition-all shadow-lg shadow-digitral-orange/20"
            >
              Save Matrix
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-10 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Module / Page</th>
                  <th className="px-6 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">View</th>
                  <th className="px-6 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Create</th>
                  <th className="px-6 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Edit</th>
                  <th className="px-6 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Delete</th>
                  <th className="px-6 py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Approve</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {PAGES.map(page => {
                  const perm = editingRole?.permissions.find(p => p.page === page) || {
                    page, view: false, create: false, edit: false, delete: false, approve: false
                  };
                  return (
                    <tr key={page} className="hover:bg-gray-50/30 transition-colors group">
                      <td className="px-10 py-6 font-bold text-gray-700 text-sm group-hover:text-digitral-orange transition-colors">{page}</td>
                      {(['view', 'create', 'edit', 'delete', 'approve'] as const).map(action => (
                        <td key={action} className="px-6 py-6 text-center">
                          <button 
                            onClick={() => handleTogglePermission(page, action)}
                            className={cn(
                              "w-8 h-8 rounded-xl border-2 transition-all inline-flex items-center justify-center",
                              perm[action] 
                                ? "bg-digitral-orange border-digitral-orange text-white shadow-lg shadow-digitral-orange/20" 
                                : "border-gray-100 hover:border-digitral-orange/20 bg-white"
                            )}
                          >
                            {perm[action] && <Check size={18} strokeWidth={3} />}
                          </button>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function ProfileView({ user, key }: { user: UserSession, key?: string }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isChanging, setIsChanging] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setIsChanging(true);
    setMessage(null);

    // Simulate password change
    setTimeout(() => {
      if (newPassword !== confirmPassword) {
        setMessage({ type: 'error', text: 'Passwords do not match' });
        setIsChanging(false);
        return;
      }
      if (currentPassword !== 'Digitral@2023') {
        setMessage({ type: 'error', text: 'Incorrect current password' });
        setIsChanging(false);
        return;
      }
      
      setMessage({ type: 'success', text: 'Password updated successfully' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setIsChanging(false);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="max-w-2xl space-y-8"
    >
      <div className="flex flex-col space-y-6">
        <div>
          <h2 className="text-2xl font-bold">User Profile</h2>
          <p className="text-gray-500 text-sm">Manage your personal information and security settings</p>
        </div>

        <section className="bg-white p-8 rounded-2xl border border-[#E4E3E0] shadow-sm space-y-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
              <img src="https://picsum.photos/seed/user/200/200" alt="Profile" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold">{user.name}</h3>
              <p className="text-gray-500 text-sm">{user.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-2 py-0.5 bg-digitral-orange/10 text-digitral-orange rounded text-[10px] font-bold uppercase tracking-wider">
                  {user.role}
                </span>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-600 rounded text-[10px] font-bold uppercase tracking-wider">
                  {user.tenantName}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white p-8 rounded-2xl border border-[#E4E3E0] shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <Lock className="text-digitral-orange" size={20} />
            <h3 className="font-bold">Security & Password</h3>
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Current Password</label>
              <input 
                type="password" 
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-digitral-orange/20 focus:border-digitral-orange transition-all"
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">New Password</label>
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-digitral-orange/20 focus:border-digitral-orange transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Confirm New Password</label>
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-digitral-orange/20 focus:border-digitral-orange transition-all"
                  required
                />
              </div>
            </div>

            {message && (
              <div className={cn(
                "p-4 rounded-xl text-sm font-medium",
                message.type === 'success' ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"
              )}>
                {message.text}
              </div>
            )}

            <button 
              type="submit"
              disabled={isChanging}
              className="bg-digitral-orange hover:bg-digitral-orange/90 disabled:bg-digitral-orange/30 text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-digitral-orange/20 transition-all flex items-center gap-2"
            >
              {isChanging ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </section>
      </div>
    </motion.div>
  );
}
