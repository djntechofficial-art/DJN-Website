/**
 * DJN TECH - Upload Review Images to Supabase Storage & Sync 259 Reviews
 *
 * 1. Reads all 259 reviews from reviews_local.json (enriched with metadata from raw_google_reviews.json).
 * 2. Compresses all 152 images from review_images/ to WebP via sharp and uploads them
 *    to the Supabase Storage 'review-photos' bucket under 'reviews/'.
 * 3. Sorts reviews with images FIRST, then by newest date within each group.
 * 4. Replaces stale rows and upserts all 259 reviews into Supabase 'google_reviews'.
 * 5. Rebuilds src/data/googleReviews.ts and src/data/uploaded_review_photos.json.
 *
 * Usage:
 *   node scripts/sync_reviews_from_local.mjs
 */

import { createClient } from '@supabase/supabase-js';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// 1. Resolve Supabase credentials from .env.local or env
let SUPABASE_URL = process.env.SUPABASE_URL || 'https://rudqiwifokllmjpfcnbp.supabase.co';
let SUPABASE_KEY = process.env.SUPABASE_SECRET_KEY || '';

if (fs.existsSync('.env.local')) {
  const envContent = fs.readFileSync('.env.local', 'utf-8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (key === 'SUPABASE_SECRET_KEY') SUPABASE_KEY = val;
    else if (key === 'SUPABASE_URL' || key === 'VITE_SUPABASE_URL') SUPABASE_URL = val;
  }
}

