import React, { useState, useEffect } from 'react';
import {
  Bell,
  BellRing,
  Send,
  Smartphone,
  Users,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Share,
  Clock,
  RefreshCw,
} from 'lucide-react';
import {
  isPushSupported,
  isIOS,
  isStandalonePWA,
  getActivePushSubscription,
  subscribeToPush,
  unsubscribeFromPush,
  fetchPushStats,
  sendTestAdminPush,
  sendOfferBroadcastPush,
  OfferNotificationRecord,
} from '../lib/push';

interface AdminNotificationsTabProps {
  adminEmail?: string;
  showToast: (msg: string) => void;
  onAdminSubscriptionChange?: (enabled: boolean) => void;
}

const OFFER_TEMPLATES = [
  {
    label: 'PS5 Restock',
    title: '🎮 PS5 Consoles Back in Stock!',
    body: 'Tested PlayStation 5 Slim & Disc units are now available with 1 Month Shop Warranty. Order today!',
    url: '/category/consoles',
  },
  {
    label: 'Game Disc Sale',
    title: '🔥 Pre-Owned PS5 & PS4 Discs Restocked',
    body: 'Fresh tested game titles added at unbeatable prices. Free express delivery above ₹1,000!',
    url: '/category/preowned_games',
  },
  {
    label: 'Controller Offer',
    title: '⚡ DualSense Controllers — Special Deal',
    body: 'Shop genuine tested Sony DualSense & Xbox controllers with 1 Month Shop Warranty.',
    url: '/category/controllers',
  },
];

