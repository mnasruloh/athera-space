import "server-only";

export function authConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  const siteUrl = process.env.ADMIN_SITE_URL;
  if (!url || !key || !siteUrl) return null;
  return { url, key, siteUrl, secure: new URL(siteUrl).protocol === "https:" };
}

export function adminEmailAllowed(email: string) {
  const allowlist = process.env.ADMIN_EMAILS?.split(",").map((entry) => entry.trim().toLowerCase());
  return Boolean(allowlist?.includes(email.trim().toLowerCase()));
}

export function adminConfigured() {
  return Boolean(authConfig() && process.env.SUPABASE_SECRET_KEY && process.env.ADMIN_EMAILS?.trim());
}
