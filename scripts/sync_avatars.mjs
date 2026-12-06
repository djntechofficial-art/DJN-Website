/**
 * DJN TECH - Compress & Upload 259 Reviewer Avatars to Supabase Storage
 * and attach permanent avatar URLs to Supabase 'google_reviews' + src/data/googleReviews.ts.
 *
 * Usage:
 *   node scripts/sync_avatars.mjs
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
const AVATAR_DIR = 'review_avatars';

async function compressAndUploadAvatar(reviewId, filePath) {
  const origBuffer = fs.readFileSync(filePath);
  const webpBuffer = await sharp(origBuffer)
    .rotate()
    .resize({ width: 128, height: 128, fit: 'cover' })
    .webp({ quality: 82 })
    .toBuffer();

  const targetObjectName = `avatars/avatar_${reviewId}.webp`;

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
          reviewId,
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

  throw new Error(`Upload failed for ${targetObjectName}: ${lastErr?.message || lastErr}`);
}

function extractNumericReviewId(idStr) {
  const m = String(idStr).match(/^g-rev-(\d+)-/);
  return m ? parseInt(m[1], 10) : null;
}

async function run() {
  console.log('🚀 Starting Reviewer Avatar Compression, Upload & Sync...');

  if (!fs.existsSync(AVATAR_DIR)) {
    console.error(`[Error] Directory '${AVATAR_DIR}' not found.`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(AVATAR_DIR)
    .filter((f) => /^avatar_\d+\.(jpg|jpeg|png|webp)$/i.test(f))
    .sort((a, b) => {
      const na = parseInt(a.match(/\d+/)[0], 10);
      const nb = parseInt(b.match(/\d+/)[0], 10);
      return na - nb;
    });

  console.log(`👤 Found ${files.length} downloaded avatars in '${AVATAR_DIR}/'.`);

  const avatarUrlByReviewId = new Map();
  let totalOrigBytes = 0;
  let totalCompBytes = 0;
  const concurrency = 5;

  for (let i = 0; i < files.length; i += concurrency) {
    const batch = files.slice(i, i + concurrency);
    const results = await Promise.all(
      batch.map(async (file) => {
        const reviewId = parseInt(file.match(/\d+/)[0], 10);
        return compressAndUploadAvatar(reviewId, path.join(AVATAR_DIR, file));
      })
    );

    for (const res of results) {
      totalOrigBytes += res.origBytes;
      totalCompBytes += res.compBytes;
      avatarUrlByReviewId.set(res.reviewId, res.publicUrl);
    }

    const done = Math.min(i + concurrency, files.length);
    if (done % 25 === 0 || done === files.length) {
      console.log(`  [Storage] Uploaded ${done}/${files.length} WebP avatars...`);
    }
  }

  const savingsPct = totalOrigBytes > 0 ? ((1 - totalCompBytes / totalOrigBytes) * 100).toFixed(1) : '0.0';
  console.log(
    `✅ Uploaded ${avatarUrlByReviewId.size} WebP avatars (${(totalCompBytes / 1024).toFixed(1)} KB total, down from ${(totalOrigBytes / 1024).toFixed(1)} KB, -${savingsPct}%).`
  );

  // 2. Update Supabase 'google_reviews' table
  console.log("💾 Updating 'author_avatar_url' in Supabase 'google_reviews'...");
  const { data: existingRows, error: fetchErr } = await supabase
    .from('google_reviews')
    .select('*')
    .limit(1000);

  if (fetchErr) {
    throw new Error(`Failed fetching google_reviews: ${fetchErr.message}`);
  }

  const updatedDbRows = existingRows.map((row) => {
    const numId = extractNumericReviewId(row.id);
    const newAvatarUrl = numId && avatarUrlByReviewId.has(numId) ? avatarUrlByReviewId.get(numId) : row.author_avatar_url;
    return {
      ...row,
      author_avatar_url: newAvatarUrl,
      updated_at: new Date().toISOString(),
    };
  });

  const batchSize = 50;
  for (let i = 0; i < updatedDbRows.length; i += batchSize) {
    const slice = updatedDbRows.slice(i, i + batchSize);
    const { error } = await supabase.from('google_reviews').upsert(slice, { onConflict: 'id' });
    if (error) {
      throw new Error(`DB upsert failed at batch ${i}: ${error.message}`);
    }
    console.log(`  [DB] Updated ${Math.min(i + batchSize, updatedDbRows.length)}/${updatedDbRows.length} rows...`);
  }

  // 3. Update src/data/googleReviews.ts preserving existing order and fields
  console.log('📝 Updating src/data/googleReviews.ts with permanent Supabase avatar URLs...');
  const tsRaw = fs.readFileSync('src/data/googleReviews.ts', 'utf-8');
  const marker = 'export const REAL_GOOGLE_REVIEWS: GoogleReview[] = ';
  const markerIdx = tsRaw.indexOf(marker);
  if (markerIdx === -1) {
    throw new Error('Could not locate REAL_GOOGLE_REVIEWS in src/data/googleReviews.ts');
  }

  const headerPart = tsRaw.slice(0, markerIdx + marker.length);
  const jsonPart = tsRaw.slice(markerIdx + marker.length).trim().replace(/;$/, '');
  const reviewsArr = JSON.parse(jsonPart);

  let attachedCount = 0;
  const updatedReviewsArr = reviewsArr.map((rev) => {
    const numId = extractNumericReviewId(rev.id);
    const newAvatarUrl = numId && avatarUrlByReviewId.has(numId) ? avatarUrlByReviewId.get(numId) : rev.authorAvatarUrl;
    if (newAvatarUrl) attachedCount++;
    return {
      ...rev,
      authorAvatarUrl: newAvatarUrl || undefined,
    };
  });

  const newTsContent = `${headerPart}${JSON.stringify(updatedReviewsArr, null, 2)};\n`;
  fs.writeFileSync('src/data/googleReviews.ts', newTsContent, 'utf-8');

  console.log(`🎉 COMPLETE! Attached Supabase avatar URLs to ${attachedCount}/${updatedReviewsArr.length} reviews in DB & src/data/googleReviews.ts.`);
}

run().catch((err) => {
  console.error('[Fatal Error]', err);
  process.exit(1);
});