export const AdminNotificationsTab: React.FC<AdminNotificationsTabProps> = ({
  adminEmail,
  showToast,
  onAdminSubscriptionChange,
}) => {
  const [isAdminSubscribed, setIsAdminSubscribed] = useState(false);
  const [isTogglingSub, setIsTogglingSub] = useState(false);
  const [isSendingTest, setIsSendingTest] = useState(false);
  const [subError, setSubError] = useState<string | null>(null);

  const [adminSubscribers, setAdminSubscribers] = useState(0);
  const [customerSubscribers, setCustomerSubscribers] = useState(0);
  const [history, setHistory] = useState<OfferNotificationRecord[]>([]);
  const [isLoadingStats, setIsLoadingStats] = useState(false);
  const [statsError, setStatsError] = useState<string | null>(null);

  // Offer Composer Form
  const [offerTitle, setOfferTitle] = useState('');
  const [offerBody, setOfferBody] = useState('');
  const [offerUrl, setOfferUrl] = useState('/');
  const [includeAdmins, setIncludeAdmins] = useState(true);
  const [isSendingOffer, setIsSendingOffer] = useState(false);

  const loadStats = async () => {
    setIsLoadingStats(true);
    setStatsError(null);
    const res = await fetchPushStats();
    setIsLoadingStats(false);
    if (res.success) {
      setAdminSubscribers(res.adminSubscribers);
      setCustomerSubscribers(res.customerSubscribers);
      setHistory(res.history);
    } else if (res.error) {
      setStatsError(res.error);
    }
  };

  useEffect(() => {
    getActivePushSubscription().then((sub) => {
      const active = Boolean(sub) && localStorage.getItem('djn_push_role') === 'admin';
      setIsAdminSubscribed(active);
      onAdminSubscriptionChange?.(active);
    });
    loadStats();
  }, []);

  const handleEnableAdminAlerts = async () => {
    setIsTogglingSub(true);
    setSubError(null);
    const res = await subscribeToPush('admin', adminEmail);
    setIsTogglingSub(false);
    if (res.success) {
      setIsAdminSubscribed(true);
      onAdminSubscriptionChange?.(true);
      showToast('Order alerts enabled on this device!');
      loadStats();
    } else {
      setSubError(res.error || 'Could not enable alerts.');
    }
  };

  const handleDisableAdminAlerts = async () => {
    setIsTogglingSub(true);
    setSubError(null);
    const res = await unsubscribeFromPush();
    setIsTogglingSub(false);
    if (res.success) {
      setIsAdminSubscribed(false);
      onAdminSubscriptionChange?.(false);
      showToast('Push alerts turned off on this device.');
      loadStats();
    } else {
      setSubError(res.error || 'Failed to turn off alerts.');
    }
  };

  const handleTestPush = async () => {
    setIsSendingTest(true);
    const res = await sendTestAdminPush();
    setIsSendingTest(false);
    if (res.success) {
      showToast(`Test notification sent to ${res.sent || 1} admin device(s)!`);
    } else {
      showToast(res.error || 'Failed to send test alert.');
    }
  };

  const handleSendOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerTitle.trim() || !offerBody.trim()) {
      showToast('Please enter both an offer title and message.');
      return;
    }

    setIsSendingOffer(true);
    const res = await sendOfferBroadcastPush({
      title: offerTitle.trim(),
      body: offerBody.trim(),
      url: offerUrl,
      includeAdmins,
    });
    setIsSendingOffer(false);

    if (res.success) {
      showToast(
        res.sent && res.sent > 0
          ? `Offer sent to ${res.sent} device(s)!`
          : res.message || 'Offer broadcast processed (0 active subscribers).'
      );
      setOfferTitle('');
      setOfferBody('');
      loadStats();
    } else {
      showToast(res.error || 'Failed to broadcast offer.');
    }
  };

  const iosNeedsInstall = isIOS() && !isStandalonePWA();
  const pushSupported = isPushSupported();

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-200/60 dark:border-blue-900/40">
            <BellRing className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
              PWA Push Alerts &amp; Customer Offers
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Receive instant notifications for new orders, sell &amp; repair requests, and broadcast new offers to customers.
            </p>
          </div>
        </div>

        <button
          onClick={loadStats}
          disabled={isLoadingStats}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoadingStats ? 'animate-spin text-blue-600' : ''}`} />
          <span>Refresh Stats</span>
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">This Device Status</p>
            <p className={`text-base font-extrabold mt-0.5 ${isAdminSubscribed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
              {isAdminSubscribed ? 'Alerts Active' : 'Not Subscribed'}
            </p>
          </div>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isAdminSubscribed ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600' : 'bg-amber-50 dark:bg-amber-950/50 text-amber-600'}`}>
            {isAdminSubscribed ? <BellRing className="w-5 h-5" /> : <Bell className="w-5 h-5" />}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">Admin Devices Linked</p>
            <p className="text-xl font-extrabold text-gray-900 dark:text-white mt-0.5">{adminSubscribers}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">Customer Offer Subscribers</p>
            <p className="text-xl font-extrabold text-gray-900 dark:text-white mt-0.5">{customerSubscribers}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
        </div>
      </div>

      {statsError && (
        <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Push backend notice: {statsError}. Make sure <strong>supabase/setup_push_notifications.sql</strong> and the <strong>send-push</strong> Edge Function are deployed.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Admin Order Alert Setup (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-[#111827] rounded-2xl border border-gray-200/80 dark:border-gray-800 p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100 dark:border-gray-800">
            <Smartphone className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                Admin Order Alerts (This Device)
              </h3>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Get notified even when the admin panel is closed
              </p>
            </div>
          </div>

          {subError && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{subError}</span>
            </div>
          )}

          {iosNeedsInstall ? (
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 text-xs text-blue-900 dark:text-blue-200 space-y-2">
              <p className="font-bold flex items-center gap-1.5">
                <Share className="w-4 h-4" />
                iPhone / iPad Required Step
              </p>
              <p>1. Tap <strong>Share</strong> in Safari and choose <strong>&ldquo;Add to Home Screen&rdquo;</strong>.</p>
              <p>2. Open the installed <strong>DJN Tech</strong> app from your Home Screen and return here to enable alerts.</p>
            </div>
          ) : !pushSupported ? (
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-xs text-gray-600 dark:text-gray-300">
              Web Push is not supported in this browser. Open Admin Panel in Chrome/Edge on Android/Desktop or install the PWA on iOS 16.4+.
            </div>
          ) : (
            <div className="space-y-3">
              {isAdminSubscribed ? (
                <>
                  <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Instant alerts active for new Orders, Sell Requests, and Repairs.</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={handleTestPush}
                      disabled={isSendingTest}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSendingTest ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <BellRing className="w-3.5 h-3.5" />}
                      <span>Send Test Alert</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDisableAdminAlerts}
                      disabled={isTogglingSub}
                      className="py-2.5 px-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-semibold text-gray-600 dark:text-gray-300 cursor-pointer"
                    >
                      {isTogglingSub ? 'Updating...' : 'Disable'}
                    </button>
                  </div>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleEnableAdminAlerts}
                  disabled={isTogglingSub}
                  className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  {isTogglingSub ? <Loader2 className="w-4 h-4 animate-spin" /> : <BellRing className="w-4 h-4" />}
                  <span>{isTogglingSub ? 'Subscribing...' : 'Enable Order Alerts on This Device'}</span>
                </button>
              )}
            </div>
          )}

          <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/40 border border-gray-200/70 dark:border-gray-800 text-[11px] text-gray-600 dark:text-gray-400 space-y-1">
            <p className="font-bold text-gray-800 dark:text-gray-200">How it works:</p>
            <p>• Background Push wakes your phone/PC even if this tab is closed.</p>
            <p>• While Admin Panel is open, a live sound chime + toast also triggers immediately.</p>
          </div>
        </div>

        {/* Right: Send Offer Notification to Customers (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-[#111827] rounded-2xl border border-gray-200/80 dark:border-gray-800 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  Broadcast New Offer Notification
                </h3>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Send flash deals, restocks &amp; promo alerts to subscribed customers
                </p>
              </div>
            </div>
          </div>

          {/* Quick Templates */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-gray-400 mr-1">Templates:</span>
            {OFFER_TEMPLATES.map((tpl) => (
              <button
                key={tpl.label}
                type="button"
                onClick={() => {
                  setOfferTitle(tpl.title);
                  setOfferBody(tpl.body);
                  setOfferUrl(tpl.url);
                }}
                className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-[11px] font-semibold text-gray-700 dark:text-gray-300 cursor-pointer transition-colors"
              >
                {tpl.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSendOffer} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                Notification Title *
              </label>
              <input
                type="text"
                required
                maxLength={90}
                placeholder="e.g. 🔥 Weekend PS5 & Disc Sale — Limited Stock!"
                value={offerTitle}
                onChange={(e) => setOfferTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2333] text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                Notification Message *
              </label>
              <textarea
                required
                rows={3}
                maxLength={220}
                placeholder="e.g. Freshly tested PS5 Slim consoles and pre-owned discs just dropped. Use code DJN2026!"
                value={offerBody}
                onChange={(e) => setOfferBody(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2333] text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Destination Page on Tap
                </label>
                <select
                  value={offerUrl}
                  onChange={(e) => setOfferUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2333] text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="/">Home Storefront (/)</option>
                  <option value="/category/consoles">Consoles (/category/consoles)</option>
                  <option value="/category/playstation_handheld">PlayStation Handheld (/category/playstation_handheld)</option>
                  <option value="/category/preowned_games">Pre-Owned Games (/category/preowned_games)</option>
                  <option value="/category/gamesloaded">Games Loaded (/category/gamesloaded)</option>
                  <option value="/category/controllers">Controllers (/category/controllers)</option>
                  <option value="/category/accessories">Accessories (/category/accessories)</option>
                  <option value="/sell-consoles">Sell Consoles (/sell-consoles)</option>
                  <option value="/repair-console">Repair Service (/repair-console)</option>
                </select>
              </div>

              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2333] cursor-pointer self-end">
                <input
                  type="checkbox"
                  checked={includeAdmins}
                  onChange={(e) => setIncludeAdmins(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600 cursor-pointer"
                />
                <span className="text-[11px] font-semibold text-gray-700 dark:text-gray-300">
                  Also send preview copy to admin devices
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSendingOffer}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              {isSendingOffer ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{isSendingOffer ? 'Broadcasting...' : 'Send Offer Notification to Subscribers'}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Recent Sent Offer Broadcasts */}
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200/80 dark:border-gray-800 p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span>Recent Offer Broadcasts</span>
          </h3>
          <span className="text-[11px] text-gray-400">{history.length} recent</span>
        </div>

        {history.length === 0 ? (
          <p className="text-xs text-gray-500 dark:text-gray-400 py-4 text-center">
            No offer broadcasts sent yet.
          </p>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {history.map((item) => (
              <div key={item.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <p className="font-bold text-gray-900 dark:text-white truncate">{item.title}</p>
                  <p className="text-gray-500 dark:text-gray-400 line-clamp-1">{item.body}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0 text-[11px]">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-bold">
                    {item.sent_count} sent
                  </span>
                  <span className="text-gray-400">
                    {new Date(item.created_at).toLocaleString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
