"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { z } from "zod";
import { authClient } from "@/lib/server/auth";
import { adminConfigured, adminEmailAllowed, authConfig } from "@/lib/server/supabase-config";

const credentials = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(128),
});

export type AuthState = { error?: string; message?: string; email?: string };

export async function submitCredentials(mode: "login" | "register", _state: AuthState, form: FormData): Promise<AuthState> {
  if (!adminConfigured()) return { error: "Dashboard belum terhubung ke Supabase." };
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const result = credentials.safeParse({ email, password: form.get("password") });
  if (!result.success) return { error: "Isi email dan password yang valid.", email };
  if (mode !== "login" && mode !== "register") return { error: "Aksi tidak valid." };
  if (!adminEmailAllowed(email)) return { error: "Email atau akses pengelola tidak valid.", email };
  const client = await authClient();
  if (!client) return { error: "Login belum tersedia.", email };

  if (mode === "register") {
    if (result.data.password.length < 8) return { error: "Password minimal 8 karakter.", email };
    const config = authConfig()!;
    const { data, error } = await client.auth.signUp({
      ...result.data,
      options: { emailRedirectTo: new URL("/admin/konfirmasi", config.siteUrl).href },
    });
    if (error) return { error: "Pendaftaran gagal. Cek password atau coba masuk jika akun sudah ada.", email };
    if (data.session) redirect("/admin/beranda");
    return { message: "Cek email untuk konfirmasi akun. Setelah itu lo bisa masuk ke dashboard.", email };
  }

  const { data, error } = await client.auth.signInWithPassword(result.data);
  if (error) {
    return { error: error.code === "email_not_confirmed" ? "Konfirmasi email dulu sebelum masuk." : "Email atau password salah, atau login sedang tidak tersedia.", email };
  }
  if (!data.session) return { error: "Sesi login belum terbentuk. Coba masuk lagi.", email };
  if (!data.user?.email_confirmed_at) return { error: "Konfirmasi email dulu sebelum masuk.", email };
  redirect("/admin/beranda");
}

export async function logout() {
  const client = await authClient();
  await client?.auth.signOut({ scope: "local" });
  const store = await cookies();
  for (const { name } of store.getAll()) {
    if (name === "athera-admin" || name.startsWith("athera-admin.")) store.delete(name);
  }
  redirect("/admin/login");
}
