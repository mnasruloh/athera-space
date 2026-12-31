import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { authConfig } from "@/lib/server/supabase-config";

export async function proxy(request: NextRequest) {
  const config = authConfig();
  let response = NextResponse.next({ request });
  if (!config || !request.cookies.getAll().some(({ name }) => name === "athera-admin" || name.startsWith("athera-admin."))) {
    return response;
  }

  const client = createServerClient(config.url, config.key, {
    cookieOptions: { name: "athera-admin", httpOnly: true, secure: config.secure, sameSite: "lax" },
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(values, headers) {
        for (const { name, value } of values) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of values) response.cookies.set(name, value, options);
        for (const [key, value] of Object.entries(headers)) response.headers.set(key, value);
      },
    },
  });
  await client.auth.getClaims();
  return response;
}

export const config = { matcher: ["/admin/:path*"] };
