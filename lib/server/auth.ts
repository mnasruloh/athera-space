import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { adminEmailAllowed, authConfig } from "./supabase-config";

export async function authClient() {
  await connection();
  const config = authConfig();
  if (!config) return null;
  const cookiesStore = await cookies();
  return createServerClient(config.url, config.key, {
    cookieOptions: { name: "athera-admin", httpOnly: true, secure: config.secure, sameSite: "lax" },
    cookies: {
      getAll: () => cookiesStore.getAll(),
      setAll(values) {
        try {
          for (const { name, value, options } of values) cookiesStore.set(name, value, options);
        } catch {
          // Proxy handles refresh writes when the caller is a Server Component.
        }
      },
    },
  });
}

export const getAdmin = cache(async () => {
  const client = await authClient();
  if (!client) return null;
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user?.email || !user.email_confirmed_at || !adminEmailAllowed(user.email)) return null;
  const domainStart = user.email.lastIndexOf("@");
  const name = domainStart > 0 ? user.email.slice(0, domainStart) : "Pengelola";
  return { id: user.id, name };
});

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
