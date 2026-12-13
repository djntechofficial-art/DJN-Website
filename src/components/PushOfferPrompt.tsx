import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Bell, BellRing, X, Download, Share, Smartphone, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import {
  isPushSupported,
  isIOS,
  isStandalonePWA,
  getActivePushSubscription,
  subscribeToPush,
  unsubscribeFromPush,
  subscribeToInstallPrompt,
  promptPWAInstall,
  BeforeInstallPromptEvent,
} from '../lib/push';

interface PushOfferModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail?: string;
  onStatusChange?: (subscribed: boolean) => void;
}

export const PushOfferModal: React.FC<PushOfferModalProps> = ({
  isOpen,
  onClose,
  userEmail,
  onStatusChange,
}) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    return subscribeToInstallPrompt((promptEvent) => {
      setDeferredPrompt(promptEvent);
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    getActivePushSubscription().then((sub) => {
      setIsSubscribed(Boolean(sub));
    });
  }, [isOpen]);

  if (!isOpen) return null;

  const supported = isPushSupported();
  const iosNotInstalled = !supported && isIOS() && !isStandalonePWA();

  const handleClose = () => {
    try {
      localStorage.setItem('djn_push_prompt_dismissed_at', String(Date.now()));
    } catch {}
    onClose();
  };

  const handleSubscribe = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    const res = await subscribeToPush('customer', userEmail);
    setIsLoading(false);
    if (res.success) {
      setIsSubscribed(true);
      onStatusChange?.(true);
      try {
        localStorage.setItem('djn_push_prompt_dismissed_at', String(Date.now()));
      } catch {}
    } else {
      setErrorMsg(res.error || 'Could not enable notifications.');
    }
  };

  const handleUnsubscribe = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    const res = await unsubscribeFromPush();
    setIsLoading(false);
    if (res.success) {
      setIsSubscribed(false);
      onStatusChange?.(false);
    } else {
      setErrorMsg(res.error || 'Could not disable notifications.');
    }
  };

  const handleInstallPWA = async () => {
    await promptPWAInstall();
  };

  const modalNode = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={handleClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 p-6 shadow-2xl space-y-5 relative animate-in zoom-in-95 duration-200"
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 flex items-center justify-center cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 pr-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            {isSubscribed ? <BellRing className="w-6 h-6" /> : <Bell className="w-6 h-6" />}
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-gray-900 dark:text-white leading-tight">
              Deals, Restocks &amp; Offer Alerts
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Get instant notifications on PS5 deals, game drops &amp; flash discounts.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {supported ? (
          isSubscribed ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 flex items-center gap-3 text-xs text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold">Offer Alerts Enabled!</p>
                  <p className="text-[11px] opacity-90">
                    You&rsquo;ll receive notifications whenever DJN Tech drops new console deals or game offers.
                  </p>
                </div>
              </div>

              <button
                onClick={handleUnsubscribe}
                disabled={isLoading}
                className="w-full py-2.5 px-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-semibold text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
              >
                {isLoading ? 'Updating...' : 'Turn Off Offer Notifications'}
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <button
                onClick={handleSubscribe}
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BellRing className="w-4 h-4" />}
                <span>{isLoading ? 'Enabling Alerts...' : 'Allow Offer & Restock Notifications'}</span>
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-2 px-4 rounded-xl text-xs font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
              >
                Not Now
              </button>
            </div>
          )
        ) : iosNotInstalled ? (
          <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 space-y-2.5 text-xs text-gray-700 dark:text-gray-300">
            <p className="font-bold text-blue-800 dark:text-blue-300 flex items-center gap-1.5">
              <Smartphone className="w-4 h-4" />
              iPhone / iPad Quick Setup (Required by Apple)
            </p>
            <p className="flex items-center gap-1.5">
              1. Tap the <Share className="w-3.5 h-3.5 text-blue-600 inline" /> <strong>Share</strong> button in Safari.
            </p>
            <p>
              2. Tap <strong>&ldquo;Add to Home Screen&rdquo;</strong> to install the DJN Tech app.
            </p>
            <p>
              3. Open DJN Tech from your Home Screen and tap the bell icon to allow alerts.
            </p>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-xs text-gray-600 dark:text-gray-300">
            Your current browser does not support Web Push notifications. Try Chrome, Edge, or Safari on iOS 16.4+ (installed to Home Screen).
          </div>
        )}

        {deferredPrompt && !isStandalonePWA() && (
          <button
            onClick={handleInstallPWA}
            className="w-full py-2.5 px-4 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-xs font-bold text-gray-800 dark:text-gray-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-blue-600" />
            <span>Install DJN Tech App</span>
          </button>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
};
