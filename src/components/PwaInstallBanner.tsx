import React, { useEffect, useState } from 'react';
import { Download, X, Share, PlusSquare, Smartphone } from 'lucide-react';
import {
  isIOS,
  isStandalonePWA,
  subscribeToInstallPrompt,
  promptPWAInstall,
  BeforeInstallPromptEvent,
} from '../lib/push';

const DISMISS_KEY = 'djn_pwa_install_dismissed_at';
const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

interface PwaInstallBannerProps {
  ready?: boolean;
  hidden?: boolean;
}

export const PwaInstallBanner: React.FC<PwaInstallBannerProps> = ({ ready = true, hidden = false }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [showIosSteps, setShowIosSteps] = useState(false);

  const iosDevice = isIOS();
  const alreadyInstalled = isStandalonePWA();
  const canDirectInstall = Boolean(deferredPrompt);

  useEffect(() => {
    return subscribeToInstallPrompt((promptEvent) => {
      setDeferredPrompt(promptEvent);
      if (!promptEvent && !iosDevice) {
        setIsVisible(false);
      }
    });
  }, [iosDevice]);

  useEffect(() => {
    if (!ready || hidden || alreadyInstalled) return;
    if (!deferredPrompt && !iosDevice) return;

    try {
      const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || '0');
      if (dismissedAt && Date.now() - dismissedAt < DISMISS_COOLDOWN_MS) {
        return;
      }
    } catch {
      // Ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [ready, hidden, alreadyInstalled, deferredPrompt, iosDevice]);

  if (!isVisible || hidden || alreadyInstalled) return null;
  if (!deferredPrompt && !iosDevice) return null;

  const handleDismiss = () => {
    setIsVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // Ignore storage errors
    }
  };

  const handleInstallClick = async () => {
    if (canDirectInstall) {
      const outcome = await promptPWAInstall();
      if (outcome === 'accepted') {
        setIsVisible(false);
      } else if (outcome === 'dismissed') {
        handleDismiss();
      }
      return;
    }
    if (iosDevice) {
      setShowIosSteps((prev) => !prev);
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Install DJN Tech App"
      className="fixed bottom-18 md:bottom-5 left-3 right-3 sm:left-5 sm:right-auto sm:w-[370px] z-40 rounded-2xl bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border border-gray-200 dark:border-gray-700/80 shadow-[0_16px_40px_rgba(0,0,0,0.18)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.65)] p-4 animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss install prompt"
        className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 flex items-center justify-center cursor-pointer transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      <div className="flex items-start gap-3 pr-6">
        <img
          src="/pwa-192x192.png"
          alt="DJN Tech App"
          className="w-11 h-11 rounded-xl border border-gray-200 dark:border-gray-700 shrink-0 shadow-xs"
        />
        <div className="min-w-0">
          <h4 className="text-xs sm:text-sm font-extrabold text-gray-900 dark:text-white leading-snug">
            Install DJN Tech App
          </h4>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">
            {canDirectInstall
              ? 'Get one-tap access, faster checkout & instant restock/offer alerts.'
              : 'Add to your Home Screen for quick access & instant order/offer alerts.'}
          </p>
        </div>
      </div>

      {!canDirectInstall && iosDevice && showIosSteps && (
        <div className="mt-3 p-3 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 text-[11px] text-gray-700 dark:text-gray-200 space-y-1.5">
          <p className="font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5" />
            2 Quick Steps on iPhone / iPad:
          </p>
          <p className="flex items-center gap-1.5">
            <span>1. Tap</span>
            <Share className="w-3.5 h-3.5 text-blue-600 inline shrink-0" />
            <strong>Share</strong>
            <span>in your Safari toolbar.</span>
          </p>
          <p className="flex items-center gap-1.5">
            <span>2. Scroll and tap</span>
            <PlusSquare className="w-3.5 h-3.5 text-blue-600 inline shrink-0" />
            <strong>Add to Home Screen</strong>
            <span>→ Add.</span>
          </p>
        </div>
      )}

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={handleInstallClick}
          className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>
            {canDirectInstall
              ? 'Install App'
              : showIosSteps
              ? 'Hide Steps'
              : 'How to Install'}
          </span>
        </button>

        <button
          type="button"
          onClick={handleDismiss}
          className="py-2 px-3 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-semibold text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
        >
          Not Now
        </button>
      </div>
    </div>
  );
};
