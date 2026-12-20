import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '';
const SUPABASE_TIMEOUT_MS = 4500;

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export const supabase = isSupabaseConfigured()
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

function withTimeout(promise, ms = SUPABASE_TIMEOUT_MS) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Supabase request timed out.')), ms)
    ),
  ]);
}

/**
 * Removes any legacy contact submissions that may have been saved in browser localStorage.
 */
export function clearLegacyLocalMessages() {
  try {
    window.localStorage.removeItem('rajesh_portfolio_contact_messages');
  } catch {
    // Ignore storage access restrictions
  }
}

/**
 * Returns the public URL for a file stored inside the `portfolio-assets` Supabase Storage bucket.
 */
export function getPortfolioAssetUrl(path) {
  if (!supabase || !path) return null;
  const { data } = supabase.storage.from('portfolio-assets').getPublicUrl(path);
  return data?.publicUrl || null;
}

/**
 * Fetches portfolio projects from Supabase when awake (throws on timeout/sleep so callers keep static 24/7 data).
 */
export async function fetchPortfolioProjects() {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const { data, error } = await withTimeout(
    supabase
      .from('portfolio_projects')
      .select('*')
      .order('sort_order', { ascending: true })
  );

  if (error) {
    throw new Error(error.message);
  }

  return (data || []).map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    shortDesc: row.short_desc,
    abstractPoints: Array.isArray(row.abstract_points) ? row.abstract_points : [],
    stack: Array.isArray(row.stack) ? row.stack : [],
    visualType: row.visual_type || 'security',
    imageUrl: row.image_path ? `/${row.image_path.replace(/^\/+/, '')}` : null,
  }));
}

/**
 * Fetches courses and certifications from Supabase when awake, preferring bundled static certificate images
 * in /public/certificates/ so certificate previews remain 24/7 available even if Supabase Storage sleeps.
 */
export async function fetchCertifications() {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const { data, error } = await withTimeout(
    supabase
      .from('certifications')
      .select('*')
      .order('sort_order', { ascending: true })
  );

  if (error) {
    throw new Error(error.message);
  }

  return (data || []).map((row) => {
    const cleanPath = row.certificate_file_path
      ? row.certificate_file_path.replace(/^\/+/, '')
      : null;

    return {
      id: row.id,
      kind: row.kind,
      hasCredential: row.has_credential !== false,
      status: row.status,
      title: row.title,
      issuer: row.issuer,
      year: row.year,
      summary: row.summary,
      credentialLabel: row.credential_label,
      credentialId: row.credential_id,
      credentialUrl: row.credential_url,
      certificateFilePath: cleanPath,
      certificateImage: cleanPath ? `/${cleanPath}` : null,
      supabaseImage: cleanPath ? getPortfolioAssetUrl(cleanPath) : null,
    };
  });
}

/**
 * Inserts a contact inquiry into the Supabase `contact_messages` database table.
 */
export async function submitContactMessage({ name, email, message }) {
  if (!supabase) {
    return {
      ok: false,
      error: 'Database is currently unavailable. Please send directly via Email below.',
    };
  }

  try {
    const { error } = await withTimeout(
      supabase.from('contact_messages').insert([
        {
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          source: 'portfolio_web',
        },
      ]),
      6000
    );

    if (error) {
      return { ok: false, error: error.message };
    }

    return { ok: true, error: null };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to reach database.',
    };
  }
}
