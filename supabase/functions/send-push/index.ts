// Supabase Edge Function: send-push
// Handles PWA Web Push subscriptions, Admin Order/Sell/Repair alerts, and Customer Offer broadcasts.

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-webhook-secret',
};

const HARDCODED_ADMIN_EMAILS = new Set([
  'adrashyadav343@gmail.com',
  'adarshyadav343@gmail.com',
  'djntechofficial@gmail.com',
  'adrashyadav07o8@gmail.com',
  'yadavkajal3279@gmail.com',
]);

const SECURE_ADMIN_HASHES: Record<string, string> = {
  admin: 'd9fe582e7a47be0fdef8679f2a732521296a8aa2b266d07b78e6f0d469efd131',
  djntech: 'd9fe582e7a47be0fdef8679f2a732521296a8aa2b266d07b78e6f0d469efd131',
  'djntechofficial@gmail.com': 'd9fe582e7a47be0fdef8679f2a732521296a8aa2b266d07b78e6f0d469efd131',
  aa: '34ff3bb3732ca5436824c18fc789ff0507ae31807ca3f782b7d7740235d5d719',
};

function jsonResponse(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

async function isAuthorizedAdmin(req: Request, supabase: any, body: any): Promise<boolean> {
  // 1. Check Supabase Auth Bearer token if signed in via Google OAuth
  const authHeader = req.headers.get('authorization') || '';
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token && !token.startsWith('sb_publishable_')) {
      const { data: userData } = await supabase.auth.getUser(token);
      const email = (userData?.user?.email || '').trim().toLowerCase();
      if (email) {
        if (HARDCODED_ADMIN_EMAILS.has(email)) return true;
        const { data: dbUser } = await supabase
          .from('users')
          .select('role')
          .eq('email', email)
          .maybeSingle();
        if (dbUser?.role && ['admin', 'superadmin', 'staff'].includes(dbUser.role)) {
          return true;
        }
      }
    }
  }

  // 2. Check Admin Portal credential verification
  const adminUser = (body?.adminUsername || '').trim().toLowerCase();
  const adminHash = (body?.adminPasswordHash || '').trim().toLowerCase();
  if (adminUser && adminHash) {
    if (SECURE_ADMIN_HASHES[adminUser] === adminHash) return true;
    const { data: adminRow } = await supabase
      .from('admin_users')
      .select('password_hash')
      .ilike('username', adminUser)
      .maybeSingle();
    if (adminRow && adminRow.password_hash === adminHash) return true;
  }

  return false;
}

