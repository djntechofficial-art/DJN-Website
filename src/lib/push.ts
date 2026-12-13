import { supabase } from './supabase';

export const VAPID_PUBLIC_KEY =
  import.meta.env.VITE_VAPID_PUBLIC_KEY ||
  'BALJO6bAaT3wpsfKyVvxGUfPJmc-HNz215o_c5GgA84JGu9rOmwI5sHsugXGoJiZlB7zcppUpZxCzhqr-V5RkdE';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let deferredInstallPrompt: BeforeInstallPromptEvent | null = null;
const installListeners = new Set<(prompt: BeforeInstallPromptEvent | null) => void>();

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    deferredInstallPrompt = e as BeforeInstallPromptEvent;
    installListeners.forEach((cb) => cb(deferredInstallPrompt));
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installListeners.forEach((cb) => cb(null));
  });
}

export function getDeferredInstallPrompt(): BeforeInstallPromptEvent | null {
  return deferredInstallPrompt;
}

export function subscribeToInstallPrompt(
  cb: (prompt: BeforeInstallPromptEvent | null) => void
): () => void {
  installListeners.add(cb);
  cb(deferredInstallPrompt);
  return () => {
    installListeners.delete(cb);
  };
}

export async function promptPWAInstall(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
  if (!deferredInstallPrompt) return 'unavailable';
  const promptEvent = deferredInstallPrompt;
  await promptEvent.prompt();
  const choice = await promptEvent.userChoice;
  if (choice.outcome === 'accepted') {
    deferredInstallPrompt = null;
    installListeners.forEach((cb) => cb(null));
  }
  return choice.outcome;
}

export interface OfferNotificationRecord {
  id: string;
  title: string;
  body: string;
  url: string;
  sent_count: number;
  failed_count: number;
  created_by?: string;
  created_at: string;
}

export function isPushSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'serviceWorker' in navigator &&
    'PushManager' in window &&
    'Notification' in window
  );
}

export function isIOS(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

export function isStandalonePWA(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as any).standalone === true
  );
}

export function getNotificationPermission(): NotificationPermission | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export async function ensureServiceWorkerRegistration(): Promise<ServiceWorkerRegistration> {
  if (!('serviceWorker' in navigator)) {
    throw new Error('Service workers are not supported in this browser.');
  }
  const existing = await navigator.serviceWorker.getRegistration('/sw.js');
  if (!existing) {
    await navigator.serviceWorker.register('/sw.js');
  }
  return navigator.serviceWorker.ready;
}

export async function getActivePushSubscription(): Promise<PushSubscription | null> {
  if (!isPushSupported()) return null;
  try {
    const reg = await navigator.serviceWorker.getRegistration('/sw.js');
    if (!reg) return null;
    return await reg.pushManager.getSubscription();
  } catch {
    return null;
  }
}

export async function subscribeToPush(
  role: 'admin' | 'customer',
  userEmail?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    if (!isPushSupported()) {
      if (isIOS() && !isStandalonePWA()) {
        return {
          success: false,
          error: 'On iPhone/iPad, tap Share → "Add to Home Screen" first, then open the installed DJN Tech app to enable notifications.',
        };
      }
      return { success: false, error: 'Push notifications are not supported on this browser.' };
    }

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      return {
        success: false,
        error:
          permission === 'denied'
            ? 'Notification permission is blocked in browser settings. Please allow notifications for this site.'
            : 'Notification permission was dismissed.',
      };
    }

    const reg = await ensureServiceWorkerRegistration();
    let sub = await reg.pushManager.getSubscription();

    if (!sub) {
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
      });
    }

    const { data, error } = await supabase.functions.invoke('send-push', {
      body: {
        action: 'subscribe',
        role,
        userEmail: userEmail || null,
        subscription: sub.toJSON(),
        userAgent: navigator.userAgent,
      },
    });

    if (error || !data?.success) {
      return {
        success: false,
        error: data?.error || error?.message || 'Failed to save push subscription on server.',
      };
    }

    localStorage.setItem('djn_push_role', role);
    return { success: true };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || 'Could not enable push notifications.',
    };
  }
}

export async function unsubscribeFromPush(): Promise<{ success: boolean; error?: string }> {
  try {
    const sub = await getActivePushSubscription();
    if (sub) {
      await supabase.functions.invoke('send-push', {
        body: {
          action: 'unsubscribe',
          endpoint: sub.endpoint,
        },
      });
      await sub.unsubscribe();
    }
    localStorage.removeItem('djn_push_role');
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to unsubscribe.' };
  }
}

/**
 * Triggers an instant push notification to all subscribed admin devices
 * whenever a new Order, Sell Request, or Repair Request is created.
 */
export async function triggerAdminOrderPush(
  eventType: 'order' | 'trade_in' | 'repair',
  recordId: string
): Promise<void> {
  try {
    await supabase.functions.invoke('send-push', {
      body: {
        action: 'notify_admin',
        eventType,
        recordId,
      },
    });
  } catch (err) {
    console.warn('[Push] Admin alert trigger failed (non-blocking):', err);
  }
}

export async function fetchPushStats(): Promise<{
  success: boolean;
  adminSubscribers: number;
  customerSubscribers: number;
  history: OfferNotificationRecord[];
  error?: string;
}> {
  try {
    const { data, error } = await supabase.functions.invoke('send-push', {
      body: { action: 'get_stats' },
    });
    if (error || !data?.success) {
      return {
        success: false,
        adminSubscribers: 0,
        customerSubscribers: 0,
        history: [],
        error: data?.error || error?.message,
      };
    }
    return {
      success: true,
      adminSubscribers: data.adminSubscribers || 0,
      customerSubscribers: data.customerSubscribers || 0,
      history: Array.isArray(data.history) ? data.history : [],
    };
  } catch (err: any) {
    return {
      success: false,
      adminSubscribers: 0,
      customerSubscribers: 0,
      history: [],
      error: err?.message,
    };
  }
}

export async function sendTestAdminPush(): Promise<{
  success: boolean;
  sent?: number;
  error?: string;
}> {
  try {
    const { data, error } = await supabase.functions.invoke('send-push', {
      body: { action: 'test_admin_push' },
    });
    if (error || !data?.success) {
      return { success: false, error: data?.error || error?.message || 'Test notification failed.' };
    }
    return { success: true, sent: data.sent || 0 };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Test notification failed.' };
  }
}

export async function sendOfferBroadcastPush(payload: {
  title: string;
  body: string;
  url?: string;
  includeAdmins?: boolean;
}): Promise<{
  success: boolean;
  sent?: number;
  failed?: number;
  message?: string;
  error?: string;
}> {
  try {
    const { data, error } = await supabase.functions.invoke('send-push', {
      body: {
        action: 'send_offer',
        ...payload,
      },
    });
    if (error || !data?.success) {
      return { success: false, error: data?.error || error?.message || 'Failed to send offer broadcast.' };
    }
    return {
      success: true,
      sent: data.sent || 0,
      failed: data.failed || 0,
      message: data.message,
    };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to send offer broadcast.' };
  }
}

export function playNotificationChime(): void {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playTone = (freq: number, start: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration);
    };

    playTone(880, now, 0.16);
    playTone(1174.66, now + 0.14, 0.25);
  } catch {
    // Ignore audio context autoplay errors
  }
}
