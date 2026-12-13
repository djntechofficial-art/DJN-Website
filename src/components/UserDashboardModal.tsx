import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  LogOut,
  ShoppingBag,
  ExternalLink,
  MessageSquare,
  Sparkles,
  MapPin,
  Calendar,
  User,
  Mail,
  Phone,
  FileText,
  Heart,
  Save,
  Check,
  CreditCard,
  Printer,
  Copy,
  AlertCircle,
  ArrowLeft,
  ArrowLeftRight,
  Wrench,
  Camera,
  Maximize2,
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Eye,
} from 'lucide-react';
import { AuthUser, Order, Product, Condition } from '../types/store';
import {
  TradeInRequest,
  RepairRequest,
  fetchUserTradeInRequestsFromDB,
  fetchUserRepairRequestsFromDB,
  lookupRequestById,
} from '../lib/supabase';
import { GoogleLogoIcon } from './GoogleLogoIcon';
import { BrandLogo } from './BrandLogo';

interface UserDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: AuthUser;
  orders: Order[];
  wishlist?: Product[];
  onSignOut: () => void;
  onContinueShopping: () => void;
  onAddToCart?: (product: Product, condition?: Condition) => void;
}

type DashboardTab = 'orders' | 'requests' | 'profile' | 'wishlist';