async function sendToSubscriptions(
  supabase: any,
  subs: any[],
  payload: { title: string; body: string; url?: string; tag?: string; requireInteraction?: boolean }
) {
  let sent = 0;
  let failed = 0;
  const expiredEndpoints: string[] = [];

  const bodyStr = JSON.stringify({
    title: payload.title,
    body: payload.body,
    url: payload.url || '/',
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    tag: payload.tag || 'djn-tech-alert',
    requireInteraction: Boolean(payload.requireInteraction),
  });

  await Promise.all(
    subs.map(async (sub) => {
      try {
        await webpush.sendNotification(
          {
            endpoint: sub.endpoint,
            keys: { p256dh: sub.p256dh, auth: sub.auth },
          },
          bodyStr,
          { TTL: 60 * 60 * 24 }
        );
        sent++;
      } catch (err: any) {
        failed++;
        const statusCode = err?.statusCode || 0;
        if (statusCode === 404 || statusCode === 410) {
          expiredEndpoints.push(sub.endpoint);
        } else {
          console.warn('[send-push] Push delivery error:', statusCode, err?.message);
        }
      }
    })
  );

  if (expiredEndpoints.length > 0) {
    await supabase
      .from('push_subscriptions')
      .update({ is_active: false, updated_at: new Date().toISOString() })
      .in('endpoint', expiredEndpoints);
  }

  return { sent, failed, expiredCleaned: expiredEndpoints.length };
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const SUPABASE_URL = Deno.env.get('SUPABASE_URL') || 'https://rudqiwifokllmjpfcnbp.supabase.co';
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
    const VAPID_PUBLIC_KEY =
      Deno.env.get('VAPID_PUBLIC_KEY') ||
      'BALJO6bAaT3wpsfKyVvxGUfPJmc-HNz215o_c5GgA84JGu9rOmwI5sHsugXGoJiZlB7zcppUpZxCzhqr-V5RkdE';
    const VAPID_PRIVATE_KEY = Deno.env.get('VAPID_PRIVATE_KEY') || '';
    const VAPID_SUBJECT = Deno.env.get('VAPID_SUBJECT') || 'mailto:djntechofficial@gmail.com';

    if (!SUPABASE_SERVICE_ROLE_KEY) {
      return jsonResponse({ success: false, error: 'SUPABASE_SERVICE_ROLE_KEY not configured.' }, 500);
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const body = await req.json();

    // Support direct Supabase Database Webhook format ({ type: 'INSERT', table, record })
    const isDbWebhook = body?.type === 'INSERT' && body?.table && body?.record;
    const action = isDbWebhook ? 'notify_admin_webhook' : body?.action;

    // 1. SUBSCRIBE / UPSERT PUSH SUBSCRIPTION
    if (action === 'subscribe') {
      const sub = body?.subscription;
      const requestedRole = body?.role === 'admin' ? 'admin' : 'customer';

      if (!sub?.endpoint || !sub?.keys?.p256dh || !sub?.keys?.auth) {
        return jsonResponse({ success: false, error: 'Invalid push subscription payload.' }, 400);
      }

      if (requestedRole === 'admin') {
        const ok = await isAuthorizedAdmin(req, supabase, body);
        if (!ok) {
          return jsonResponse({ success: false, error: 'Admin authorization required.' }, 403);
        }
      }

      const { error } = await supabase.from('push_subscriptions').upsert(
        {
          endpoint: sub.endpoint,
          p256dh: sub.keys.p256dh,
          auth: sub.keys.auth,
          role: requestedRole,
          user_email: body?.userEmail || null,
          user_agent: (body?.userAgent || req.headers.get('user-agent') || '').slice(0, 250),
          is_active: true,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'endpoint' }
      );

      if (error) {
        return jsonResponse({ success: false, error: error.message }, 500);
      }

      return jsonResponse({ success: true, role: requestedRole });
    }

    // 2. UNSUBSCRIBE PUSH SUBSCRIPTION
    if (action === 'unsubscribe') {
      const endpoint = body?.endpoint;
      if (!endpoint) {
        return jsonResponse({ success: false, error: 'Missing endpoint.' }, 400);
      }
      await supabase
        .from('push_subscriptions')
        .update({ is_active: false, updated_at: new Date().toISOString() })
        .eq('endpoint', endpoint);
      return jsonResponse({ success: true });
    }

    // 3. ADMIN STATS & RECENT OFFER BROADCASTS
    if (action === 'get_stats') {
      const ok = await isAuthorizedAdmin(req, supabase, body);
      if (!ok) {
        return jsonResponse({ success: false, error: 'Unauthorized.' }, 403);
      }

      const [{ count: adminCount }, { count: customerCount }, { data: history }] = await Promise.all([
        supabase
          .from('push_subscriptions')
          .select('*', { count: 'exact', head: true })
          .eq('role', 'admin')
          .eq('is_active', true),
        supabase
          .from('push_subscriptions')
          .select('*', { count: 'exact', head: true })
          .eq('role', 'customer')
          .eq('is_active', true),
        supabase
          .from('offer_notifications')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(15),
      ]);

      return jsonResponse({
        success: true,
        adminSubscribers: adminCount || 0,
        customerSubscribers: customerCount || 0,
        history: history || [],
      });
    }

    // Configure Web Push VAPID keys for all sending actions
    if (!VAPID_PRIVATE_KEY) {
      return jsonResponse({ success: false, error: 'VAPID_PRIVATE_KEY secret is not configured.' }, 500);
    }
    webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

    // 4. NOTIFY ADMIN ON NEW ORDER / SELL / REPAIR REQUEST (Verified against DB)
    if (action === 'notify_admin' || action === 'notify_admin_webhook') {
      let notifTitle = 'New Store Activity';
      let notifBody = 'Check Admin Panel for details.';
      let notifTag = 'djn-admin-alert';

      if (isDbWebhook) {
        const rec = body.record;
        if (body.table === 'orders') {
          notifTitle = `New Order #${rec.id}`;
          notifBody = `${rec.customer_name || 'Customer'} • ₹${Number(rec.total || 0).toLocaleString('en-IN')}`;
          notifTag = `order-${rec.id}`;
        } else if (body.table === 'trade_in_requests') {
          notifTitle = `New Sell Request #${rec.id}`;
          notifBody = `${rec.customer_name || 'Customer'} • ${rec.model_name || 'Console'}`;
          notifTag = `sell-${rec.id}`;
        } else if (body.table === 'repair_requests') {
          notifTitle = `New Repair Request #${rec.id}`;
          notifBody = `${rec.customer_name || 'Customer'} • ${rec.console_type || 'Console'} (${rec.issue_title || 'Repair'})`;
          notifTag = `repair-${rec.id}`;
        }
      } else {
        const eventType = body?.eventType as 'order' | 'trade_in' | 'repair';
        const recordId = String(body?.recordId || '').trim();
        if (!recordId || !['order', 'trade_in', 'repair'].includes(eventType)) {
          return jsonResponse({ success: false, error: 'Invalid admin alert payload.' }, 400);
        }

        const table =
          eventType === 'order'
            ? 'orders'
            : eventType === 'trade_in'
            ? 'trade_in_requests'
            : 'repair_requests';

        const { data: rec } = await supabase.from(table).select('*').eq('id', recordId).maybeSingle();
        if (!rec) {
          return jsonResponse({ success: false, error: 'Referenced record not found.' }, 404);
        }

        if (eventType === 'order') {
          notifTitle = `New Order #${rec.id}`;
          notifBody = `${rec.customer_name || 'Customer'} • ₹${Number(rec.total || 0).toLocaleString('en-IN')}`;
          notifTag = `order-${rec.id}`;
        } else if (eventType === 'trade_in') {
          const priceLabel = Number(rec.cash_estimate) > 0 ? ` • Expected ₹${Number(rec.cash_estimate).toLocaleString('en-IN')}` : '';
          notifTitle = `New Sell Request #${rec.id}`;
          notifBody = `${rec.customer_name || 'Customer'} • ${rec.model_name}${priceLabel}`;
          notifTag = `sell-${rec.id}`;
        } else {
          notifTitle = `New Repair Request #${rec.id}`;
          notifBody = `${rec.customer_name || 'Customer'} • ${rec.console_type} (${rec.issue_title})`;
          notifTag = `repair-${rec.id}`;
        }
      }

      const { data: adminSubs } = await supabase
        .from('push_subscriptions')
        .select('*')
        .eq('role', 'admin')
        .eq('is_active', true);

      if (!adminSubs || adminSubs.length === 0) {
        return jsonResponse({ success: true, sent: 0, message: 'No active admin devices subscribed.' });
      }

      const result = await sendToSubscriptions(supabase, adminSubs, {
        title: notifTitle,
        body: notifBody,
        url: '/admin',
        tag: notifTag,
        requireInteraction: true,
      });

      return jsonResponse({ success: true, ...result });
    }

    // 5. TEST ADMIN PUSH
    if (action === 'test_admin_push') {
      const ok = await isAuthorizedAdmin(req, supabase, body);
      if (!ok) {
        return jsonResponse({ success: false, error: 'Unauthorized.' }, 403);
      }

      const { data: adminSubs } = await supabase
        .from('push_subscriptions')
        .select('*')
        .eq('role', 'admin')
        .eq('is_active', true);

      if (!adminSubs || adminSubs.length === 0) {
        return jsonResponse({ success: false, error: 'No active admin device subscriptions found.' }, 404);
      }

      const result = await sendToSubscriptions(supabase, adminSubs, {
        title: 'DJN Tech Order Alerts Active',
        body: 'Test notification confirmed! You will receive instant alerts here when new orders arrive.',
        url: '/admin',
        tag: 'djn-admin-test',
        requireInteraction: false,
      });

      return jsonResponse({ success: true, ...result });
    }

    // 6. SEND OFFER BROADCAST TO CUSTOMERS
    if (action === 'send_offer') {
      const ok = await isAuthorizedAdmin(req, supabase, body);
      if (!ok) {
        return jsonResponse({ success: false, error: 'Unauthorized.' }, 403);
      }

      const title = String(body?.title || '').trim();
      const messageBody = String(body?.body || '').trim();
      const targetUrl = String(body?.url || '/').trim() || '/';
      const includeAdmins = Boolean(body?.includeAdmins);

      if (!title || !messageBody) {
        return jsonResponse({ success: false, error: 'Title and message are required.' }, 400);
      }

      let query = supabase.from('push_subscriptions').select('*').eq('is_active', true);
      if (!includeAdmins) {
        query = query.eq('role', 'customer');
      }

      const { data: subs } = await query;
      if (!subs || subs.length === 0) {
        return jsonResponse({
          success: true,
          sent: 0,
          failed: 0,
          message: 'No active customer subscribers yet.',
        });
      }

      const result = await sendToSubscriptions(supabase, subs, {
        title,
        body: messageBody,
        url: targetUrl.startsWith('/') ? targetUrl : '/',
        tag: `offer-${Date.now()}`,
        requireInteraction: false,
      });

      await supabase.from('offer_notifications').insert({
        title,
        body: messageBody,
        url: targetUrl,
        sent_count: result.sent,
        failed_count: result.failed,
        created_by: body?.adminUsername || 'admin',
      });

      return jsonResponse({ success: true, ...result });
    }

    return jsonResponse({ success: false, error: `Unknown action: "${action}"` }, 400);
  } catch (err: any) {
    console.error('[send-push] Unhandled error:', err);
    return jsonResponse({ success: false, error: err?.message || 'Internal server error.' }, 500);
  }
});