if (!SUPABASE_KEY) {
  console.error('[Error] SUPABASE_SECRET_KEY is required in .env.local or environment.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
const BUCKET_NAME = 'review-photos';
const colors = ['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#1E40AF', '#7C3AED', '#0F9D58', '#0891B2', '#D97706'];

function getCategory(text = '') {
  const t = text.toLowerCase();
  if (t.includes('repair') || t.includes('hdmi') || t.includes('solder') || t.includes('dead') || t.includes('fix')) {
    return 'Console Repair & Service';
  }
  if (t.includes('controller') || t.includes('stick drift') || t.includes('dualsense') || t.includes('tmr') || t.includes('joycon')) {
    return 'Controllers & Accessories';
  }
  if (t.includes('ps5') || t.includes('playstation 5')) {
    return 'PlayStation 5 & Gear';
  }
  if (t.includes('disc') || t.includes('cd') || t.includes('game') || t.includes('titles') || t.includes('uncharted') || t.includes('spiderman')) {
    return 'Pre-Owned Games & Discs';
  }
  if (t.includes('sell') || t.includes('sold') || t.includes('buyback') || t.includes('ps4') || t.includes('xbox') || t.includes('switch') || t.includes('price') || t.includes('ps3') || t.includes('psp')) {
    return 'Console Buyback & Trade-In';
  }
  if (t.includes('delivery') || t.includes('pickup') || t.includes('online') || t.includes('rapido') || t.includes('kashmir')) {
    return 'Express Delivery & Service';
  }
  return 'Verified Google Review';
}

/**
 * Converts Google Maps relative time strings (e.g. "16 hours ago", "Edited a month ago")
 * into approximate age in milliseconds for newest-first sorting.
 */
function parseRelativeAgeMs(dateStr = '') {
  const cleaned = dateStr
    .toLowerCase()
    .replace(/^edited\s+/i, '')
    .trim();

  const match = cleaned.match(/^(\d+|a|an)\s+(second|minute|hour|day|week|month|year)s?\s+ago$/i);
  if (!match) return Number.MAX_SAFE_INTEGER;

  const num = match[1] === 'a' || match[1] === 'an' ? 1 : parseInt(match[1], 10);
  const unit = match[2];

  const multipliers = {
    second: 1000,
    minute: 60 * 1000,
    hour: 3600 * 1000,
    day: 24 * 3600 * 1000,
    week: 7 * 24 * 3600 * 1000,
    month: 30 * 24 * 3600 * 1000,
    year: 365 * 24 * 3600 * 1000,
  };

  return num * (multipliers[unit] || 365 * 24 * 3600 * 1000);
}

/**
 * Detects rating-only reviews where the scraper captured DJN Tech's owner reply as the review text.
 */
function isScrapedOwnerReplyText(id, text = '') {
  if (id <= 200) return false;
  const t = text.trim().toLowerCase();
  return (
    t.startsWith('thanks brother') ||
    t.startsWith('thanks sir') ||
    t.startsWith('thanks mam') ||
    t.startsWith('thank you brother')
  );
}

function cleanOwnerReplyText(text = '') {
  return text.replace(/\s*…\s*$/, '').replace(/\.{4}$/, '').trim();
}

async function compressAndUpload(localRelPath, targetObjectName) {
  const diskPath = localRelPath.replace(/^\/+/, '');
  if (!fs.existsSync(diskPath)) {
    throw new Error(`Missing local image file: ${diskPath}`);
  }

  const origBuffer = fs.readFileSync(diskPath);
  const webpBuffer = await sharp(origBuffer)
    .rotate()
    .resize({ width: 1000, height: 1000, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  let lastErr = null;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const { error } = await supabase.storage.from(BUCKET_NAME).upload(targetObjectName, webpBuffer, {
        contentType: 'image/webp',
        upsert: true,
      });
      if (!error) {
        const { data: pubData } = supabase.storage.from(BUCKET_NAME).getPublicUrl(targetObjectName);
        return {
          publicUrl: pubData.publicUrl,
          origBytes: origBuffer.length,
          compBytes: webpBuffer.length,
        };
      }
      lastErr = new Error(error.message);
    } catch (err) {
      lastErr = err;
    }
    await new Promise((r) => setTimeout(r, 800 * attempt));
  }

  throw new Error(`Supabase upload failed for ${targetObjectName} after retries: ${lastErr?.message || lastErr}`);
}

async function run() {
  console.log('🚀 Starting DJN Tech 259-Review Image Upload & Database Sync...');

  const localReviews = JSON.parse(fs.readFileSync('reviews_local.json', 'utf-8'));
  const rawReviews = fs.existsSync('src/data/raw_google_reviews.json')
    ? JSON.parse(fs.readFileSync('src/data/raw_google_reviews.json', 'utf-8'))
    : [];

  // Map raw_google_reviews by lowercase author name for metadata enrichment (avatars, local guide, owner replies)
  const rawByAuthor = new Map();
  for (const r of rawReviews) {
    if (r.name) {
      rawByAuthor.set(r.name.trim().toLowerCase(), r);
    }
  }

  // 2. Upload all 152 local review images to Supabase Storage in batches
  const uploadTasks = [];
  for (const review of localReviews) {
    const imgs = Array.isArray(review.local_images) ? review.local_images : [];
    imgs.forEach((relPath, idx) => {
      const targetName = `reviews/review_${review.id}_img_${idx + 1}.webp`;
      uploadTasks.push({ reviewId: review.id, idx, relPath, targetName });
    });
  }

  console.log(`📸 Found ${uploadTasks.length} local images across ${localReviews.filter((r) => r.local_images?.length > 0).length} reviews.`);

  const uploadedUrlsByReviewId = new Map();
  const allUploadedUrls = [];
  let totalOrigBytes = 0;
  let totalCompBytes = 0;
  const concurrency = 3;

  // Clean up test_ping.txt if present
  await supabase.storage.from(BUCKET_NAME).remove(['reviews/test_ping.txt']);

  for (let i = 0; i < uploadTasks.length; i += concurrency) {
    const batch = uploadTasks.slice(i, i + concurrency);
    const results = await Promise.all(
      batch.map(async (task) => {
        const res = await compressAndUpload(task.relPath, task.targetName);
        return { ...task, ...res };
      })
    );

    for (const res of results) {
      totalOrigBytes += res.origBytes;
      totalCompBytes += res.compBytes;
      allUploadedUrls.push(res.publicUrl);
      if (!uploadedUrlsByReviewId.has(res.reviewId)) {
        uploadedUrlsByReviewId.set(res.reviewId, []);
      }
      uploadedUrlsByReviewId.get(res.reviewId).push(res.publicUrl);
    }

    console.log(`  [Storage] Uploaded ${Math.min(i + concurrency, uploadTasks.length)}/${uploadTasks.length} WebP images...`);
  }

  const savingsPct = totalOrigBytes > 0 ? ((1 - totalCompBytes / totalOrigBytes) * 100).toFixed(1) : '0.0';
  console.log(
    `✅ Uploaded ${allUploadedUrls.length} images to '${BUCKET_NAME}' (${(totalCompBytes / 1024 / 1024).toFixed(2)} MB WebP, down from ${(totalOrigBytes / 1024 / 1024).toFixed(2)} MB, -${savingsPct}%).`
  );

  // Save uploaded URL manifest
  fs.writeFileSync('src/data/uploaded_review_photos.json', JSON.stringify(allUploadedUrls, null, 2), 'utf-8');

  // 3. Transform all 259 reviews and compute timestamps
  const referenceNowMs = Date.now();

  const prepared = localReviews.map((rev, idx) => {
    const slug = (rev.author || 'user').toLowerCase().replace(/[^a-z0-9]/g, '') || 'user';
    const id = `g-rev-${rev.id}-${slug}`;
    const photos = uploadedUrlsByReviewId.get(rev.id) || [];
    const ageMs = parseRelativeAgeMs(rev.date);
    // Subtract rev.id * 1000 so items in the same relative-date bucket remain deterministically ordered
    const createdAtMs = referenceNowMs - ageMs - rev.id * 1000;
    const createdAtIso = new Date(createdAtMs).toISOString();

    const rawMatch = !isScrapedOwnerReplyText(rev.id, rev.text)
      ? rawByAuthor.get((rev.author || '').trim().toLowerCase())
      : undefined;

    const ownerReplyArtifact = isScrapedOwnerReplyText(rev.id, rev.text);
    const cleanText = ownerReplyArtifact ? '' : (rev.text || '').trim();

    let ownerReply = null;
    if (ownerReplyArtifact) {
      ownerReply = {
        author: 'DJN TECH (Owner)',
        text: cleanOwnerReplyText(rev.text),
        relativeTime: rev.date || 'Recently',
      };
    } else if (rawMatch?.responseFromOwnerText) {
      ownerReply = {
        author: 'DJN TECH (Owner)',
        text: rawMatch.responseFromOwnerText.trim(),
        relativeTime: rawMatch.responseFromOwnerDate || rev.date || 'Recently',
      };
    }

    const avatarUrl =
      rawMatch?.reviewerPhotoUrl && !rawMatch.reviewerPhotoUrl.includes('default_avatar')
        ? rawMatch.reviewerPhotoUrl
        : null;

    return {
      id,
      author_name: rev.author || 'Verified Customer',
      author_location: 'Mumbai',
      author_avatar_color: colors[idx % colors.length],
      author_avatar_url: avatarUrl,
      is_local_guide: Boolean(rawMatch?.isLocalGuide),
      guide_reviews_count: rawMatch?.reviewerNumberOfReviews || 1,
      rating: rev.rating || 5,
      relative_time: rev.date || 'Recently',
      text: cleanText,
      category_tag: cleanText ? getCategory(cleanText) : 'Verified Google Review',
      helpful_count: (idx % 7) + 1,
      photos,
      owner_reply: ownerReply,
      created_at: createdAtIso,
      updated_at: new Date().toISOString(),
      _hasPhotos: photos.length > 0,
      _createdAtMs: createdAtMs,
    };
  });

  // 4. Sort: Reviews WITH images FIRST, then sorted NEWEST first
  prepared.sort((a, b) => {
    if (a._hasPhotos !== b._hasPhotos) {
      return a._hasPhotos ? -1 : 1;
    }
    return b._createdAtMs - a._createdAtMs;
  });

  const dbRows = prepared.map(({ _hasPhotos, _createdAtMs, ...row }) => row);

  // 5. Clean out old/stale IDs from Supabase 'google_reviews' so count is exact
  const newIds = new Set(dbRows.map((r) => r.id));
  const { data: existingRows, error: listErr } = await supabase
    .from('google_reviews')
    .select('id')
    .limit(1000);

  if (listErr) {
    console.warn('[DB] Could not list existing IDs:', listErr.message);
  } else if (existingRows && existingRows.length > 0) {
    const staleIds = existingRows.map((r) => r.id).filter((id) => !newIds.has(id));
    if (staleIds.length > 0) {
      console.log(`🧹 Removing ${staleIds.length} old/stale review rows from Supabase...`);
      for (let i = 0; i < staleIds.length; i += 100) {
        const chunk = staleIds.slice(i, i + 100);
        const { error: delErr } = await supabase.from('google_reviews').delete().in('id', chunk);
        if (delErr) {
          console.error('[DB] Failed deleting stale chunk:', delErr.message);
        }
      }
    }
  }

  // 6. Upsert all 259 reviews in batches of 35
  console.log(`💾 Upserting ${dbRows.length} sorted reviews into Supabase 'google_reviews'...`);
  const chunkSize = 35;
  let synced = 0;
  for (let i = 0; i < dbRows.length; i += chunkSize) {
    const slice = dbRows.slice(i, i + chunkSize);
    const { error } = await supabase.from('google_reviews').upsert(slice, { onConflict: 'id' });
    if (error) {
      throw new Error(`DB upsert failed at batch ${i}: ${error.message}`);
    }
    synced += slice.length;
    console.log(`  [DB] Synced ${synced}/${dbRows.length} reviews...`);
  }

  // 7. Rebuild src/data/googleReviews.ts
  const formattedForTs = dbRows.map((r) => ({
    id: r.id,
    authorName: r.author_name,
    authorLocation: r.author_location,
    authorAvatarColor: r.author_avatar_color,
    authorAvatarUrl: r.author_avatar_url || undefined,
    isLocalGuide: r.is_local_guide,
    guideReviewsCount: r.guide_reviews_count,
    rating: r.rating,
    relativeTime: r.relative_time,
    createdAt: r.created_at,
    text: r.text,
    categoryTag: r.category_tag,
    helpfulCount: r.helpful_count,
    photos: r.photos && r.photos.length > 0 ? r.photos : undefined,
    ownerReply: r.owner_reply || undefined,
  }));

  const tsContent = `export interface GoogleReview {
  id: string;
  authorName: string;
  authorLocation: string;
  authorAvatarColor: string;
  authorAvatarUrl?: string;
  isLocalGuide?: boolean;
  guideReviewsCount?: number;
  authorReviewCount?: number;
  authorPhotoCount?: number;
  rating: number;
  relativeTime: string;
  createdAt?: string;
  text: string;
  categoryTag: string;
  helpfulCount: number;
  photos?: string[];
  ownerReply?: {
    author: string;
    text: string;
    relativeTime: string;
  };
}

export const GOOGLE_BUSINESS_INFO = {
  businessName: 'DJN TECH',
  tagline: 'Gaming Consoles, Controllers & Pre-Owned Games Store',
  rating: 5.0,
  reviewCount: ${dbRows.length},
  googleMapsUrl: 'https://share.google/9rz8FY2PBoxccfNV4',
  address: 'Chamunda CHS, 101, Delisle Rd, near to Pragati Industrial Estate, Lower Parel East, Shastri Nagar, Adarsh Nagar, Worli, Mumbai, Maharashtra 400011',
  phone: '+91 84464 39374',
  openingHours: 'Mon - Sat: 12:00 PM – 9:00 PM (Sun: Closed)',
};

export const REAL_GOOGLE_REVIEWS: GoogleReview[] = ${JSON.stringify(formattedForTs, null, 2)};
`;

  fs.writeFileSync('src/data/googleReviews.ts', tsContent, 'utf-8');
  console.log(`📝 Updated src/data/googleReviews.ts with ${formattedForTs.length} reviews.`);

  // 8. Verify count in Supabase
  const { count, error: countErr } = await supabase
    .from('google_reviews')
    .select('*', { count: 'exact', head: true });

  if (countErr) {
    console.warn('[DB] Count verification warning:', countErr.message);
  } else {
    const withPhotos = dbRows.filter((r) => r.photos.length > 0).length;
    console.log(`\n🎉 COMPLETE! Supabase 'google_reviews' count: ${count} | Reviews with photos (shown first, newest first): ${withPhotos}`);
  }
}

run().catch((err) => {
  console.error('[Fatal Error]', err);
  process.exit(1);
});