export const UserDashboardModal: React.FC<UserDashboardModalProps> = ({
  isOpen,
  onClose,
  user,
  orders,
  wishlist = [],
  onSignOut,
  onContinueShopping,
  onAddToCart,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('orders');
  const [orderFilter, setOrderFilter] = useState<'all' | 'transit' | 'delivered'>('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);
  const [copiedOrderId, setCopiedOrderId] = useState<string | null>(null);

  // Requests state (Sell & Repair Requests)
  const [userTradeIns, setUserTradeIns] = useState<TradeInRequest[]>([]);
  const [userRepairs, setUserRepairs] = useState<RepairRequest[]>([]);
  const [isLoadingRequests, setIsLoadingRequests] = useState(false);
  const [requestTypeFilter, setRequestTypeFilter] = useState<'all' | 'sell' | 'repair'>('all');
  const [requestSearch, setRequestSearch] = useState('');
  const [directLookupId, setDirectLookupId] = useState('');
  const [lookupResult, setLookupResult] = useState<{ type: 'trade_in' | 'repair'; data: TradeInRequest | RepairRequest } | null>(null);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [copiedRequestId, setCopiedRequestId] = useState<string | null>(null);

  // High-res photo preview lightbox state
  const [lightboxPreview, setLightboxPreview] = useState<{
    isOpen: boolean;
    images: string[];
    currentIndex: number;
    title: string;
  }>({
    isOpen: false,
    images: [],
    currentIndex: 0,
    title: '',
  });

  const loadUserRequests = async () => {
    setIsLoadingRequests(true);
    try {
      let localTradeIds: string[] = [];
      let localRepairIds: string[] = [];
      try {
        localTradeIds = JSON.parse(localStorage.getItem('djn_user_trade_ins') || '[]');
        localRepairIds = JSON.parse(localStorage.getItem('djn_user_repairs') || '[]');
      } catch {}

      const [trades, repairs] = await Promise.all([
        fetchUserTradeInRequestsFromDB(user.email, localTradeIds),
        fetchUserRepairRequestsFromDB(user.email, localRepairIds),
      ]);
      setUserTradeIns(trades);
      setUserRepairs(repairs);
    } catch (err) {
      console.error('[User Dashboard] Failed to load requests:', err);
    } finally {
      setIsLoadingRequests(false);
    }
  };

  useEffect(() => {
    loadUserRequests();
  }, [user.email]);

  const handleDirectLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!directLookupId.trim()) return;
    setIsLookingUp(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const res = await lookupRequestById(directLookupId.trim());
      if (res) {
        setLookupResult(res);
      } else {
        setLookupError(`No sell or repair request found matching "${directLookupId.trim()}".`);
      }
    } catch {
      setLookupError('Could not look up request. Please verify ID format.');
    } finally {
      setIsLookingUp(false);
    }
  };

  const handleCopyRequestId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedRequestId(id);
    setTimeout(() => setCopiedRequestId(null), 2000);
  };

  // Address editing state
  const [savedAddress, setSavedAddress] = useState(() => {
    const local = localStorage.getItem('djn_saved_address');
    if (local) {
      try {
        return JSON.parse(local);
      } catch {}
    }
    // Fallback to most recent order address
    const latestOrder = orders.find(
      (o) => (o.customer?.email || '').toLowerCase() === user.email.toLowerCase()
    );
    return {
      fullName: user.fullName || latestOrder?.customer?.fullName || '',
      phone: latestOrder?.customer?.phone || '',
      address: latestOrder?.customer?.address || '',
      city: latestOrder?.customer?.city || '',
      state: latestOrder?.customer?.state || 'Maharashtra',
      pincode: latestOrder?.customer?.pincode || '',
    };
  });
  const [addressSavedNotice, setAddressSavedNotice] = useState(false);
  const [addressError, setAddressError] = useState<string | null>(null);

  if (!isOpen) return null;

  // Filter orders matching current authenticated user
  const userEmail = (user.email || '').trim().toLowerCase();
  const userOrders = orders.filter((o) => {
    const orderEmail = (o.customer?.email || '').trim().toLowerCase();
    return (
      (orderEmail && orderEmail === userEmail) ||
      (o.userId && o.userId === user.id)
    );
  });

  // Calculate high-level stats
  const totalSpent = userOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  const activeShipments = userOrders.filter(
    (o) => o.status === 'Confirmed' || o.status === 'Dispatched' || o.status === 'Out for Delivery'
  ).length;

  // Filtered orders list
  const filteredOrders = userOrders
    .filter((o) => {
      if (orderFilter === 'transit') {
        return o.status === 'Dispatched' || o.status === 'Out for Delivery' || o.status === 'Confirmed';
      }
      if (orderFilter === 'delivered') {
        return o.status === 'Delivered';
      }
      return true;
    })
    .filter((o) => {
      const q = orderSearch.trim().toLowerCase();
      if (!q) return true;
      const matchId = o.id.toLowerCase().includes(q);
      const matchItem = o.items.some((it) => it.product.name.toLowerCase().includes(q));
      return matchId || matchItem;
    });

  const handleCopyOrderId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedOrderId(id);
    setTimeout(() => setCopiedOrderId(null), 2000);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setAddressError(null);

    const cleanName = savedAddress.fullName.trim();
    if (!cleanName || cleanName.length < 3) {
      setAddressError('Full Name must be at least 3 letters.');
      return;
    }

    const cleanPhone = savedAddress.phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      setAddressError('Must be a valid 10-digit Indian mobile number.');
      return;
    }

    const cleanAddress = savedAddress.address.trim();
    if (!cleanAddress || cleanAddress.length < 10) {
      setAddressError('Complete address must be at least 10 characters.');
      return;
    }

    const cleanCity = savedAddress.city.trim();
    if (!cleanCity || cleanCity.length < 2) {
      setAddressError('City must be at least 2 characters.');
      return;
    }

    const cleanPin = savedAddress.pincode.replace(/\D/g, '');
    if (cleanPin.length !== 6 || !/^[1-9][0-9]{5}$/.test(cleanPin)) {
      setAddressError('Must be a valid 6-digit Indian PIN Code.');
      return;
    }

    localStorage.setItem('djn_saved_address', JSON.stringify({
      ...savedAddress,
      fullName: cleanName,
      phone: cleanPhone,
      address: cleanAddress,
      city: cleanCity,
      pincode: cleanPin,
    }));
    setAddressSavedNotice(true);
    setTimeout(() => setAddressSavedNotice(false), 2500);
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Confirmed':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            Confirmed
          </span>
        );
      case 'Dispatched':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            Dispatched
          </span>
        );
      case 'Out for Delivery':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
            Out for Delivery
          </span>
        );
      case 'Delivered':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Delivered
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
            {status}
          </span>
        );
    }
  };

  const getTrackingStages = (order: Order) => {
    const isDispatched = order.status === 'Dispatched' || order.status === 'Out for Delivery' || order.status === 'Delivered';
    const isOut = order.status === 'Out for Delivery' || order.status === 'Delivered';
    const isDelivered = order.status === 'Delivered';

    return [
      {
        title: 'Order Confirmed',
        desc: 'Payment received and order confirmed.',
        completed: true,
        active: order.status === 'Confirmed',
      },
      {
        title: 'Quality Check',
        desc: 'Hardware and discs inspected before packing.',
        completed: true,
        active: order.status === 'Confirmed',
      },
      {
        title: 'Dispatched',
        desc: `Blue Dart Express AWB #BD-${order.id.replace('DJN-', '')}-IN`,
        completed: isDispatched,
        active: order.status === 'Dispatched',
      },
      {
        title: 'Out for Delivery',
        desc: 'With delivery executive for doorstep delivery.',
        completed: isOut,
        active: order.status === 'Out for Delivery',
      },
      {
        title: 'Delivered',
        desc: 'DJN Tech Warranty coverage active from delivery date (Warranty does not cover physical and liquid damage).',
        completed: isDelivered,
        active: order.status === 'Delivered',
      },
    ];
  };

  const modalContent = (
    <div className="fixed inset-0 z-[9999] bg-[#f8fafc] dark:bg-[#0b0f19] flex flex-col w-screen h-screen overflow-hidden animate-in fade-in duration-200">
      
      {/* 1. TOP GLOBAL APP BAR */}
      <header className="bg-white dark:bg-[#0f172a] border-b border-gray-200 dark:border-gray-800 px-3 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between shrink-0 shadow-xs z-20">
        <div
          onClick={() => {
            onClose();
            onContinueShopping();
          }}
          className="cursor-pointer hover:opacity-85 transition-opacity"
          title="Return to DJN Tech Store"
        >
          <BrandLogo variant="horizontal" />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            onClick={() => {
              onClose();
              onContinueShopping();
            }}
            className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            title="Return to Store"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Store</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onSignOut();
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 text-xs font-semibold transition-colors cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-white rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
            aria-label="Close Dashboard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* 2. COMPACT PROFILE HERO BANNER */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white shrink-0 relative overflow-hidden shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
            {/* User Avatar & Info */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.fullName}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl border border-white/40 object-cover shadow-md"
                  />
                ) : (
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-white/20 border border-white/40 flex items-center justify-center text-lg font-black text-white shadow-md">
                    {user.fullName.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="absolute -bottom-1 -right-1 w-4.5 h-4.5 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <GoogleLogoIcon className="w-3 h-3" />
                </span>
              </div>

              <div className="min-w-0">
                <h1 className="text-base sm:text-xl font-bold tracking-tight truncate">
                  {user.fullName}
                </h1>
                <p className="text-[11px] sm:text-xs text-blue-100/90 truncate">{user.email}</p>
              </div>
            </div>

            {/* Compact Single-Row Metrics Strip */}
            <div className="grid grid-cols-4 gap-1 bg-white/10 backdrop-blur-sm rounded-xl py-1.5 px-1 border border-white/15 shrink-0">
              <div className="text-center px-1.5 sm:px-3">
                <span className="text-[9px] uppercase font-semibold text-blue-200 block leading-tight">Orders</span>
                <span className="text-xs sm:text-base font-black text-white">{userOrders.length}</span>
              </div>
              <div className="text-center px-1.5 sm:px-3 border-l border-white/15">
                <span className="text-[9px] uppercase font-semibold text-blue-200 block leading-tight">Transit</span>
                <span className="text-xs sm:text-base font-black text-amber-300">{activeShipments}</span>
              </div>
              <div className="text-center px-1.5 sm:px-3 border-l border-white/15">
                <span className="text-[9px] uppercase font-semibold text-blue-200 block leading-tight">Requests</span>
                <span className="text-xs sm:text-base font-black text-cyan-300">
                  {userTradeIns.length + userRepairs.length}
                </span>
              </div>
              <div className="text-center px-1.5 sm:px-3 border-l border-white/15">
                <span className="text-[9px] uppercase font-semibold text-blue-200 block leading-tight">Spent</span>
                <span className="text-xs sm:text-base font-black text-emerald-300 font-mono truncate block">
                  ₹{totalSpent.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Compact Navigation Tabs Bar */}
          <div className="flex items-center gap-1 sm:gap-1.5 mt-2.5 pt-2 border-t border-white/15 overflow-x-auto no-scrollbar">
            {[
              { id: 'orders' as DashboardTab, label: 'Orders', icon: Package, count: userOrders.length },
              { id: 'requests' as DashboardTab, label: 'Requests', icon: ArrowLeftRight, count: userTradeIns.length + userRepairs.length },
              { id: 'profile' as DashboardTab, label: 'Address', icon: User },
              { id: 'wishlist' as DashboardTab, label: 'Wishlist', icon: Heart, count: wishlist.length },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                  {tab.count !== undefined && tab.count > 0 && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                        isActive ? 'bg-blue-100 text-blue-700 font-black' : 'bg-white/20 text-white'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. FULL-SCREEN SCROLLABLE CONTENT BODY */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-5 w-full">
        <div className="max-w-7xl mx-auto space-y-4">
          
          {/* TAB 1: MY ORDERS & SHIPMENTS */}
          {activeTab === 'orders' && (
            <div className="space-y-3">
              {/* Filter & Search Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {[
                    { id: 'all' as const, label: `All (${userOrders.length})` },
                    { id: 'transit' as const, label: `Transit (${activeShipments})` },
                    { id: 'delivered' as const, label: `Delivered` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setOrderFilter(f.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        orderFilter === f.id
                          ? 'bg-blue-600 text-white shadow-2xs font-bold'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Search order ID or item..."
                  className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a2333] text-xs text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:border-blue-500 w-full sm:w-56"
                />
              </div>

              {/* Order Cards */}
              {filteredOrders.length === 0 ? (
                <div className="text-center py-8 px-4 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 bg-white dark:bg-[#161f30]">
                  <ShoppingBag className="w-9 h-9 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                  <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">No orders yet</h4>
                  <button
                    onClick={() => {
                      onClose();
                      onContinueShopping();
                    }}
                    className="mt-3 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
                  >
                    Browse Store
                  </button>
                </div>
              ) : (
                filteredOrders.map((order) => {
                  const isExpanded = expandedOrderId === order.id;
                  const stages = getTrackingStages(order);

                  return (
                    <div
                      key={order.id}
                      className="rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-[#161f30] overflow-hidden shadow-2xs hover:border-blue-500/40 transition-colors"
                    >
                      {/* Order Card Header */}
                      <div className="p-3 sm:p-4 flex items-center justify-between gap-2 bg-gray-50/70 dark:bg-[#1a2333]/70 border-b border-gray-100 dark:border-gray-800">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-mono text-xs sm:text-sm font-black text-gray-900 dark:text-white">
                              #{order.id}
                            </span>
                            <button
                              onClick={() => handleCopyOrderId(order.id)}
                              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-0.5 rounded cursor-pointer"
                              title="Copy Order ID"
                            >
                              {copiedOrderId === order.id ? (
                                <Check className="w-3 h-3 text-emerald-500" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                            {getStatusBadge(order.status)}
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {order.date}
                            </span>
                            <span>·</span>
                            <span className="truncate">ETA: {order.estimatedDelivery}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-sm sm:text-base font-black text-blue-600 dark:text-blue-400 tabular-nums">
                            ₹{order.total.toLocaleString('en-IN')}
                          </span>

                          <button
                            onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                            className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
                            title={isExpanded ? 'Collapse Tracking' : 'Track Order'}
                          >
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {/* Purchased Items List */}
                      <div className="p-3 sm:p-4 space-y-2.5">
                        <div className="space-y-1.5">
                          {order.items.map((it, idx) => (
                            <div
                              key={`${it.product.id}-${idx}`}
                              className="flex items-center justify-between text-xs py-1"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                {it.product.imageUrl ? (
                                  <img
                                    src={it.product.imageUrl}
                                    alt={it.product.name}
                                    className="w-10 h-10 object-contain rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-0.5 shrink-0"
                                  />
                                ) : (
                                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600 shrink-0">
                                    <Package className="w-5 h-5" />
                                  </div>
                                )}
                                <div className="min-w-0">
                                  <p className="font-bold text-gray-900 dark:text-white truncate">
                                    {it.product.name}
                                  </p>
                                  <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-gray-500 dark:text-gray-400">
                                    <span className="px-1.5 py-0.2 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-semibold">
                                      {it.product.platform}
                                    </span>
                                    <span>×{it.quantity}</span>
                                    <span>·</span>
                                    <span className="text-emerald-600 font-medium">{it.selectedCondition}</span>
                                  </div>
                                </div>
                              </div>

                              <span className="font-mono font-bold text-gray-900 dark:text-white shrink-0 ml-2 text-xs sm:text-sm">
                                ₹{(it.product.price * it.quantity).toLocaleString('en-IN')}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Compact Delivery Line */}
                        <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center gap-1.5 text-[11px] text-gray-500 dark:text-gray-400 truncate">
                          <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          <span className="truncate">
                            {order.customer.fullName} · {order.customer.city}, {order.customer.pincode}
                          </span>
                        </div>

                        {/* Live Tracking Timeline (Expandable) */}
                        {isExpanded && (
                          <div className="mt-2 pt-3 border-t border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-[#111827]/70 rounded-xl p-3 sm:p-4">
                            <span className="text-[11px] font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5 mb-3">
                              <Truck className="w-3.5 h-3.5 text-blue-600" />
                              Transit Timeline
                            </span>

                            <div className="space-y-3 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200 dark:before:bg-gray-800">
                              {stages.map((st, sIdx) => (
                                <div key={sIdx} className="relative flex items-start gap-2.5 pl-0.5">
                                  <div
                                    className={`w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 z-10 ${
                                      st.completed
                                        ? 'bg-emerald-500 text-white'
                                        : st.active
                                        ? 'bg-blue-600 text-white ring-3 ring-blue-100 dark:ring-blue-950'
                                        : 'bg-gray-200 dark:bg-gray-800 text-gray-400'
                                    }`}
                                  >
                                    {st.completed ? (
                                      <CheckCircle2 className="w-3 h-3" />
                                    ) : (
                                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                    )}
                                  </div>
                                  <div className="min-w-0">
                                    <p className={`text-xs font-bold ${st.completed || st.active ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>
                                      {st.title}
                                    </p>
                                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                                      {st.desc}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Order Actions Footer */}
                        <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedInvoiceOrder(order)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a2333] hover:border-blue-500 text-[11px] font-bold text-gray-700 dark:text-gray-200 transition-colors cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                            <span>Invoice</span>
                          </button>

                          <a
                            href={`https://wa.me/918446439374?text=${encodeURIComponent(
                              `Hi DJN Tech, I need an update on my order #${order.id}.`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold hover:bg-emerald-100 transition-colors"
                          >
                            <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                            <span>Help</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 2: MY SELL & REPAIR REQUESTS */}
          {activeTab === 'requests' && (
            <div className="space-y-3.5">
              {/* Filter, Refresh & Track Search Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {[
                    { id: 'all' as const, label: `All (${userTradeIns.length + userRepairs.length})` },
                    { id: 'sell' as const, label: `Sell (${userTradeIns.length})` },
                    { id: 'repair' as const, label: `Repair (${userRepairs.length})` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setRequestTypeFilter(f.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        requestTypeFilter === f.id
                          ? 'bg-blue-600 text-white shadow-2xs font-bold'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}

                  <button
                    onClick={loadUserRequests}
                    disabled={isLoadingRequests}
                    className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer shrink-0"
                    title="Refresh requests status"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoadingRequests ? 'animate-spin text-blue-600' : ''}`} />
                  </button>
                </div>

                {/* Direct ID Lookup Form */}
                <form onSubmit={handleDirectLookup} className="flex items-center gap-1.5 w-full sm:w-auto shrink-0">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-gray-400" />
                    <input
                      type="text"
                      value={directLookupId}
                      onChange={(e) => setDirectLookupId(e.target.value)}
                      placeholder="Track ID (DJN-SELL-...)"
                      className="pl-8 pr-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a2333] text-xs text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:border-blue-500 w-full sm:w-48"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLookingUp || !directLookupId.trim()}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white text-xs font-bold cursor-pointer transition-colors shrink-0"
                  >
                    {isLookingUp ? '...' : 'Track'}
                  </button>
                </form>
              </div>

              {/* Direct Lookup Error / Result Alert */}
              {lookupError && (
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300 text-xs flex items-center justify-between">
                  <span>{lookupError}</span>
                  <button onClick={() => setLookupError(null)} className="text-amber-600 hover:text-amber-900">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Direct Lookup Result Card */}
              {lookupResult && (
                <div className="p-3 rounded-xl border border-blue-500 bg-blue-50/30 dark:bg-blue-950/30 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-bold text-blue-600">#{lookupResult.data.id}</span> ·{' '}
                    <span className="font-semibold text-gray-900 dark:text-white">{lookupResult.data.status}</span>{' '}
                    ({lookupResult.type === 'trade_in'
                      ? (lookupResult.data as TradeInRequest).model_name
                      : (lookupResult.data as RepairRequest).console_type})
                  </div>
                  <button
                    onClick={() => setLookupResult(null)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Loading State */}
              {isLoadingRequests ? (
                <div className="p-8 text-center bg-white dark:bg-[#161f30] rounded-2xl border border-gray-200/80 dark:border-gray-800">
                  <RefreshCw className="w-6 h-6 text-blue-600 animate-spin mx-auto mb-1.5" />
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Loading requests...</p>
                </div>
              ) : (
                <>
                  {userTradeIns.length === 0 && userRepairs.length === 0 ? (
                    <div className="text-center py-8 px-4 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 bg-white dark:bg-[#161f30] space-y-2">
                      <ArrowLeftRight className="w-8 h-8 text-blue-500 mx-auto" />
                      <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">
                        No Sell or Repair Requests
                      </h4>
                      <button
                        onClick={() => {
                          onClose();
                          onContinueShopping();
                        }}
                        className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                      >
                        Browse Store
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {/* 1. TRADE-IN / SELL REQUESTS CARDS */}
                      {(requestTypeFilter === 'all' || requestTypeFilter === 'sell') &&
                        userTradeIns.map((trade) => {
                          const isCancelled = trade.status === 'Cancelled';
                          const isCompleted = trade.status === 'Completed';
                          const isInspected = trade.status === 'Inspected';
                          const isPending = trade.status === 'Pending Pickup';

                          return (
                            <div
                              key={trade.id}
                              className="rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-[#161f30] shadow-2xs hover:border-blue-500/40 transition-all space-y-3 p-3.5 sm:p-4"
                            >
                              {/* Top Header */}
                              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-gray-100 dark:border-gray-800">
                                <div className="flex items-center gap-1.5">
                                  <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center gap-1">
                                    <ArrowLeftRight className="w-3 h-3" />
                                    SELL
                                  </span>
                                  <span className="font-mono text-xs sm:text-sm font-black text-gray-900 dark:text-white">
                                    #{trade.id}
                                  </span>
                                  <button
                                    onClick={() => handleCopyRequestId(trade.id)}
                                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-0.5 rounded cursor-pointer"
                                    title="Copy Request ID"
                                  >
                                    {copiedRequestId === trade.id ? (
                                      <Check className="w-3 h-3 text-emerald-500" />
                                    ) : (
                                      <Copy className="w-3 h-3" />
                                    )}
                                  </button>
                                </div>

                                {isCompleted ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                    <CheckCircle2 className="w-3 h-3" />
                                    Paid
                                  </span>
                                ) : isInspected ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                                    <Clock className="w-3 h-3" />
                                    Lab Testing
                                  </span>
                                ) : isCancelled ? (
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-800">
                                    Cancelled
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                                    <Truck className="w-3 h-3" />
                                    Pickup Scheduled
                                  </span>
                                )}
                              </div>

                              {/* Concise Status Line */}
                              <div
                                className={`px-3 py-2 rounded-xl text-[11px] flex items-center gap-2 ${
                                  isCompleted
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-900/50'
                                    : isInspected
                                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 border border-blue-200/70 dark:border-blue-900/50'
                                    : isCancelled
                                    ? 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 border border-red-200/70 dark:border-red-900/50'
                                    : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/70 dark:border-amber-900/50'
                                }`}
                              >
                                <MapPin className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">
                                  {isCompleted
                                    ? `Paid ₹${trade.cash_estimate.toLocaleString('en-IN')} via ${trade.customer_upi || trade.customer_phone}`
                                    : isInspected
                                    ? 'Console arrived at DJN Tech lab for testing.'
                                    : isCancelled
                                    ? 'This sell request was cancelled.'
                                    : `Pickup: ${trade.pickup_address} · ${trade.customer_phone}`}
                                </span>
                              </div>

                              {/* Compact 4-Step Stepper */}
                              {!isCancelled && (
                                <div className="py-1">
                                  <div className="grid grid-cols-4 relative">
                                    <div className="absolute top-3 left-[12.5%] right-[12.5%] h-0.5 bg-gray-200 dark:bg-gray-700">
                                      <div
                                        className="h-full bg-blue-600 transition-all duration-500"
                                        style={{
                                          width: isCompleted ? '100%' : isInspected ? '66%' : isPending ? '33%' : '0%',
                                        }}
                                      />
                                    </div>

                                    {[
                                      { label: 'Booked', done: true },
                                      { label: 'Pickup', done: isPending || isInspected || isCompleted },
                                      { label: 'Lab Test', done: isInspected || isCompleted },
                                      { label: 'Paid', done: isCompleted },
                                    ].map((step, sIdx) => (
                                      <div key={sIdx} className="flex flex-col items-center text-center relative z-10">
                                        <div
                                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                                            step.done
                                              ? 'bg-blue-600 text-white'
                                              : 'bg-white dark:bg-gray-800 text-gray-400 border border-gray-300 dark:border-gray-600'
                                          }`}
                                        >
                                          {step.done ? <Check className="w-3 h-3" /> : sIdx + 1}
                                        </div>
                                        <span className="text-[10px] font-semibold text-gray-600 dark:text-gray-300 mt-1">
                                          {step.label}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Compact Content Details */}
                              <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 text-xs">
                                <div className="md:col-span-6 p-3 rounded-xl bg-gray-50/80 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800 flex flex-col justify-between gap-2">
                                  <div>
                                    <div className="flex items-start justify-between gap-2">
                                      <h4 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white leading-snug">
                                        {trade.model_name}
                                      </h4>
                                      <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase shrink-0">
                                        {trade.brand}
                                      </span>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5 mt-1.5 text-[10px] text-gray-600 dark:text-gray-300">
                                      <span className="px-1.5 py-0.5 rounded bg-white dark:bg-gray-900 border border-gray-200/70 dark:border-gray-700">
                                        {trade.condition}
                                      </span>
                                      <span className="px-1.5 py-0.5 rounded bg-white dark:bg-gray-900 border border-gray-200/70 dark:border-gray-700">
                                        Extra Pad: {trade.has_extra_controller ? 'Yes' : 'No'}
                                      </span>
                                      <span className="px-1.5 py-0.5 rounded bg-white dark:bg-gray-900 border border-gray-200/70 dark:border-gray-700">
                                        Seal: {trade.warranty_seal_intact ? 'Intact' : 'Opened'}
                                      </span>
                                    </div>
                                  </div>

                                  <div className="pt-2 border-t border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between gap-2">
                                    {trade.cash_estimate > 0 && trade.store_credit_estimate > 0 ? (
                                      <div className="flex items-center gap-3">
                                        <div>
                                          <span className="text-[9px] uppercase text-gray-400 block">Cash</span>
                                          <span className="font-mono text-sm font-black text-emerald-600 dark:text-emerald-400">
                                            ₹{trade.cash_estimate.toLocaleString('en-IN')}
                                          </span>
                                        </div>
                                        <div>
                                          <span className="text-[9px] uppercase text-gray-400 block">Credit</span>
                                          <span className="font-mono text-sm font-black text-blue-600 dark:text-blue-400">
                                            ₹{trade.store_credit_estimate.toLocaleString('en-IN')}
                                          </span>
                                        </div>
                                      </div>
                                    ) : trade.cash_estimate > 0 ? (
                                      <div>
                                        <span className="text-[9px] uppercase text-gray-400 block">Expected Price</span>
                                        <span className="font-mono text-sm font-black text-emerald-600 dark:text-emerald-400">
                                          ₹{trade.cash_estimate.toLocaleString('en-IN')}
                                        </span>
                                      </div>
                                    ) : (
                                      <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                        Quote post-inspection
                                      </span>
                                    )}

                                    <a
                                      href={`https://wa.me/918446439374?text=${encodeURIComponent(
                                        `Hi DJN Tech, checking status of my sell request #${trade.id} for ${trade.model_name}.`
                                      )}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-700 dark:text-emerald-300 font-bold hover:bg-emerald-100 shrink-0"
                                    >
                                      <MessageSquare className="w-3 h-3" />
                                      <span>WhatsApp</span>
                                    </a>
                                  </div>
                                </div>

                                {/* Uploaded Photos */}
                                <div className="md:col-span-6 p-3 rounded-xl bg-gray-50/80 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800 flex flex-col justify-center">
                                  {trade.photos && trade.photos.length > 0 ? (
                                    <div className="grid grid-cols-4 gap-1.5">
                                      {trade.photos.map((photoUrl, pIdx) => (
                                        <div
                                          key={pIdx}
                                          onClick={() =>
                                            setLightboxPreview({
                                              isOpen: true,
                                              images: trade.photos || [],
                                              currentIndex: pIdx,
                                              title: `My Sell Request: ${trade.model_name}`,
                                            })
                                          }
                                          className="group relative aspect-square rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700 cursor-pointer border border-gray-200 dark:border-gray-700"
                                          title="View full photo"
                                        >
                                          <img
                                            src={photoUrl}
                                            alt={`Angle ${pIdx + 1}`}
                                            className="w-full h-full object-cover"
                                          />
                                          <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                                            <Maximize2 className="w-3.5 h-3.5" />
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  ) : (
                                    <p className="text-[11px] text-center text-gray-400 py-2">
                                      <Camera className="w-4 h-4 mx-auto mb-1 opacity-60" />
                                      {trade.status === 'Completed' || trade.status === 'Cancelled'
                                        ? 'Photos auto-deleted'
                                        : 'No photos attached'}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}

                      {/* 2. REPAIR REQUESTS CARDS */}
                      {(requestTypeFilter === 'all' || requestTypeFilter === 'repair') &&
                        userRepairs.map((repair) => {
                          const isCancelled = repair.status === 'Cancelled';
                          const isDelivered = repair.status === 'Delivered';
                          const isTested = repair.status === 'Tested';
                          const isInRepair = repair.status === 'In Repair';

                          return (
                            <div
                              key={repair.id}
                              className="rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-[#161f30] shadow-2xs hover:border-blue-500/40 transition-all space-y-3 p-3.5 sm:p-4"
                            >
                              {/* Job Header */}
                              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-gray-100 dark:border-gray-800">
                                <div className="flex items-center gap-1.5">
                                  <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center gap-1">
                                    <Wrench className="w-3 h-3" />
                                    REPAIR
                                  </span>
                                  <span className="font-mono text-xs sm:text-sm font-black text-gray-900 dark:text-white">
                                    #{repair.id}
                                  </span>
                                  <button
                                    onClick={() => handleCopyRequestId(repair.id)}
                                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-0.5 rounded cursor-pointer"
                                    title="Copy Job ID"
                                  >
                                    {copiedRequestId === repair.id ? (
                                      <Check className="w-3 h-3 text-emerald-500" />
                                    ) : (
                                      <Copy className="w-3 h-3" />
                                    )}
                                  </button>
                                </div>

                                {isDelivered ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                                    <CheckCircle2 className="w-3 h-3" />
                                    Delivered · 90d Warranty
                                  </span>
                                ) : isTested ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                                    <Sparkles className="w-3 h-3" />
                                    QA Passed
                                  </span>
                                ) : isInRepair ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                                    <Wrench className="w-3 h-3" />
                                    In Repair
                                  </span>
                                ) : isCancelled ? (
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-800">
                                    Cancelled
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                                    <Clock className="w-3 h-3" />
                                    Received
                                  </span>
                                )}
                              </div>

                              {/* Concise Status Line */}
                              <div
                                className={`px-3 py-2 rounded-xl text-[11px] flex items-center gap-2 ${
                                  isDelivered
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-900/50'
                                    : isTested
                                    ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-800 dark:text-purple-300 border border-purple-200/70 dark:border-purple-900/50'
                                    : isInRepair
                                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 border border-blue-200/70 dark:border-blue-900/50'
                                    : isCancelled
                                    ? 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 border border-red-200/70 dark:border-red-900/50'
                                    : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/70 dark:border-amber-900/50'
                                }`}
                              >
                                <MapPin className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">
                                  {isDelivered
                                    ? 'Repaired console delivered · 90-day warranty active.'
                                    : isTested
                                    ? 'QA stress tests passed · Ready for return courier.'
                                    : isInRepair
                                    ? 'Hardware currently on technician workbench.'
                                    : isCancelled
                                    ? 'This repair job was cancelled.'
                                    : `Pickup: ${repair.pickup_address} · ${repair.customer_phone}`}
                                </span>
                              </div>

                              {/* Compact 4-Step Stepper */}
                              {!isCancelled && (
                                <div className="py-1">
                                  <div className="grid grid-cols-4 relative">
                                    <div className="absolute top-3 left-[12.5%] right-[12.5%] h-0.5 bg-gray-200 dark:bg-gray-700">
                                      <div
                                        className="h-full bg-blue-600 transition-all duration-500"
                                        style={{
                                          width: isDelivered ? '100%' : isTested ? '66%' : isInRepair ? '33%' : '0%',
                                        }}
                                      />
                                    </div>

                                    {[
                                      { label: 'Booked', done: true },
                                      { label: 'Picked', done: isInRepair || isTested || isDelivered },
                                      { label: 'QA Pass', done: isTested || isDelivered },
                                      { label: 'Returned', done: isDelivered },
                                    ].map((step, sIdx) => (
                                      <div key={sIdx} className="flex flex-col items-center text-center relative z-10">
                                        <div
                                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                                            step.done
                                              ? 'bg-blue-600 text-white'
                                              : 'bg-white dark:bg-gray-800 text-gray-400 border border-gray-300 dark:border-gray-600'
                                          }`}
                                        >
                                          {step.done ? <Check className="w-3 h-3" /> : sIdx + 1}
                                        </div>
                                        <span className="text-[10px] font-semibold text-gray-600 dark:text-gray-300 mt-1">
                                          {step.label}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Compact Content Details */}
                              <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 text-xs">
                                <div className="md:col-span-6 p-3 rounded-xl bg-gray-50/80 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800 flex flex-col justify-between gap-2">
                                  <div>
                                    <h4 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white">
                                      {repair.console_type}
                                    </h4>
                                    <p className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
                                      {repair.issue_title}
                                    </p>
                                    {repair.notes && (
                                      <p className="mt-1.5 text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2">
                                        {repair.notes}
                                      </p>
                                    )}
                                  </div>

                                  <div className="pt-2 border-t border-gray-200/60 dark:border-gray-700/60 flex items-center justify-between gap-2">
                                    <div>
                                      <span className="text-[9px] uppercase text-gray-400 block">Quote</span>
                                      <span className={repair.estimated_cost > 0 ? 'font-mono text-sm font-black text-blue-600 dark:text-blue-400' : 'text-[11px] font-semibold text-blue-600 dark:text-blue-400'}>
                                        {repair.estimated_cost > 0 ? `₹${repair.estimated_cost.toLocaleString('en-IN')}` : 'Via WhatsApp'}
                                      </span>
                                    </div>

                                    <a
                                      href={`https://wa.me/918446439374?text=${encodeURIComponent(
                                        `Hi DJN Tech, checking status of my console repair #${repair.id} for ${repair.console_type}.`
                                      )}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-700 dark:text-emerald-300 font-bold hover:bg-emerald-100 shrink-0"
                                    >
                                      <MessageSquare className="w-3 h-3" />
                                      <span>WhatsApp</span>
                                    </a>
                                  </div>
                                </div>

                                {/* Uploaded Photos */}
                                <div className="md:col-span-6 p-3 rounded-xl bg-gray-50/80 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800 flex flex-col justify-center">
                                  {repair.photos && repair.photos.length > 0 ? (
                                    <div className="grid grid-cols-4 gap-1.5">
                                      {repair.photos.map((photoUrl, pIdx) => (
                                        <div
                                          key={pIdx}
                                          onClick={() =>
                                            setLightboxPreview({
                                              isOpen: true,
                                              images: repair.photos || [],
                                              currentIndex: pIdx,
                                              title: `My Repair Job: ${repair.console_type}`,
                                            })
                                          }
                                          className="group relative aspect-square rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700 cursor-pointer border border-gray-200 dark:border-gray-700"
                                          title="View full photo"
                                        >
                                          <img
                                            src={photoUrl}
                                            alt={`Angle ${pIdx + 1}`}
                                            className="w-full h-full object-cover"
                                          />
                                          <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                                            <Maximize2 className="w-3.5 h-3.5" />
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  ) : (
                                    <p className="text-[11px] text-center text-gray-400 py-2">
                                      <Camera className="w-4 h-4 mx-auto mb-1 opacity-60" />
                                      {repair.status === 'Delivered' || repair.status === 'Cancelled'
                                        ? 'Photos auto-deleted'
                                        : 'No photos attached'}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* TAB 3: SHIPPING ADDRESS */}
          {activeTab === 'profile' && (
            <div className="max-w-xl">
              <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#161f30] border border-gray-200/80 dark:border-gray-800 space-y-3 shadow-2xs">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-gray-800">
                  <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    Default Shipping Address
                  </h3>
                  <span className="text-[11px] text-gray-400">Auto-fills checkout</span>
                </div>

                <form onSubmit={handleSaveAddress} className="space-y-2.5 text-xs" noValidate>
                  {addressError && (
                    <div className="p-2 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-300 text-xs flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                      <span>{addressError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="font-semibold block mb-1 text-[11px] text-gray-600 dark:text-gray-300">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={savedAddress.fullName}
                        onChange={(e) =>
                          setSavedAddress({
                            ...savedAddress,
                            fullName: e.target.value.replace(/[^a-zA-Z\s.'-]/g, '').slice(0, 60),
                          })
                        }
                        placeholder="e.g. Rahul Sharma"
                        className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2333] text-gray-900 dark:text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1 text-[11px] text-gray-600 dark:text-gray-300">WhatsApp Number *</label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={savedAddress.phone}
                        onChange={(e) =>
                          setSavedAddress({
                            ...savedAddress,
                            phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                          })
                        }
                        placeholder="10-digit number"
                        className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2333] text-gray-900 dark:text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold block mb-1 text-[11px] text-gray-600 dark:text-gray-300">Street Address *</label>
                    <textarea
                      rows={2}
                      required
                      value={savedAddress.address}
                      onChange={(e) =>
                        setSavedAddress({ ...savedAddress, address: e.target.value.slice(0, 250) })
                      }
                      placeholder="Flat No, Building, Street, Landmark"
                      className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2333] text-gray-900 dark:text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label className="font-semibold block mb-1 text-[11px] text-gray-600 dark:text-gray-300">City *</label>
                      <input
                        type="text"
                        required
                        value={savedAddress.city}
                        onChange={(e) =>
                          setSavedAddress({
                            ...savedAddress,
                            city: e.target.value.replace(/[^a-zA-Z\s-]/g, '').slice(0, 40),
                          })
                        }
                        placeholder="Mumbai"
                        className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2333] text-gray-900 dark:text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1 text-[11px] text-gray-600 dark:text-gray-300">PIN Code *</label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={savedAddress.pincode}
                        onChange={(e) =>
                          setSavedAddress({
                            ...savedAddress,
                            pincode: e.target.value.replace(/\D/g, '').slice(0, 6),
                          })
                        }
                        placeholder="400013"
                        className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2333] text-gray-900 dark:text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="font-semibold block mb-1 text-[11px] text-gray-600 dark:text-gray-300">State *</label>
                      <input
                        type="text"
                        required
                        value={savedAddress.state}
                        onChange={(e) =>
                          setSavedAddress({
                            ...savedAddress,
                            state: e.target.value.replace(/[^a-zA-Z\s-]/g, '').slice(0, 40),
                          })
                        }
                        placeholder="Maharashtra"
                        className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2333] text-gray-900 dark:text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Address</span>
                    </button>

                    {addressSavedNotice && (
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 animate-in fade-in">
                        <Check className="w-3.5 h-3.5" /> Saved
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* TAB 4: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-3">
              {wishlist.length === 0 ? (
                <div className="text-center py-8 px-4 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 bg-white dark:bg-[#161f30]">
                  <Heart className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-1.5" />
                  <p className="text-xs text-gray-500">Your wishlist is empty.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {wishlist.map((prod) => (
                    <div
                      key={prod.id}
                      className="p-2.5 sm:p-3 rounded-xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-[#161f30] flex items-center justify-between gap-2.5 shadow-2xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {prod.imageUrl ? (
                          <img
                            src={prod.imageUrl}
                            alt={prod.name}
                            className="w-10 h-10 object-contain rounded-lg bg-gray-50 dark:bg-gray-900 p-0.5 shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                            <Package className="w-4 h-4 text-gray-400" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-xs text-gray-900 dark:text-white truncate">
                            {prod.name}
                          </p>
                          <p className="font-mono text-xs font-black text-blue-600 dark:text-blue-400">
                            ₹{prod.price.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>

                      {onAddToCart && (
                        <button
                          onClick={() => onAddToCart(prod)}
                          className="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] shrink-0 cursor-pointer shadow-2xs transition-colors"
                        >
                          Add
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* DIGITAL TAX INVOICE POPUP MODAL */}
      {selectedInvoiceOrder && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-3 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 text-gray-900 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedInvoiceOrder(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Invoice Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-200">
              <div>
                <h3 className="font-black text-lg text-gray-900 tracking-tight">DJN TECH CONSOLE STORE</h3>
                <p className="text-[11px] text-gray-500">Official Retail Invoice & Warranty Certificate</p>
                <p className="text-[10px] text-gray-400">GSTIN: 27AABCT8829Q1Z8 · Mumbai, MH</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-emerald-600 block bg-emerald-50 px-2 py-0.5 rounded">
                  PAID IN FULL
                </span>
                <span className="font-mono text-xs font-black text-gray-900 block mt-1">
                  #{selectedInvoiceOrder.id}
                </span>
                <span className="text-[10px] text-gray-400">{selectedInvoiceOrder.date}</span>
              </div>
            </div>

            {/* Customer & Bill To Details */}
            <div className="grid grid-cols-2 gap-4 py-4 border-b border-gray-100 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-400 block mb-0.5">Billed & Shipped To</span>
                <p className="font-bold text-gray-900">{selectedInvoiceOrder.customer.fullName}</p>
                <p className="text-gray-600 text-[11px] leading-relaxed">
                  {selectedInvoiceOrder.customer.address}, {selectedInvoiceOrder.customer.city},{' '}
                  {selectedInvoiceOrder.customer.state} - {selectedInvoiceOrder.customer.pincode}
                </p>
                <p className="text-gray-500 text-[11px] mt-0.5">Ph: {selectedInvoiceOrder.customer.phone}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-gray-400 block mb-0.5">Payment Details</span>
                <p className="font-semibold text-gray-900 uppercase">{selectedInvoiceOrder.customer.paymentMethod}</p>
                {selectedInvoiceOrder.customer.paymentId && (
                  <p className="font-mono text-[10px] text-gray-500 truncate max-w-[180px] ml-auto">
                    Txn: {selectedInvoiceOrder.customer.paymentId}
                  </p>
                )}
                <p className="text-[11px] text-emerald-600 font-semibold mt-1">
                  1 Month Shop Warranty Active
                </p>
              </div>
            </div>

            {/* Line Items Table */}
            <div className="py-4 border-b border-gray-100 text-xs space-y-2.5">
              <span className="text-[10px] uppercase font-bold text-gray-400 block">Purchased Products</span>
              {selectedInvoiceOrder.items.map((it, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs py-1">
                  <div>
                    <p className="font-bold text-gray-900">{it.product.name}</p>
                    <p className="text-[10px] text-gray-500">
                      Qty: {it.quantity} · {it.selectedCondition}
                    </p>
                  </div>
                  <span className="font-mono font-bold text-gray-900">
                    ₹{(it.product.price * it.quantity).toLocaleString('en-IN')}.00
                  </span>
                </div>
              ))}
            </div>

            {/* Summary & Totals */}
            <div className="py-3 text-xs space-y-1.5 text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-mono text-gray-900 font-semibold">
                  ₹{selectedInvoiceOrder.subtotal.toLocaleString('en-IN')}.00
                </span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span className="font-mono text-emerald-600 font-bold">
                  {selectedInvoiceOrder.shipping === 0 ? 'FREE' : `₹${selectedInvoiceOrder.shipping}.00`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-gray-200">
                <span>Total Paid:</span>
                <span className="font-mono text-blue-600 text-base">
                  ₹{selectedInvoiceOrder.total.toLocaleString('en-IN')}.00
                </span>
              </div>
            </div>

            {/* Invoice Print & Download Button */}
            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Official Receipt</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedInvoiceOrder(null)}
                className="text-xs text-gray-500 hover:text-gray-900 font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PHOTO LIGHTBOX PREVIEW MODAL */}
      {lightboxPreview.isOpen && lightboxPreview.images.length > 0 && (
        <div
          className="fixed inset-0 z-[10001] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setLightboxPreview((prev) => ({ ...prev, isOpen: false }))}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] flex flex-col items-center bg-gray-950/95 rounded-3xl border border-gray-800 p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="w-full flex items-center justify-between pb-3 border-b border-gray-800 text-white">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-emerald-400" />
                <span className="text-xs sm:text-sm font-bold text-gray-200 truncate max-w-[240px] sm:max-w-md">
                  {lightboxPreview.title || 'Product Photos'}
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-gray-800 text-gray-300">
                  {lightboxPreview.currentIndex + 1} / {lightboxPreview.images.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={lightboxPreview.images[lightboxPreview.currentIndex]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
                  title="Open full size in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxPreview((prev) => ({ ...prev, isOpen: false }))}
                  className="p-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Image Viewport with Prev / Next */}
            <div className="relative w-full flex-1 min-h-[300px] max-h-[68vh] flex items-center justify-center py-4 overflow-hidden">
              <img
                src={lightboxPreview.images[lightboxPreview.currentIndex]}
                alt={`Photo angle ${lightboxPreview.currentIndex + 1}`}
                className="max-w-full max-h-[62vh] object-contain rounded-2xl shadow-xl transition-all duration-200"
              />

              {lightboxPreview.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxPreview((prev) => ({
                        ...prev,
                        currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length,
                      }));
                    }}
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-gray-900/80 hover:bg-black text-white border border-gray-700 backdrop-blur-md transition-all shadow-lg hover:scale-105"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxPreview((prev) => ({
                        ...prev,
                        currentIndex: (prev.currentIndex + 1) % prev.images.length,
                      }));
                    }}
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-gray-900/80 hover:bg-black text-white border border-gray-700 backdrop-blur-md transition-all shadow-lg hover:scale-105"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails row */}
            {lightboxPreview.images.length > 1 && (
              <div className="w-full flex items-center justify-center gap-2 pt-3 border-t border-gray-800 overflow-x-auto pb-1">
                {lightboxPreview.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxPreview((prev) => ({ ...prev, currentIndex: idx }))}
                    className={`relative w-12 h-12 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      lightboxPreview.currentIndex === idx
                        ? 'border-emerald-500 scale-105 ring-2 ring-emerald-500/30'
                        : 'border-gray-800 opacity-60 hover:opacity-100 hover:border-gray-600'
                    }`}
                  >
                    <img src={img} alt={`Angle ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent;
};

// Aliased export for backwards compatibility
export const UserOrdersModal = UserDashboardModal;
