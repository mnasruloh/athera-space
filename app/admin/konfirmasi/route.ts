import { NextResponse } from "next/server";
import { authClient } from "@/lib/server/auth";
import { adminEmailAllowed, authConfig } from "@/lib/server/supabase-config";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const config = authConfig();
  const location = config?.siteUrl ?? request.url;
  const tokenHash = params.get("token_hash");
  const code = params.get("code");
  const client = await authClient();
  if (client && (tokenHash || code)) {
    const { data, error } = tokenHash
      ? await client.auth.verifyOtp({ token_hash: tokenHash, type: "email" })
      : await client.auth.exchangeCodeForSession(code!);
    if (!error && data.user?.email && adminEmailAllowed(data.user.email)) {
      return NextResponse.redirect(new URL("/admin/beranda", location));
    }
    if (data.session) await client.auth.signOut({ scope: "local" });
  }
  return NextResponse.redirect(new URL("/admin/login?status=konfirmasi", location));
}
